// ============================================================
//  ADMIN AI CLIENT
//  Calls the `ai-assist` Supabase Edge Function, which securely
//  proxies to Google Gemini. The user's auth token is attached
//  automatically by supabase.functions.invoke, so only a
//  logged-in admin can use it.
// ============================================================

import { supabase, isSupabaseConfigured } from "../lib/supabase.js";

/**
 * Ask the AI to transform some text.
 * @param {"enhance"|"generate"|"grammar"|"suggest"} action
 * @param {string} text     the source text / brief / description
 * @param {object} [opts]   { context?: string, tone?: string }
 * @returns {Promise<string|string[]>}  string, or string[] for "suggest"
 */
export async function aiAssist(action, text, opts = {}) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured.");
  }
  const { data, error } = await supabase.functions.invoke("ai-assist", {
    body: {
      action,
      text,
      context: opts.context || "",
      tone: opts.tone || "",
    },
  });

  if (error) {
    // Edge Function errors surface a generic message; try to extract detail.
    let msg = error.message || "AI request failed";
    try {
      const body = await error.context?.json?.();
      if (body?.error) msg = body.error;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
  if (data?.error) throw new Error(data.error);
  return data.result;
}

export const TONES = ["Professional", "Confident", "Friendly", "Concise"];
