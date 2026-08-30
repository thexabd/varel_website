import { STAGES } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Where a formula sits in the run.
 *
 * The design drew this as a percentage bar. A percentage is a number nobody has
 * signed off, so the meter is segmented instead — one segment per named stage
 * in `STAGES`, filled up to the current one. It reads the same way and only
 * claims what the stage list already claims.
 */
export function StageMeter({
  stage,
  className,
}: {
  stage: number;
  className?: string;
}) {
  const current = STAGES[stage];

  return (
    <div className={className}>
      <div className="flex gap-1" role="img" aria-label={`Stage ${stage + 1} of ${STAGES.length}: ${current.name}`}>
        {STAGES.map((s, i) => (
          <span
            key={s.name}
            className={cn(
              "h-[2px] flex-1",
              i <= stage ? "bg-glow" : "bg-cream/20",
            )}
          />
        ))}
      </div>
      <div className="mt-2.5 flex justify-between text-[10px] uppercase tracking-[0.18em] text-cream/55">
        <span>{current.name}</span>
        <span>
          Stage {stage + 1} of {STAGES.length}
        </span>
      </div>
    </div>
  );
}
