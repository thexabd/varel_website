import { InterestForm } from "@/components/InterestForm";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Page() {
  return (
    <main className="flex min-h-[100svh] flex-col">
      <ScrollReveal />

      {/* Hero */}
      <section className="flex min-h-[100svh] flex-col items-center justify-center gap-[clamp(22px,3vh,38px)] px-[clamp(24px,6vw,80px)] py-[clamp(72px,10vh,120px)] text-center">
        <p className="f1 text-[clamp(9.5px,1.1vw,11px)] uppercase tracking-[0.42em] text-cream/45">
          Coming soon
        </p>

        <h1 className="f2 pl-[0.32em] font-serif text-[clamp(46px,9vw,104px)] font-light leading-none tracking-[0.32em] text-glow">
          VAREL
        </h1>

        <div
          aria-hidden
          className="hr-rule h-px w-[clamp(40px,6vw,64px)] bg-gold/60"
        />

        <p className="f3 max-w-[34ch] text-[clamp(16px,1.7vw,20px)] leading-[1.75] text-cream/70 [text-wrap:pretty]">
          Skincare, stripped back. Four steps, nothing you can&rsquo;t
          pronounce.
        </p>

        <a
          href="#register"
          className="f4 mt-1.5 border-b border-gold/50 pb-[7px] font-normal text-[clamp(10px,1.05vw,11.5px)] uppercase tracking-[0.28em] text-glow transition-colors hover:border-cream hover:text-cream"
        >
          Register interest
        </a>

        <p
          aria-hidden
          className="f5 mt-[clamp(24px,5vh,56px)] text-[10px] uppercase tracking-[0.3em] text-cream/30"
        >
          Scroll
        </p>
      </section>

      {/* About */}
      <section
        id="about"
        className="flex justify-center px-[clamp(24px,6vw,80px)] py-[clamp(80px,14vh,160px)]"
      >
        <div className="flex w-full max-w-[560px] flex-col items-center gap-[clamp(18px,2.4vh,26px)] text-center">
          <h2 className="rv text-[10.5px] uppercase tracking-[0.36em] text-gold/85">
            About Varel
          </h2>
          {/* TODO: replace with final brand copy. */}
          <p className="rv rv2 font-serif text-[clamp(23px,3vw,30px)] font-light leading-[1.55] text-cream [text-wrap:pretty]">
            Varel began with a simple frustration: shelves of products, none of
            them made for the way men actually wash their face.
          </p>
          <p className="rv rv3 text-[clamp(14px,1.5vw,15.5px)] leading-[1.9] text-cream/60 [text-wrap:pretty]">
            So we built the shortest routine that still works — four steps,
            formulated with ingredients you can read out loud. No twelve-bottle
            rituals, no borrowed language, nothing on the label that isn&rsquo;t
            doing a job.
          </p>
        </div>
      </section>

      {/* Register interest */}
      <section
        id="register"
        className="flex justify-center px-[clamp(24px,6vw,80px)] pb-[clamp(80px,14vh,160px)]"
      >
        <div className="flex w-full max-w-[520px] flex-col items-center gap-[clamp(22px,3vh,32px)] border-t border-cream/[0.14] pt-[clamp(48px,8vh,72px)]">
          <div className="rv flex flex-col gap-2.5 text-center">
            <h2 className="font-serif text-[clamp(28px,4vw,38px)] font-light leading-[1.2] tracking-[0.03em]">
              Be the first to know
            </h2>
            <p className="text-[clamp(13px,1.4vw,14.5px)] leading-[1.6] text-cream/50">
              One email when we launch. Nothing else.
            </p>
          </div>

          <InterestForm />
        </div>
      </section>

      <footer className="mt-auto flex flex-wrap justify-center gap-[clamp(18px,4vw,38px)] border-t border-cream/[0.12] px-[clamp(24px,6vw,80px)] py-[clamp(28px,4vh,38px)] text-[10.5px] uppercase tracking-[0.2em] text-cream/45">
        <a
          href="https://instagram.com"
          className="transition-colors hover:text-glow"
        >
          Instagram
        </a>
        <a
          href="mailto:hello@varel.co"
          className="transition-colors hover:text-glow"
        >
          hello@varel.co
        </a>
        <span>&copy; 2026 Varel</span>
      </footer>
    </main>
  );
}
