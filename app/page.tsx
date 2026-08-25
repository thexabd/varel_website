import { InterestForm } from "@/components/InterestForm";

// TODO: copy is drawn from the design and still wants a brand sign-off.
const ETHOS = [
  {
    n: "01",
    title: "Where it starts",
    body: "Skincare pared down to what actually works.",
  },
  {
    n: "02",
    title: "Short lists",
    body: "Every ingredient earns its place, or it's out.",
  },
  {
    n: "03",
    title: "Quietly made",
    body: "No claims we can't stand behind.",
  },
] as const;

export default function Page() {
  return (
    <main className="relative z-20 flex flex-col">
      {/* Hero */}
      <section className="box-border flex min-h-[82svh] flex-col items-center justify-center gap-[clamp(24px,3.4vh,40px)] px-[clamp(24px,6vw,80px)] pb-[clamp(60px,9vh,110px)] pt-[clamp(48px,8vh,90px)] text-center">
        <p className="f1 text-[clamp(9.5px,1.1vw,11px)] uppercase tracking-[0.44em] text-cream/70">
          Coming soon
        </p>

        {/* The floor of the clamp sets the phone size: at 42px the wordmark ate
            ~59% of a 390px screen against ~41% on desktop, which is what made
            the two look like different designs. */}
        <h1 className="f2 flex justify-center">
          <img
            src="/varel-wordmark.png"
            alt="Varel"
            width={737}
            height={118}
            className="block h-[clamp(34px,7.4vw,96px)] w-auto max-w-[82vw] [filter:drop-shadow(0_0_60px_rgba(232,201,122,.3))]"
          />
        </h1>

        <div
          aria-hidden
          className="hr-rule -mt-1.5 h-px w-[clamp(44px,6vw,68px)] bg-glow/60"
        />

        <p className="f3 max-w-[34ch] text-[clamp(16px,1.7vw,20px)] leading-[1.75] text-cream/70 [text-wrap:pretty]">
          A quieter kind of skincare. <br />
          Built to actually finish.
        </p>

        <a
          href="#register"
          className="f4 mt-1 border-b border-glow/50 pb-[7px] text-[clamp(10px,1.05vw,11.5px)] font-normal uppercase tracking-[0.28em] text-glow transition-colors hover:border-cream hover:text-cream"
        >
          Register interest
        </a>

        <div
          aria-hidden
          className="f5 mt-[clamp(20px,4vh,44px)] flex flex-col items-center gap-2.5"
        >
          <div className="bob flex flex-col items-center gap-2.5">
            <span className="text-[9.5px] uppercase tracking-[0.32em] text-cream/30">
              Scroll
            </span>
            <span className="h-[38px] w-px bg-gradient-to-b from-glow/50 to-transparent" />
          </div>
        </div>
      </section>

      {/* Ethos */}
      <section
        id="ethos"
        className="px-[clamp(24px,6vw,80px)] py-[clamp(50px,9vh,100px)]"
      >
        <h2 className="sr-only">What Varel is</h2>
        <div className="mx-auto grid max-w-[900px] grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-[clamp(28px,5vw,56px)] text-center">
          {ETHOS.map(({ n, title, body }, i) => (
            <div
              key={n}
              className={`rv ${["", "rv2", "rv3"][i]} flex flex-col items-center gap-2.5`}
            >
              <span
                aria-hidden
                className="font-mono text-[10px] tracking-[0.2em] text-glow/85"
              >
                {n}
              </span>
              <h3 className="font-serif text-[clamp(19px,2.2vw,23px)] font-light ">
                {title}
              </h3>
              <p className="max-w-[26ch] text-[13.5px] leading-[1.8] text-cream/55">
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Register interest */}
      <section
        id="register"
        className="flex justify-center px-[clamp(24px,6vw,80px)] pb-[clamp(70px,12vh,130px)] pt-[clamp(50px,9vh,100px)]"
      >
        <div className="flex w-full max-w-[520px] flex-col items-center gap-[clamp(22px,3vh,32px)] border-t border-cream/[0.14] pt-[clamp(44px,7vh,68px)]">
          <div className="rv flex flex-col gap-2.5 text-center">
            <h2 className="font-serif text-[clamp(28px,4vw,38px)] font-light leading-[1.2] tracking-[0.03em] text-gold">
              Be the first to know
            </h2>
            <p className="text-[clamp(13px,1.4vw,14.5px)] leading-[1.6] text-cream/50">
              One email when we launch. Nothing else.
            </p>
          </div>

          {/* Deliberately outside `.rv`: a reveal that never fires would leave
              the only conversion point on the site invisible. */}
          <InterestForm />
        </div>
      </section>
    </main>
  );
}
