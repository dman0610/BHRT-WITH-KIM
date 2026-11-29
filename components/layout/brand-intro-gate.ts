/**
 * The brand intro's before-paint gate. A plain module, deliberately — NOT in
 * BrandIntro.tsx: that file is "use client", and a value exported from a
 * client module reaches a server component (app/layout.tsx) as a client
 * reference, not as the string.
 */

/** Style that permanently retires the intro for this document. */
export const RETIRE_CSS =
  "#brand-intro{display:none!important}[data-brand-logo]{animation:none!important}";

/**
 * Inline, parser-blocking script for app/layout.tsx. Plays the intro on the
 * first homepage load of a tab session; on a repeat load, with reduced motion,
 * or if storage is blocked, it hides the overlay before it can paint. Plain
 * ES5 so it runs anywhere.
 */
export const INTRO_GATE = `(function(){function r(){var s=document.createElement("style");s.textContent=${JSON.stringify(
  RETIRE_CSS,
)};document.head.appendChild(s);window.__bhrtIntro="skip"}try{if(location.pathname!=="/")return;if(sessionStorage.getItem("bhrt-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches){r();return}sessionStorage.setItem("bhrt-intro","1");window.__bhrtIntro="play"}catch(e){r()}})();`;
