"use client";

import * as React from "react";

import { WAITLIST_HREF } from "@/lib/site";

/**
 * Any CTA that sends the reader to the waitlist form.
 *
 * A bare `href="#waitlist"` was not good enough for the one conversion action
 * on the site. It needed a click to register on the first press, it landed the
 * reader on the heading above the form rather than on the field, and on a phone
 * the footer form is hidden on pages that carry their own (see globals.css), so
 * the id could point at something invisible.
 *
 * This resolves the target at click time — the first waitlist form actually
 * being displayed — centres it, and puts the caret in it. The `href` stays on
 * the element so the link still works without JavaScript and still shows a
 * destination on hover.
 */
export function WaitlistLink({
  className,
  children,
  onNavigate,
}: {
  className?: string;
  children: React.ReactNode;
  /**
   * Runs before the scroll. The mobile drawer uses it to close itself: while
   * it is open the body is `overflow: hidden`, which would swallow the scroll
   * entirely.
   */
  onNavigate?: () => void;
}) {
  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    // Let modified clicks (new tab, download) behave normally.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const forms = Array.from(
      document.querySelectorAll<HTMLElement>("[data-waitlist]"),
    );
    // `offsetParent` is null for anything with `display: none`, which is how
    // the footer form bows out on mobile.
    const target = forms.find((el) => el.offsetParent !== null);
    // Nothing resolvable (JS ran early, markup changed): fall back to the href.
    if (!target) return;

    e.preventDefault();
    onNavigate?.();

    // Wait a frame so anything `onNavigate` unmounted — and any scroll lock it
    // held — is gone before we try to move the page.
    window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      history.replaceState(null, "", WAITLIST_HREF);

      // Focus once the scroll is under way, and without letting focus do its
      // own competing scroll. Landing the caret in the field is the whole
      // point of the link, so it is worth the extra frames.
      window.setTimeout(() => {
        const field = target.querySelector<HTMLInputElement>(
          'input[type="email"], input[type="text"]',
        );
        field?.focus({ preventScroll: true });
      }, 400);
    });
  }

  return (
    <a href={WAITLIST_HREF} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
