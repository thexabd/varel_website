"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_EMAIL = "varel.skin@gmail.com";

type Status = "idle" | "handed-off";

/**
 * The site is a static export with no server of its own, so this composes the
 * message into a `mailto:` and hands it to the visitor's mail client. The
 * success copy says so rather than claiming we already have it.
 *
 * To move to a real endpoint later, replace the body of `handleSubmit` with a
 * POST (Formspree, a Vercel function, Mailchimp's transactional API) and change
 * the confirmation wording — nothing else here needs to move.
 */
export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email.");
      return;
    }
    if (!message.trim()) {
      setError("Please add a message.");
      return;
    }

    const subject = `Varel enquiry — ${name.trim()}`;
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("handed-off");
  }

  if (status === "handed-off") {
    return (
      <div
        className="f1 flex flex-col items-center gap-3.5 py-3.5"
        aria-live="polite"
      >
        <div
          aria-hidden
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-gold/55 font-serif text-xl font-light text-glow"
        >
          ✓
        </div>
        <p className="max-w-[32ch] text-[15px] leading-[1.7] text-cream/60">
          Your message is waiting in your mail app &mdash; send it and it&rsquo;s
          with us. If nothing opened, write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-cream">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-[clamp(8px,2vh,18px)] flex w-full max-w-[480px] flex-col gap-4 text-left"
    >
      <input
        type="text"
        autoComplete="name"
        placeholder="Name"
        aria-label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={fieldClass}
      />
      <input
        type="email"
        autoComplete="email"
        placeholder="Email"
        aria-label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={fieldClass}
      />
      <textarea
        rows={4}
        placeholder="Message"
        aria-label="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className={cn(fieldClass, "resize-y leading-[1.7]")}
      />

      <button
        type="submit"
        className={cn(
          "mt-3.5 w-full bg-gold p-[18px] text-[11px] font-medium uppercase tracking-[0.28em] text-navy",
          "transition-colors [transition-duration:350ms] hover:bg-glow",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
        )}
      >
        Send message
      </button>

      <div className="min-h-[1.25rem] text-center" aria-live="polite">
        {error && (
          <span className="text-[13px] tracking-normal text-destructive">
            {error}
          </span>
        )}
      </div>
    </form>
  );
}

const fieldClass = cn(
  "w-full border-b border-cream/25 bg-transparent px-0.5 py-3.5 text-base text-cream",
  "transition-colors [transition-duration:350ms] outline-none",
  "focus:border-gold focus:outline-none",
);
