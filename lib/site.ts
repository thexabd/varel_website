/**
 * Copy and structure shared by the nav, the footer and the drawer.
 *
 * The design draws four primary links plus a desktop-only utility row. Search
 * and Journal have no route yet, so they are absent here rather than rendered
 * as dead labels — add them back the moment a page exists.
 */

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Every "Join the waitlist" CTA lands here. The footer carries the signup
 * field on every route, so the anchor always resolves — no page invented for a
 * form that is three fields long.
 */
export const WAITLIST_HREF = "#waitlist";

/** The account itself, so a change of handle is one edit rather than three. */
export const INSTAGRAM_HANDLE = "varel.club";
export const INSTAGRAM_HREF = `https://instagram.com/${INSTAGRAM_HANDLE}`;

export const TAGLINE =
  "Considered skincare for reactive skin. Currently in formulation.";

/**
 * Lives here, not in ContactForm, deliberately. ContactForm is a "use client"
 * module: a plain constant exported from one and imported by a Server Component
 * arrives as a client-reference proxy, not a string, so `mailto:${...}` renders
 * as "mailto:[object Object]" and the link silently dies. Shared values that
 * both sides need belong in a module with no "use client" directive.
 */
export const CONTACT_EMAIL = "varel.skin@gmail.com";
