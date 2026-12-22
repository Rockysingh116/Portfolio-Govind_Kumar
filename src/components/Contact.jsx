import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

import Section from "./Section.jsx";
import { useToast } from "./Toast.jsx";
import { personal as staticPersonal } from "../data/portfolio.js";
import { useSiteContent } from "../hooks/useContent.js";

// ------------------------------------------------------------------
//  Web3Forms — free, no-backend contact form.
//  1. Go to https://web3forms.com, enter your email, get an access key.
//  2. Put it in a .env file at the project root as:
//        VITE_WEB3FORMS_KEY=your-access-key-here
//     (or paste it directly into FALLBACK_KEY below for a quick start).
//  Submissions are then emailed straight to you — nothing else to host.
// ------------------------------------------------------------------
const FALLBACK_KEY = "YOUR_WEB3FORMS_ACCESS_KEY"; // EDIT ME (or use .env)
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || FALLBACK_KEY;
const ENDPOINT = "https://api.web3forms.com/submit";

const Contact = () => {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending
  const [copied, setCopied] = useState(false);
  const toast = useToast();

  const { data: site } = useSiteContent();
  const personal = site.personal ?? staticPersonal;

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormState((s) => ({ ...s, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!formState.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email))
      next.email = "Please enter a valid email address.";
    if (formState.message.trim().length < 10)
      next.message = "Your message should be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — please copy it manually.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      toast.error(
        "Contact form isn't configured yet. Add your Web3Forms key to enable it."
      );
      return;
    }

    // Honeypot: bots fill hidden fields; humans don't.
    // A checkbox's .value is always "on", so test .checked instead.
    if (e.target.botcheck?.checked) return;

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${formState.name}`,
          from_name: "Portfolio Contact Form",
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Message sent! I'll get back to you soon.");
        setFormState({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.message || "Request failed");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      toast.error("Something went wrong. Please email me directly.");
    } finally {
      setStatus("idle");
    }
  };

  const inputClass = (field) =>
    `w-full rounded-md border bg-[var(--card)] px-4 py-3 text-[var(--text)] transition-colors focus:outline-none focus:ring-1 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-500"
        : "border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-[var(--accent)]"
    }`;

  return (
    <Section
      id="contact"
      label="Contact"
      title="Let's build something."
      intro="Have a role, a freelance project or just a question? Write to me and I'll get back to you soon."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20">
      <div>
      <div className="flex items-center gap-3 text-lg">
        <a
          href={`mailto:${personal.email}`}
          className="min-w-0 break-words font-bold transition-colors hover:text-[var(--accent)]"
        >
          {personal.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className="shrink-0 p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>
      <p className="mt-1 leading-relaxed text-[var(--text-muted)]">
        {personal.phone && (
          <a
            href={`tel:${personal.phone.replace(/\s/g, "")}`}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {personal.phone}
          </a>
        )}
        <span className="block">{personal.location}</span>
      </p>

      </div>

      <div>
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Honeypot — hidden from humans, catches bots */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-[var(--text)]">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formState.name}
                onChange={handleChange}
                className={inputClass("name")}
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-[var(--text)]">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formState.email}
                onChange={handleChange}
                className={inputClass("email")}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.email}</p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-[var(--text)]">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              value={formState.message}
              onChange={handleChange}
              className={inputClass("message")}
              aria-invalid={!!errors.message}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary px-6 py-3 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
      </div>
    </Section>
  );
};

export default Contact;
