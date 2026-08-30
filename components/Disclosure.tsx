"use client";

import * as React from "react";

/**
 * One expandable row from the product page — uppercase label, gold +/− on the
 * right, body underneath. Rows are independent, and the first is open on load
 * so the working formula is visible without a click.
 */
export function Disclosure({
  label,
  children,
  defaultOpen = false,
}: {
  label: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <div className="border-t border-glow/20 last:border-b">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-[22px] text-left text-[12px] uppercase tracking-[0.18em] text-cream transition-colors hover:text-glow"
      >
        <span>{label}</span>
        <span aria-hidden className="text-gold">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="pb-[22px] text-[14px] leading-[1.9] text-cream/60 [text-wrap:pretty]">
          {children}
        </div>
      )}
    </div>
  );
}
