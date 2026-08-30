import { cva, type VariantProps } from "class-variance-authority";

/**
 * The call-to-action button, as a class builder rather than a component.
 *
 * Every CTA on the site is either a `<Link>` (routing) or a `<WaitlistLink>`
 * (a client component that resolves the visible form at click time). A shared
 * <Button> would have to wrap or forward to both, and one of them is already a
 * client module — so the shared thing is the styling, not the element.
 *
 * Before this existed the same six declarations were pasted into four files and
 * had drifted apart: 0.22em against 0.24em of tracking, px-11 against a flex
 * child, and hover states that disagreed about which gold they used.
 */
export const cta = cva(
  [
    "inline-flex items-center justify-center",
    "px-11 py-4 text-center text-[11px] uppercase tracking-[0.24em]",
    // The site's easing curve, the one globals.css uses for the hero entrance.
    "transition-[background-color,border-color,color,transform] duration-300",
    "[transition-timing-function:cubic-bezier(.22,.7,.2,1)]",
    // A press moves the button down, the direction a physical key travels.
    // One pixel is enough to register as contact and small enough that it
    // never reads as the layout shifting.
    "active:translate-y-px",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-2",
    // Transforms on :active are the response to a deliberate press, so they
    // stay even under reduced motion — what that setting rules out is motion
    // the reader did not ask for.
  ],
  {
    variants: {
      /** Which surface the button sits on, not what colour the button is. */
      surface: { navy: "", cream: "" },
      variant: { solid: "", outline: "" },
    },
    compoundVariants: [
      {
        surface: "navy",
        variant: "solid",
        class:
          "bg-cream text-navy hover:bg-glow focus-visible:ring-glow focus-visible:ring-offset-navy",
      },
      {
        surface: "navy",
        variant: "outline",
        class:
          "border border-gold/55 text-glow hover:border-glow hover:text-cream focus-visible:ring-glow focus-visible:ring-offset-navy",
      },
      {
        surface: "cream",
        variant: "solid",
        class:
          "bg-navy text-cream hover:bg-navy-700 focus-visible:ring-navy focus-visible:ring-offset-cream",
      },
      {
        surface: "cream",
        variant: "outline",
        class:
          "border border-navy/30 text-navy hover:border-gold hover:text-gold focus-visible:ring-navy focus-visible:ring-offset-cream",
      },
    ],
    defaultVariants: { surface: "navy", variant: "solid" },
  },
);

export type CtaProps = VariantProps<typeof cta>;
