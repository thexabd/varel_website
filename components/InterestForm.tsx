"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Public embed identifiers, not secrets — they appear in any Mailchimp embed
// snippet. Hardcoded rather than read from NEXT_PUBLIC_* env vars because this
// site is a static export uploaded as files: there is no host to set env vars
// on, and an unset var would silently produce a form that posts nowhere.
const MC_U = "fc33c2f128867fec0c8fdb9f3";
const MC_ID = "5d8aa6e184";
const MC_ACTION = `https://varel.us12.list-manage.com/subscribe/post?u=${MC_U}&id=${MC_ID}`;
// Mailchimp discards any submission with this field filled in. Bots complete
// every input they find; people never see it.
const MC_HONEYPOT = `b_${MC_U}_${MC_ID}`;

// The form takes one name, but the audience has FNAME and LNAME. Keep them
// separate so a *|FNAME|* merge tag in a later campaign greets "Jane" and not
// "Jane Doe"; a single-word name simply leaves LNAME empty.
function splitName(name: string): { first: string; last: string } {
  const gap = name.indexOf(" ");
  if (gap === -1) return { first: name, last: "" };
  return { first: name.slice(0, gap), last: name.slice(gap + 1).trim() };
}

const IFRAME_NAME = "mc-subscribe-target";
// If the iframe never reports back (blocked request, offline), do not strand the
// visitor on a spinner forever.
const FALLBACK_MS = 10_000;

type Status = "idle" | "submitting" | "success";

export function InterestForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  // The iframe fires load once on mount with about:blank, so only treat a load
  // as a result when a submission is actually in flight.
  const inFlight = React.useRef(false);
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  function finish() {
    if (!inFlight.current) return;
    inFlight.current = false;
    if (timer.current !== null) window.clearTimeout(timer.current);
    setStatus("success");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    setError(null);

    if (!name.trim()) {
      e.preventDefault();
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      e.preventDefault();
      setError("Please enter a valid email.");
      return;
    }

    // No preventDefault: the browser posts natively into the hidden iframe.
    // Mailchimp does not send CORS headers, so the response is unreadable — we
    // can tell that the request completed, never whether it was accepted.
    inFlight.current = true;
    setStatus("submitting");
    timer.current = window.setTimeout(finish, FALLBACK_MS);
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
    <>
      <form
        action={MC_ACTION}
        method="post"
        target={IFRAME_NAME}
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-4"
        noValidate
      >
        {/* Visible fields carry no name attribute; the hidden ones below submit
            trimmed values under the tags Mailchimp expects. */}
        <input
          type="text"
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
          autoComplete="email"
          placeholder="Email"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "submitting"}
          className={inputClass}
        />

        <input type="hidden" name="EMAIL" value={email.trim()} />
        <input type="hidden" name="FNAME" value={splitName(name.trim()).first} />
        <input type="hidden" name="LNAME" value={splitName(name.trim()).last} />

        <div aria-hidden className="absolute left-[-5000px]">
          <input type="text" name={MC_HONEYPOT} tabIndex={-1} defaultValue="" />
        </div>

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

      <iframe
        name={IFRAME_NAME}
        title="Mailchimp subscribe target"
        onLoad={finish}
        aria-hidden
        tabIndex={-1}
        className="hidden"
      />
    </>
  );
}

const inputClass = cn(
  "w-full border-b border-cream/25 bg-transparent px-0.5 py-3.5 text-base text-cream",
  "transition-colors [transition-duration:350ms] outline-none",
  "focus:border-gold focus:outline-none",
  "disabled:opacity-60",
);
