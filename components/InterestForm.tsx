"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success";

export function InterestForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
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

    setStatus("submitting");
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <p className="font-serif text-2xl text-gold">
        Thank you &mdash; we&rsquo;ll be in touch.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-3"
      noValidate
    >
      <input
        type="text"
        name="name"
        autoComplete="name"
        placeholder="Name"
        aria-label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={status === "submitting"}
        className={inputClass}
      />
      <input
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Email address"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === "submitting"}
        className={inputClass}
      />

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "mt-1 h-12 rounded-md bg-gold font-sans text-sm font-medium uppercase tracking-[0.15em] text-navy",
          "transition-colors hover:bg-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
          "disabled:cursor-not-allowed disabled:opacity-70",
        )}
      >
        {status === "submitting" ? "Sending…" : "I am interested"}
      </button>

      <div className="min-h-[1.25rem] text-center" aria-live="polite">
        {error && <span className="text-sm text-destructive">{error}</span>}
      </div>
    </form>
  );
}

const inputClass = cn(
  "h-12 rounded-md border border-gold/50 bg-navy-800 px-4 font-sans text-base text-cream",
  "placeholder:text-cream/45 transition-colors",
  "focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/60",
  "disabled:opacity-60",
);
