import { cn } from "@/lib/utils";

/**
 * The wordmark, rendered as a mask rather than an <img>.
 *
 * The design paints it gold on navy and navy on cream. Masking the one
 * transparent PNG with `currentColor` gives both from a single asset, so the
 * colour follows whatever text colour the surrounding surface sets — no second
 * file to keep in sync, no filter hacks.
 *
 * The intrinsic ratio is 737×118; set a height (or width) via `className` and
 * the aspect ratio supplies the other axis.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("block aspect-[737/118] bg-current", className)}
      style={{
        WebkitMaskImage: "url(/varel-wordmark.png)",
        maskImage: "url(/varel-wordmark.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
