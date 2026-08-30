/**
 * The product, and where it sits in the formulation run.
 *
 * One entry, deliberately. A second product is not named here until it is real:
 * naming it turns it into a promise, and the cost of breaking that promise is
 * higher than the cost of never having made it. The array shape is kept so a
 * confirmed product can simply be appended — the index, the filters and the
 * ingredients page all size themselves to whatever is in it.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * Sourced from the Varel formulation brief (gel-to-foam cleanser, hero SKU).
 * That document is confidential and NDA-bound, so what crosses into this file
 * is only what belongs on a public page: INCI names, roles, format, fill volume
 * and the pH window. Target percentages, the stability protocol and everything
 * addressed to the manufacturer stay out of the repo entirely.
 *
 * Still unconfirmed and still written as such: release date and price.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** The four stages of the run, in order. Drives the meter on cards and PDPs. */
export const STAGES = [
  {
    name: "Brief set",
    body: "The ingredient list and the pH window are fixed.",
  },
  {
    name: "Lab trials",
    body: "The current batch is in stability testing.",
  },
  {
    name: "Wear panel",
    body: "A panel of reactive-skin testers. Not yet open.",
  },
  {
    name: "First fill",
    body: "Date to be confirmed.",
  },
] as const;

/** Widen this as real products arrive; an unused category is a hint. */
export type Category = "Cleanse";

/**
 * One of the named ingredients on the ingredients page.
 *
 * A short, chosen set rather than the whole formula: a reader deciding whether
 * a cleanser suits reactive skin is reading for the handful that carry the
 * product, and eighteen INCI names in a column is a document, not an argument.
 * The complete list is still published directly underneath, as `ingredients`.
 */
export type KeyIngredient = {
  /** INCI name, as it appears on the label. */
  name: string;
  /** What it is doing here. Sensorial and factual — never an outcome claim. */
  role: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  /** Small caps line under the title. */
  spec: string;
  /**
   * The product still, served from /public. Portrait, shot on the same navy as
   * the site so the frame reads as a window rather than as a pasted-in photo.
   * Leave it off and every frame falls back to the tonal panel.
   */
  image?: string;
  /** One line, used on cards. */
  summary: string;
  /** Full paragraph, used on the product page. */
  body: string;
  /** Index into STAGES. */
  stage: number;
  /**
   * The label line — every INCI name in one run, for the product page.
   *
   * TODO — brand sign-off. Descending order is inferred from the brief's target
   * ranges, and several ingredients sit in overlapping bands, so the order here
   * is provisional. It must be confirmed against the final batch before it is
   * printed on anything.
   */
  ingredients: string;
  /**
   * The few the formula is built around, for the ingredients page. Deliberately
   * short — everything omitted here is still named in `ingredients` above, so
   * this is a matter of emphasis rather than of disclosure.
   */
  keyIngredients: readonly KeyIngredient[];
  release: string;
  price: string;
  /** Why it is not for sale — the design's third disclosure row. */
  why: string;
};

export const PRODUCTS: readonly Product[] = [
  {
    slug: "the-cleanser",
    name: "The Cleanser",
    category: "Cleanse",
    spec: "Gel-to-foam · 100ml",
    image: "/the-cleanser.jpg",
    summary: "Gel-to-foam · 100ml · sulfate-free",
    body: "A gel that breaks to a foam under water, then rinses without the tight, stripped feeling that sends most people straight to a moisturiser. The surfactant system is sulfate-free, the preservative is paraben-free, and the whole formula is held at skin pH. It is still moving between iterations, which is why it isn't for sale.",
    stage: 1,
    ingredients:
      "Aqua, sodium lauroyl methyl isethionate, glycerin, niacinamide, cocamidopropyl betaine, sodium cocoyl isethionate, betaine, panthenol, phenoxyethanol, zinc PCA, salicylic acid, carbomer, ceramide NP, allantoin, sodium hyaluronate, ethylhexylglycerin, parfum, citric acid, sodium citrate. Order provisional, ratios still moving.",
    keyIngredients: [
      {
        name: "Sodium lauroyl methyl isethionate",
        role: "The sulfate-free surfactant the whole format is built on — a gel in the tube, a foam under water.",
      },
      {
        name: "Ceramide NP",
        role: "A barrier lipid. Pre-dispersed rather than dropped in as raw powder, which is the only way it sits properly in a water-based gel.",
      },
      {
        name: "Panthenol",
        role: "Soothing. The brief holds it above a floor rather than at the token level that lets a brand print the name.",
      },
      {
        name: "Salicylic acid",
        role: "Held to whatever a pH of 5.0 to 5.5 can carry. Where the two disagree, the acid gives way and the pH stays.",
      },
      {
        name: "Niacinamide",
        role: "Part of the thin layer left behind after the rinse. We treat that as a texture decision and claim nothing further for it.",
      },
      {
        name: "Glycerin",
        role: "The winter ingredient. Most of how skin feels an hour after washing comes from here.",
      },
    ],
    release: "To be confirmed",
    price: "To be confirmed",
    why: "It has cleared the brief but not the wear panel. Nothing leaves the lab until it does, and the waitlist tests it before anyone can buy it.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
