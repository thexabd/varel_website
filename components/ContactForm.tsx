"use client";

import * as React from "react";

import { cta } from "@/lib/cta";
import { CONTACT_EMAIL } from "@/lib/site";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * The Formspree form id, from the endpoint they hand you on creating a form:
 * https://formspree.io/f/<id>. Public, not a secret — it is visible in the
 * action URL of every Formspree-backed form on the web, and the service is
 * built on that assumption. Hardcoded rather than read from a NEXT_PUBLIC_*
 * env var for the same reason the Mailchimp ids in WaitlistForm are: this site
 * is a static export uploaded as files, so there is no host to set env vars on
 * and an unset one would silently produce a form that posts nowhere.
 *
 * Empty until the form exists. While it is empty the component falls back to
 * the `mailto:` handoff below, so the contact page works either way and the
 * only thing switching it on takes is pasting the id here.
 */
const FORMSPREE_ID = "mkjnonor";
const FORMSPREE_ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/mkjnonor`
  : null;

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "sent" | "handed-off";

/**
 * The contact form.
 *
 * The site is a static export with no server of its own, which rules out
 * anything needing a secret — Mailchimp Transactional and the like are out, not
 * because of a missing setting but because an API key in a static bundle is a
 * public API key. Formspree takes the post instead: the id is meant to be
 * public, so nothing here is exposed that was not already.
 *
 * Unlike the waitlist — which posts blind into a hidden iframe because
 * Mailchimp sends no CORS headers, and so can only ever know that a request
 * finished, never that it was accepted — Formspree answers an AJAX post with
 * CORS headers and a JSON body. That is the whole reason to prefer it here:
 * this form can tell the difference between sent and failed, and say so.
 *
 * With no id configured it composes a `mailto:` and hands the message to the
 * visitor's mail client, which is where this started. That path is kept as the
 * fallback rather than deleted: it is also what the reader gets if the POST
 * fails, and a contact form whose only failure mode is a dead end is not a
 * contact form.
 *
 * Every field carries a visible label. Placeholders were doing that job, which
 * works right up until someone types: the only description of the field then
 * leaves the screen, and anyone who paused mid-form has to clear the input to
 * find out what it wanted. The placeholder is now an example, which is what a
 * placeholder is for.
 */
export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<Errors>({});
  /** A failure of the request itself, as opposed to a field being wrong. */
  const [sendError, setSendError] = React.useState<string | null>(null);

  const refs = {
    name: React.useRef<HTMLInputElement>(null),
    email: React.useRef<HTMLInputElement>(null),
    message: React.useRef<HTMLTextAreaElement>(null),
  };
  /** Formspree's honeypot. Bots fill every field they find; people never see it. */
  const gotcha = React.useRef<HTMLInputElement>(null);

  // Someone can navigate away mid-request — the contact page is one link from
  // four others. Abort on unmount so the response never lands on a component
  // that is gone.
  const abort = React.useRef<AbortController | null>(null);
  React.useEffect(() => () => abort.current?.abort(), []);

  /** The mailto handoff — the no-endpoint path, and the failure path. */
  function handOffToMailClient(): void {
    const subject = `Varel enquiry — ${name.trim()}`;
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("handed-off");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setSendError(null);

    // Everything is validated in one pass so the reader sees every problem at
    // once. Reporting them one at a time turns a three-field form into three
    // round trips.
    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email.";
    if (!message.trim()) next.message = "Please add a message.";

    setErrors(next);

    const first = (["name", "email", "message"] as const).find((f) => next[f]);
    if (first) {
      refs[first].current?.focus();
      return;
    }

    if (!FORMSPREE_ENDPOINT) {
      handOffToMailClient();
      return;
    }

    setStatus("submitting");
    abort.current?.abort();
    abort.current = new AbortController();

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        // Without this header Formspree answers a browser redirect to its own
        // thank-you page instead of the JSON this needs.
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          // Sets the subject line of the notification, so the inbox shows who
          // wrote in rather than a row of identical "New submission".
          _subject: `Varel enquiry — ${name.trim()}`,
          _gotcha: gotcha.current?.value ?? "",
        }),
        signal: abort.current.signal,
      });

      if (res.ok) {
        setStatus("sent");
        return;
      }

      // Formspree reports problems as { errors: [{ message }] }. Surface its
      // wording where there is some — it is the half that knows what went
      // wrong — and fall back to our own when the body is not what we expect.
      const detail = await res
        .json()
        .then((d) => d?.errors?.[0]?.message as string | undefined)
        .catch(() => undefined);

      setStatus("idle");
      setSendError(detail || "That did not send. Please try again.");
    } catch (err) {
      // An abort is the component unmounting, not a failure to report.
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus("idle");
      setSendError("That did not send — check your connection and try again.");
    }
  }

  /** Clears a field's error as soon as it is being addressed. */
  function clear(field: Field) {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  }

  if (status === "sent" || status === "handed-off") {
    return (
      <div className="f1 flex flex-col gap-3.5 py-3.5" aria-live="polite">
        <span
          aria-hidden
          className="flex h-[46px] w-[46px] flex-none items-center justify-center rounded-full border border-gold/55 text-glow"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-[18px] w-[18px]"
          >
            <path d="M4.5 12.5 9.5 17.5 19.5 7" />
          </svg>
        </span>
        {/* Two different things happened, so they get two different sentences.
            Telling someone their message is "with us" when it is in fact
            sitting unsent in their mail client is the one wording mistake here
            that actually costs a conversation. */}
        <p className="max-w-[42ch] text-[15px] leading-[1.7] text-cream/60">
          {status === "sent" ? (
            <>
              Thank you &mdash; your message is with us. We read everything and
              reply to most of it.
            </>
          ) : (
            <>
              Your message is waiting in your mail app &mdash; send it and
              it&rsquo;s with us. If nothing opened, write to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="border-b border-gold/50 pb-px transition-colors hover:text-cream"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mt-[clamp(8px,2vh,18px)] flex w-full max-w-[480px] flex-col gap-6 text-left"
    >
      <Field
        id="contact-name"
        label="Name"
        error={errors.name}
      >
        {(props) => (
          <input
            {...props}
            ref={refs.name}
            type="text"
            autoComplete="name"
            placeholder="Amara Okonjo-Reyes"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clear("name");
            }}
          />
        )}
      </Field>

      <Field id="contact-email" label="Email" error={errors.email}>
        {(props) => (
          <input
            {...props}
            ref={refs.email}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clear("email");
            }}
          />
        )}
      </Field>

      <Field
        id="contact-message"
        label="Message"
        hint="Stockists, press, or an application for the wear panel."
        error={errors.message}
      >
        {(props) => (
          <textarea
            {...props}
            ref={refs.message}
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clear("message");
            }}
            className={cn(props.className, "resize-y leading-[1.7]")}
          />
        )}
      </Field>

      {/* Off-screen rather than display:none — Formspree's own guidance, and
          the same trick the waitlist uses for Mailchimp's honeypot: a bot
          filling in every field it can find trips this and the submission is
          dropped, while nobody reading the page ever meets it. */}
      <div aria-hidden className="absolute left-[-5000px]">
        <input
          ref={gotcha}
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {/* The same cream solid as every other primary action, not the filled
          gold slab this used to be. Gold at that size made the contact form
          the loudest thing on the site — louder than the waitlist, which is
          the action the whole site is actually asking for. A secondary channel
          should not outrank the primary conversion just because it happens to
          sit on the page you are looking at. */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          cta(),
          "mt-1 w-full",
          "disabled:cursor-default disabled:opacity-60 disabled:active:translate-y-0",
        )}
      >
        {status === "submitting" ? "Sending" : "Send message"}
      </button>

      {/* A failed request, as opposed to a field being wrong — so it sits with
          the button that failed rather than under any one input. The address
          comes with it: being told the form is broken and left with no other
          way to reach us is worse than the form not existing. */}
      <p className="min-h-[1.1rem] text-[12px] leading-[1.5]" aria-live="polite">
        {sendError && (
          <span className="text-destructive">
            {sendError}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="border-b border-destructive/50 pb-px text-cream/70 transition-colors hover:text-cream"
            >
              Or email us directly.
            </a>
          </span>
        )}
      </p>
    </form>
  );
}

/**
 * Label above, control, then hint or error underneath — the same block for
 * every field so the vertical rhythm holds however many there are.
 *
 * The control comes in as a render prop rather than as `children`, because the
 * wiring the block owns (the id, the class, the aria attributes tying the
 * control to its error) has to land on the actual input, and only the caller
 * knows whether that is an <input> or a <textarea>.
 */
function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: {
    id: string;
    className: string;
    "aria-invalid": boolean | undefined;
    "aria-describedby": string | undefined;
  }) => React.ReactNode;
}) {
  const noteId = `${id}-note`;

  return (
    <div className="group flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[10px] uppercase tracking-[0.22em] text-cream/50 transition-colors group-focus-within:text-glow"
      >
        {label}
      </label>

      {children({
        id,
        className: cn(
          fieldClass,
          error ? "border-destructive/70 focus:border-destructive" : "focus:border-gold",
        ),
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error || hint ? noteId : undefined,
      })}

      {/* The row is always in the layout, so an error appearing does not push
          the rest of the form down the page under the reader's cursor. */}
      <p
        id={noteId}
        className="min-h-[1.1rem] text-[12px] leading-[1.4]"
        aria-live="polite"
      >
        {error ? (
          <span className="text-destructive">{error}</span>
        ) : hint ? (
          <span className="text-cream/40">{hint}</span>
        ) : null}
      </p>
    </div>
  );
}

const fieldClass = cn(
  "w-full border-b border-cream/25 bg-transparent px-0.5 py-3 text-base text-cream",
  "transition-colors [transition-duration:350ms] outline-none",
  "placeholder:text-cream/25",
);
