"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-gold-400"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.15 + path.id * 0.025}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.7, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

interface BackgroundPathsProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function BackgroundPaths({
  title = "VAREL",
  subtitle = "Made for golden hours.",
  ctaLabel = "Shop Now",
  onCtaClick,
}: BackgroundPathsProps) {
  const words = title.split(" ");

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden navy-gradient">
      {/* Soft radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-gold/10 blur-[120px]" />
      </div>

      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="max-w-5xl mx-auto"
        >
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-navy-900/40 px-5 py-2 text-xs uppercase tracking-[0.3em] text-gold backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            SPF 50 · Broad Spectrum UV Defense
          </motion.p>

          <h1 className="font-serif text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-semibold mb-6 tracking-[-0.04em] leading-[0.9]">
            {words.map((word, wordIndex) => (
              <span
                key={wordIndex}
                className="inline-block mr-4 last:mr-0"
              >
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.2 + wordIndex * 0.1 + letterIndex * 0.05,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block gold-text"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mx-auto mb-10 max-w-xl font-serif text-2xl md:text-3xl italic text-cream/90"
          >
            {subtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mx-auto mb-12 max-w-xl text-sm md:text-base text-cream/60 leading-relaxed"
          >
            A weightless, reef-safe formula crafted for the rituals of sunlit
            mornings and lingering afternoons.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="inline-block group relative gold-gradient p-px rounded-full overflow-hidden shadow-[0_8px_40px_-12px_rgba(201,169,97,0.5)] hover:shadow-[0_12px_60px_-12px_rgba(201,169,97,0.7)] transition-shadow duration-500"
          >
            <Button
              onClick={onCtaClick}
              variant="ghost"
              className="rounded-full px-10 py-7 text-base font-medium tracking-[0.2em] uppercase
                         bg-navy-900 hover:bg-navy-800 text-cream transition-all duration-300
                         group-hover:-translate-y-0.5 border-0"
            >
              <span className="opacity-95 group-hover:opacity-100 transition-opacity">
                {ctaLabel}
              </span>
              <span className="ml-3 text-gold opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                →
              </span>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2 text-cream/50">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px bg-gradient-to-b from-gold/60 to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
}
