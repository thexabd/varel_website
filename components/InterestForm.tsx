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
      <div
        className="flex flex-col items-center gap-3.5 px-0 pb-1 pt-2"
        aria-live="polite"
      >
        <div
          aria-hidden
          className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-gold/55 font-serif text-xl font-light text-glow"
        >
          ✓
        </div>
        <p className="max-w-[30ch] text-center text-[15px] leading-[1.7] text-cream/60">
          You&rsquo;re on the list. We&rsquo;ll be in touch when Varel launches.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4" noValidate>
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
        placeholder="Email"
        aria-label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === "submitting"}
        className={inputClass}
      />

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "mt-3.5 w-full bg-gold p-[18px] text-[11px] font-medium uppercase tracking-[0.28em] text-navy",
          "transition-colors [transition-duration:350ms] hover:bg-glow",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
          "disabled:cursor-not-allowed disabled:opacity-70",
        )}
      >
        {status === "submitting" ? "Sending…" : "Join the club"}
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

const inputClass = cn(
  "w-full border-b border-cream/25 bg-transparent px-0.5 py-3.5 text-base text-cream",
  "transition-colors [transition-duration:350ms] outline-none",
  "focus:border-gold focus:outline-none",
  "disabled:opacity-60",
);
