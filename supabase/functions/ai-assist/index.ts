// ============================================================
//  Supabase Edge Function: ai-assist
//  A secure server-side proxy to Google Gemini for the admin's
//  AI writing assistant. The Gemini key lives in Supabase secrets
//  and never reaches the browser.
//
//  Only authenticated users may call it (the admin is the only
//  auth user), so it can't be abused to burn your API quota.
//
//  DEPLOY
//    supabase functions deploy ai-assist
//  SET THE KEY
//    supabase secrets set GEMINI_API_KEY=your-google-ai-key
//
//  Request body:
//    { action, text?, context?, tone? }
//  action ∈ enhance | generate | grammar | suggest
//  Response:
//    { result: string }            for enhance/generate/grammar
//    { result: string[] }          for suggest
// ============================================================

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const GEMINI_MODEL = "gemini-flash-latest";
const GEMINI_URL =
  `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// Build the instruction sent to Gemini for each action.
function buildPrompt(
  action: string,
  text: string,
  context: string,
  tone: string,
): string {
  const ctx = context ? `\nContext (what this text is for): ${context}` : "";
  const toneLine = tone ? `\nDesired tone: ${tone}.` : "";

  switch (action) {
    case "enhance":
      return (
        `You are an expert portfolio copywriter. Rewrite the text below to be ` +
        `more polished, vivid, and professional, while keeping it truthful and ` +
        `roughly the same length. Do not invent facts. Return ONLY the rewritten ` +
        `text, with no preamble, quotes, or markdown.${ctx}${toneLine}\n\nText:\n${text}`
      );
    case "generate":
      return (
        `You are an expert portfolio copywriter. Using the brief below, write ` +
        `compelling, professional content for a developer's portfolio. Be ` +
        `concrete and results-oriented; do not invent specific metrics that ` +
        `aren't implied. Return ONLY the content, with no preamble, quotes, or ` +
        `markdown.${ctx}${toneLine}\n\nBrief:\n${text}`
      );
    case "grammar":
      return (
        `Proofread and correct the grammar, spelling, and punctuation of the ` +
        `text below. Preserve the meaning and voice; make only necessary ` +
        `corrections. Return ONLY the corrected text, with no preamble, quotes, ` +
        `or markdown.${toneLine}\n\nText:\n${text}`
      );
    case "suggest":
      return (
        `Based on the description below, suggest 5 to 8 concise, relevant ` +
        `technology or topic tags (single words or short phrases). Return ONLY ` +
        `a comma-separated list, nothing else.${ctx}\n\nDescription:\n${text}`
      );
    default:
      return text;
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  // --- Require an authenticated caller ---
  const authHeader = req.headers.get("Authorization") ?? "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const supabase = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();
  if (authErr || !user) {
    return json({ error: "Unauthorized" }, 401);
  }

  // --- Parse input ---
  let payload: {
    action?: string;
    text?: string;
    context?: string;
    tone?: string;
  };
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const action = (payload.action ?? "enhance").toLowerCase();
  const text = (payload.text ?? "").trim();
  const context = (payload.context ?? "").trim();
  const tone = (payload.tone ?? "").trim();

  if (!["enhance", "generate", "grammar", "suggest"].includes(action)) {
    return json({ error: `Unknown action: ${action}` }, 400);
  }
  if (!text) {
    return json({ error: "No text provided" }, 400);
  }

  const geminiKey = Deno.env.get("GEMINI_API_KEY");
  if (!geminiKey) {
    return json(
      { error: "GEMINI_API_KEY is not configured on the server." },
      500,
    );
  }

  // --- Call Gemini ---
  const prompt = buildPrompt(action, text, context, tone);
  let geminiRes: Response;
  try {
    geminiRes = await fetch(`${GEMINI_URL}?key=${geminiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: action === "grammar" ? 0.2 : 0.7,
          // Newer Flash models spend part of this budget on thinking.
          maxOutputTokens: 4096,
        },
      }),
    });
  } catch (err) {
    return json({ error: `Failed to reach Gemini: ${err.message}` }, 502);
  }

  if (!geminiRes.ok) {
    const detail = await geminiRes.text();
    return json(
      { error: `Gemini error (${geminiRes.status})`, detail },
      502,
    );
  }

  const data = await geminiRes.json();
  const raw =
    data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";

  if (!raw) {
    return json({ error: "Gemini returned an empty response." }, 502);
  }

  // For "suggest", return an array of trimmed, de-duplicated tags.
  if (action === "suggest") {
    const tags = Array.from(
      new Set(
        raw
          .split(/[,\n]/)
          .map((t: string) => t.replace(/^[-*•\d.]+\s*/, "").trim())
          .filter(Boolean),
      ),
    ).slice(0, 8);
    return json({ result: tags });
  }

  return json({ result: raw });
});
