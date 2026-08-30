import { cn } from "@/lib/utils";

/**
 * An image slot.
 *
 * The design's imagery is not shot yet, so every slot renders a quiet tonal
 * panel — a shade off the surface behind it, no caption, no "placeholder"
 * label. Pass `src` once a still exists and the same box carries the picture
 * at the same crop; nothing else on the page moves.
 */
export function Frame({
  src,
  alt = "",
  tone = "navy",
  className,
  imgClassName,
}: {
  src?: string;
  alt?: string;
  tone?: "navy" | "cream";
  className?: string;
  /**
   * Applied to the <img>, for the one thing `object-cover` cannot be told from
   * the outside: where to crop from. The stills are shot with the vessel
   * standing low on the plate, so a box taller or wider than the source takes
   * the base off it under the default centre crop. Pass `object-[center_58%]`
   * and the crop favours the bottom instead.
   */
  imgClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        tone === "navy" ? "frame-navy" : "frame-cream",
        className,
      )}
    >
      {src && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className={cn(
              "absolute inset-0 h-full w-full object-cover",
              imgClassName,
            )}
          />
          {/* The panel's hairline is an inset shadow, which a filled image
              paints over. Repeated on top so a frame carrying a picture keeps
              the same edge as an empty one. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(232,201,122,0.1)]"
          />
        </>
      )}
    </div>
  );
}
