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

type Step = "email" | "name" | "submitting" | "success";

/**
 * The waitlist signup: one underlined row and an arrow, as drawn.
 *
 * It asks in two passes — email, then name — rather than stacking two fields.
 * A visible label sits above the row and changes with the step. The row itself
 * is still the single underlined field the design draws; what it is asking for
 * simply no longer lives only in a placeholder, which stops describing the
 * field the moment there is something in it.
 *
 * At rest it is exactly the single row the design specifies, and the name is
 * still collected: Mailchimp returns no CORS headers, so a submission rejected
 * for a missing required merge field would fail silently and invisibly. The
 * name step is skippable; pressing the arrow on an empty name submits anyway.
 */
export function WaitlistForm({ className }: { className?: string }) {
  // Two of these forms can be on one page — a page's own signup and the
  // footer's — so the ids that tie label to input have to be per-instance.
  const uid = React.useId();
  const emailId = `${uid}-email`;
  const nameId = `${uid}-name`;
  const noteId = `${uid}-note`;

  const [step, setStep] = React.useState<Step>("email");
  const [email, setEmail] = React.useState("");
  const [name, setName] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);

  const nameInput = React.useRef<HTMLInputElement>(null);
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
    setStep("success");
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    setError(null);

    if (step === "email") {
      e.preventDefault();
      if (!EMAIL_RE.test(email.trim())) {
        setError("Please enter a valid email.");
        return;
      }
      setStep("name");
      // The row is the same element in both steps, so move focus explicitly —
      // React keeps the input mounted and the caret would stay where it was.
      window.requestAnimationFrame(() => nameInput.current?.focus());
      return;
    }

    if (step !== "name") {
      e.preventDefault();
      return;
    }

    // No preventDefault: the browser posts natively into the hidden iframe.
    // Mailchimp does not send CORS headers, so the response is unreadable — we
    // can tell that the request completed, never whether it was accepted.
    inFlight.current = true;
    setStep("submitting");
    timer.current = window.setTimeout(finish, FALLBACK_MS);
  }

  if (step === "success") {
    return (
      <p
        className={cn(
          "border-b border-glow/40 pb-3 text-[13px] leading-[1.7] text-glow",
          className,
        )}
        data-waitlist
        aria-live="polite"
      >
        You&rsquo;re on the list. We&rsquo;ll write when there is something to say.
      </p>
    );
  }

  const asking = step === "name" || step === "submitting";

  return (
    <div className={className} data-waitlist>
      <form
        action={MC_ACTION}
        method="post"
        target={IFRAME_NAME}
        onSubmit={handleSubmit}
        noValidate
      >
        <label
          htmlFor={asking ? nameId : emailId}
          className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-cream/50"
        >
          {asking ? "Your name — optional" : "Email address"}
        </label>

        <div className="flex items-center gap-3 border-b border-glow/40 pb-3 transition-colors focus-within:border-glow">
          <input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={noteId}
            className={cn(inputClass, asking && "hidden")}
          />
          <input
            id={nameId}
            ref={nameInput}
            type="text"
            autoComplete="name"
            placeholder="Amara"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={step === "submitting"}
            aria-describedby={noteId}
            className={cn(inputClass, !asking && "hidden")}
          />
          <button
            type="submit"
            disabled={step === "submitting"}
            className={cn(
              "flex-none text-glow transition-[opacity,transform] duration-300",
              "[transition-timing-function:cubic-bezier(.22,.7,.2,1)]",
              "hover:opacity-70 active:translate-y-px disabled:opacity-40",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-glow focus-visible:ring-offset-4 focus-visible:ring-offset-navy",
            )}
          >
            {/* The submitting state animates rather than sitting as three
                static dots: the request goes into a hidden iframe whose
                response we are not allowed to read, so this indicator is the
                only thing telling the reader anything is happening. */}
            <span aria-hidden>
              {step === "submitting" ? (
                <span className="inline-flex gap-[3px] align-middle">
                  <Dot delay="0ms" />
                  <Dot delay="160ms" />
                  <Dot delay="320ms" />
                </span>
              ) : (
                "\u2192"
              )}
            </span>
            <span className="sr-only">
              {asking ? "Join the waitlist" : "Continue"}
            </span>
          </button>
        </div>

        <input type="hidden" name="EMAIL" value={email.trim()} />
        <input type="hidden" name="FNAME" value={splitName(name.trim()).first} />
        <input type="hidden" name="LNAME" value={splitName(name.trim()).last} />

        <div aria-hidden className="absolute left-[-5000px]">
          <input type="text" name={MC_HONEYPOT} tabIndex={-1} defaultValue="" />
        </div>

        <div
          id={noteId}
          className="min-h-[1.5rem] pt-2 text-[12px] text-cream/45"
          aria-live="polite"
        >
          {error ? (
            <span className="text-destructive">{error}</span>
          ) : asking ? (
            <span>Optional — press the arrow to finish.</span>
          ) : null}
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
    </div>
  );
}

/** One dot of the submitting indicator. */
function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="h-[3px] w-[3px] rounded-full bg-current motion-safe:animate-pulse-dot"
      style={{ animationDelay: delay }}
    />
  );
}

const inputClass = cn(
  "min-w-0 flex-1 bg-transparent px-0.5 text-[13px] text-cream outline-none",
  "placeholder:text-cream/25 disabled:opacity-60",
);
