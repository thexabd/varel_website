/**
 * Things people have actually said about Varel.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * THE RULE: nothing goes in this array that someone did not say.
 *
 * The rest of the site is careful to the point of stubbornness about this —
 * no product is named before it exists, no percentage is printed before it is
 * signed off, and the About page's figures stay off the page entirely until
 * every one of them is confirmed. A testimonial is the easiest thing on a site
 * to invent and the most expensive thing to be caught inventing, so it gets the
 * same treatment: the section below renders only when this array has something
 * in it, and an empty array simply removes it from the page.
 *
 * Nothing here may be a claim about what the formula does. These are responses
 * to the brand and the approach, gathered while there is no product on sale;
 * a quote that reads as an efficacy claim is a marketing claim about an
 * unreleased cosmetic, whoever happens to have said it.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * To add one, copy the shape:
 *
 *   {
 *     text: "The only skincare brand I have seen admit the thing is not ready.",
 *     attribution: "Priya Raghunathan",
 *     context: "Waitlist, London",
 *   },
 *
 * `attribution` and `context` are both optional. Leave `attribution` off and
 * the quote stands on its own, which is the right call for anything said in a
 * DM or passed on second-hand — better an unattributed line than a name used
 * without asking. Ask before printing anyone's name.
 */

export type Quote = {
  /** What they said, verbatim. Trim it, but do not rewrite it. */
  text: string;
  /** Who said it. Omit and the quote renders unattributed. */
  attribution?: string;
  /** How they know us — "Waitlist", a city, a role, a publication. */
  context?: string;
};

export const QUOTES: readonly Quote[] = [
  {
    text: "Looks premium and straight out of a five-star hotel",
    context: "Instagram, Bangalore",
  },
];
