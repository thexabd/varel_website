import type { Metadata } from "next";
import Link from "next/link";

import { WaitlistLink } from "@/components/WaitlistLink";
import { notFound } from "next/navigation";

import { Disclosure } from "@/components/Disclosure";
import { Frame } from "@/components/Frame";
import { StageMeter } from "@/components/StageMeter";
import { PRODUCTS, STAGES, getProduct } from "@/lib/products";

type Params = { params: { slug: string } };

// Static export: a page is written at build time for each product that exists,
// and there is no server to render one for a slug that does not. /the-sunscreen
// was removed from PRODUCTS, so it is no longer emitted — out/products/ holds
// only the-cleanser and a static host serves its own 404 for anything else.
//
// `export const dynamicParams = false` looks like it belongs here and does not:
// on Next 14 with `output: export` it stops generateStaticParams from being
// detected at all, 500-ing every product page. `next dev` still reports a 500
// rather than a 404 for a removed slug; the exported site does not.
export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return { title: product.name, description: product.body };
}

export default function ProductPage({ params }: Params) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  return (
    <main className="lg:grid lg:grid-cols-2">
      {/* ── Imagery ─────────────────────────────────────────────────────
          One tall still on a phone; on desktop the hero plus, while the shoot
          is still outstanding, two supporting frames — hairline-separated the
          way the grid on the index is.

          The supporting pair is only drawn while there is no real still. Empty
          tonal panels read as composed restraint on their own; stacked under an
          actual photograph they read as two images that failed to load. They
          come back when there is a second and third frame to put in them. */}
      {/* self-start: the wrapper's background is only there to paint the
          hairline between stacked frames, so it must not stretch to the height
          of the taller detail column — it would show as a slab of grey under
          the last frame. */}
      <div className="flex flex-col gap-px self-start bg-glow/20">
        <Frame
          src={product.image}
          className="aspect-[7/8] w-full"
          alt={product.image ? product.name : `${product.name} — still to come`}
        />
        {!product.image && (
          <div className="hidden gap-px lg:grid lg:grid-cols-2">
            <Frame className="h-[360px]" />
            <Frame className="h-[360px]" />
          </div>
        )}
      </div>

      {/* ── Detail ─────────────────────────────────────────────────────── */}
      <div className="px-[clamp(22px,4vw,88px)] pb-[clamp(48px,7vw,96px)] pt-9 lg:pt-[88px]">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.28em] text-cream/45">
          <Link href="/products" className="transition-colors hover:text-glow">
            Products
          </Link>
          <span aria-hidden> / </span>
          <span>{product.category}</span>
        </nav>

        <p className="mt-6 inline-block border border-gold/50 px-3 py-1.5 text-[9.5px] uppercase tracking-[0.22em] text-glow">
          In formulation · {STAGES[product.stage].name}
        </p>

        <h1 className="mt-5 font-serif text-[44px] font-light leading-[1.06] text-cream lg:text-[62px]">
          {product.name}
        </h1>

        <p className="mt-4 text-[10.5px] uppercase tracking-[0.24em] text-gold lg:text-[11px] lg:tracking-[0.28em]">
          {product.spec}
        </p>

        <p className="mt-5 max-w-[440px] text-[15px] leading-[1.9] text-cream/70 [text-wrap:pretty] lg:mt-7 lg:text-[16px] lg:leading-[1.95]">
          {product.body}
        </p>

        <div className="my-9 max-w-[440px] border border-gold/30 p-6 lg:my-[34px] lg:mt-10">
          <StageMeter stage={product.stage} />
          <dl className="mt-5 space-y-2.5 text-[13px] text-cream/70 lg:text-[14px]">
            <div className="flex justify-between gap-4">
              <dt>Expected release</dt>
              <dd className="text-glow">{product.release}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Price</dt>
              <dd className="text-cream/45">{product.price}</dd>
            </div>
          </dl>
        </div>

        <div className="flex max-w-[440px] flex-col gap-3 sm:flex-row">
          <WaitlistLink className="flex-1 bg-cream py-4 text-center text-[11px] uppercase tracking-[0.22em] text-navy transition-colors hover:bg-glow">
            Notify me
          </WaitlistLink>
          {/* The wear panel has no application form of its own yet, so this
              hands the reader to the contact page rather than to a route that
              does not exist. */}
          <Link
            href="/contact"
            className="flex-1 border border-cream/35 py-4 text-center text-[11px] uppercase tracking-[0.22em] text-cream transition-colors hover:border-glow hover:text-glow"
          >
            Apply to test
          </Link>
        </div>

        <div className="mt-12 max-w-[440px] lg:mt-[52px]">
          <Disclosure label="Working formula" defaultOpen>
            {product.ingredients}
          </Disclosure>
        </div>
      </div>
    </main>
  );
}
