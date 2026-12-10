/**
 * Button styles for every call to action on the site.
 *
 * A plain module, deliberately — NOT inside components/ui/button.tsx. That
 * file is "use client", and an export from a client module is a client
 * reference when imported by a server component, so `buttonVariants()` cannot
 * be called from the server-rendered pages that hold most of these CTAs. These
 * strings can be used anywhere.
 *
 * Four variants, and the colour rule is the point of them:
 *
 *   primary          pale sage ("book") — BOOKING ONLY. If it is book-coloured,
 *                    it books a visit.
 *   secondary        forest outline, on cream, mint or white
 *   secondaryOnDark  cream outline, on forest or forest-deep
 *   solid            forest fill — non-booking actions: form submits, quiz steps
 *
 * Every variant is at least 48px tall (min-h-12), which is the tap-target
 * floor. Focus is the sitewide :focus-visible ring in globals.css — forest on
 * light surfaces, cream inside `.surface-dark`.
 */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 " +
  "text-center text-base font-semibold leading-tight transition-colors " +
  "disabled:pointer-events-none disabled:opacity-50";

export const ctaStyles = {
  // The forest border draws the button on light surfaces, where the pale
  // fill is only 1.15:1 against cream. See the palette note in globals.css.
  primary: `${base} border border-forest/50 bg-book text-on-book shadow-sm hover:bg-book-hover`,
  secondary: `${base} border-2 border-forest bg-transparent text-forest hover:bg-forest hover:text-cream`,
  secondaryOnDark: `${base} border-2 border-cream bg-transparent text-cream hover:bg-cream hover:text-forest`,
  solid: `${base} border border-transparent bg-forest text-cream hover:bg-forest-deep`,
} as const;

export type CtaVariant = keyof typeof ctaStyles;

/** The compact header button: same colours, tighter padding, still 48px tall. */
export const ctaCompact = "px-4 text-sm";
