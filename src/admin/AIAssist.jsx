import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Loader2,
  Check,
  RotateCw,
  X,
  Wand2,
  PenLine,
  SpellCheck,
  Tags,
} from "lucide-react";
import { aiAssist, TONES } from "./ai.js";
import { useToast } from "../components/Toast.jsx";

// Which actions are offered depends on the field kind.
const ACTIONS = {
  text: [
    { id: "enhance", label: "Enhance", Icon: Wand2, needsText: true },
    { id: "generate", label: "Generate", Icon: PenLine, needsText: false },
    { id: "grammar", label: "Fix grammar", Icon: SpellCheck, needsText: true },
  ],
  suggest: [{ id: "suggest", label: "Suggest tags", Icon: Tags, needsText: true }],
};

/**
 * A compact "AI" button + popover for one field.
 *
 * Props:
 *   kind      "text" | "suggest"
 *   value     current field value (string, or array for suggest source is a
 *             separate `sourceText`)
 *   sourceText  text the AI reasons over (for suggest: a description)
 *   context   short description of what the field is (helps the model)
 *   onApply   (result) => void   — result is string, or string[] for suggest
 */
export default function AIAssist({
  kind = "text",
  value = "",
  sourceText,
  context = "",
  onApply,
}) {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // string | string[] | null
  const [lastAction, setLastAction] = useState(null);
  const ref = useRef(null);

  const actions = ACTIONS[kind] || ACTIONS.text;
  const src = (sourceText ?? value ?? "").toString();

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const run = async (action) => {
    if (action.needsText && !src.trim()) {
      toast.error("Add some text first, then let AI improve it.");
      return;
    }
    // For "generate" with no text, ask for a brief inline.
    let text = src;
    if (action.id === "generate" && !src.trim()) {
      const brief = window.prompt(
        "Describe what to write (a few keywords or a sentence):"
      );
      if (!brief) return;
      text = brief;
    }

    setLoading(true);
    setLastAction(action);
    setResult(null);
    try {
      const res = await aiAssist(action.id, text, { context, tone });
      setResult(res);
    } catch (err) {
      toast.error(err.message || "AI request failed");
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const apply = () => {
    onApply(result);
    toast.success("Applied");
    setOpen(false);
    setResult(null);
  };

  return (
    <div className="relative inline-block" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        title="AI writing assistant"
        className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-1 text-xs font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
      >
        <Sparkles size={13} /> AI
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-80 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 shadow-xl">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text)]">
              <Sparkles size={14} className="text-[var(--accent)]" /> AI assistant
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[var(--text-muted)] hover:text-[var(--text)]"
              aria-label="Close"
            >
              <X size={15} />
            </button>
          </div>

          {/* Tone selector (not relevant to suggest) */}
          {kind !== "suggest" && (
            <div className="mb-2">
              <label className="mb-1 block text-xs text-[var(--text-muted)]">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
              >
                {TONES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Action buttons */}
          <div className="mb-3 flex flex-wrap gap-1.5">
            {actions.map((a) => (
              <button
                key={a.id}
                type="button"
                disabled={loading}
                onClick={() => run(a)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-50"
              >
                <a.Icon size={13} /> {a.label}
              </button>
            ))}
          </div>

          {/* Result / loading */}
          {loading && (
            <div className="flex items-center gap-2 py-4 text-sm text-[var(--text-muted)]">
              <Loader2 size={16} className="animate-spin text-[var(--accent)]" />
              Thinking…
            </div>
          )}

          {!loading && result != null && (
            <div className="space-y-2">
              <div className="max-h-48 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-2.5 text-sm text-[var(--text)]">
                {Array.isArray(result) ? (
                  <div className="flex flex-wrap gap-1.5">
                    {result.map((tag) => (
                      <span key={tag} className="chip px-2 py-0.5 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap leading-relaxed">{result}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={apply}
                  className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
                >
                  <Check size={14} />{" "}
                  {Array.isArray(result) ? "Use tags" : "Apply"}
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => lastAction && run(lastAction)}
                  className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
                >
                  <RotateCw size={14} /> Regenerate
                </button>
              </div>
            </div>
          )}

          {!loading && result == null && (
            <p className="text-xs text-[var(--text-muted)]">
              Pick an action above. AI drafts a suggestion you can review
              before applying — nothing changes until you click Apply.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
