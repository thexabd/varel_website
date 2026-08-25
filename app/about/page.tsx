import type { Metadata } from "next";
// contact us is parked — see app/_contact/page.tsx
// import Link from "next/link";

export const metadata: Metadata = {
  title: "About us",
  description:
    "A shorter shelf, a better morning. How Varel started and what goes into it.",
};

// TODO: fill these in before launch — they render verbatim.
const FACTS = [
  { label: "Founded", value: "Placeholder" },
  { label: "Made in", value: "Placeholder" },
  { label: "First release", value: "Placeholder" },
] as const;

export default function AboutPage() {
  return (
    <main className="relative z-20 px-[clamp(24px,6vw,80px)] pb-[clamp(70px,12vh,130px)] pt-[clamp(50px,9vh,96px)]">
      <div className="mx-auto flex max-w-[660px] flex-col items-center gap-[clamp(20px,3vh,30px)] text-center">
        <p className="f1 text-[10.5px] uppercase tracking-[0.38em] text-glow/85">
          About us
        </p>

        <h1 className="f3 font-serif text-[clamp(34px,5.4vw,58px)] font-light leading-[1.15] tracking-[0.01em] [text-wrap:pretty]">
          A shorter shelf,
          <br />
          <em className="italic text-glow">a better morning.</em>
        </h1>

        <div
          aria-hidden
          className="hr-rule h-px w-[clamp(44px,6vw,68px)] bg-glow/60"
        />

        <p className="f4 font-serif text-[clamp(19px,2.3vw,25px)] font-light leading-[1.6] text-cream/90 [text-wrap:pretty]">
          Varel began with a simple frustration: shelves crowded with products, and 
          none of them built for a morning you actually have time for.
        </p>

        <p className="rv text-[clamp(14px,1.5vw,15.5px)] leading-[1.95] text-cream/60 [text-wrap:pretty]">
          So we started with one product, done properly — a cleanser formulated with 
          ingredients you can read out loud. No twelve-bottle rituals, no borrowed 
          language, nothing on the label that isn't doing a job.
        </p>

        {/* TODO: replace with the final formulation story once it is signed off. */}
        <p className="rv rv2 text-[clamp(14px,1.5vw,15.5px)] leading-[1.95] text-cream/60 [text-wrap:pretty]">
          What that means in practice: an ingredient list we can explain in a sentence, 
          nothing added to make a claim on the front of the bottle, and nothing in the 
          routine that exists to sell you a product you don't need yet.
        </p>

        {/* <dl className="rv rv3 mt-[clamp(18px,3vh,32px)] grid w-full grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-[clamp(20px,4vw,40px)] border-t border-cream/[0.14] pt-[clamp(28px,4vh,44px)]">
          {FACTS.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-[7px]">
              <dt className="text-[9.5px] uppercase tracking-[0.24em] text-glow/85">
                {label}
              </dt>
              <dd className="font-serif text-xl font-light">{value}</dd>
            </div>
          ))}
        </dl> */}

        {/* contact us is parked — see app/_contact/page.tsx
        <Link
          href="/contact"
          className="rv rv4 mt-[clamp(20px,3vh,34px)] border-b border-glow/50 pb-[7px] text-[10.5px] font-normal uppercase tracking-[0.28em] text-glow transition-colors hover:border-cream hover:text-cream"
        >
          Get in touch &rarr;
        </Link> */}
      </div>
    </main>
  );
}
