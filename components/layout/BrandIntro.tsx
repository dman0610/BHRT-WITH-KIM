"use client";

import { useLayoutEffect, useRef } from "react";
import { SITE } from "@/lib/site";
import { RETIRE_CSS } from "@/components/layout/brand-intro-gate";

/**
 * Homepage brand intro (2026-11-28). A thin vine-green line draws across the
 * screen centre, then erases left to right while the "BHRT with Kim" letters
 * form behind it; the wordmark then flies into the navbar logo slot as the
 * cream backdrop fades and the page appears. ~2.45s end to end.
 *
 * Adapted from the "Brusha" studio hero (21st.dev): same choreography, our
 * wordmark and colours, cut from 4.6s to ~2.45s so the hero is not held back.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * WHY IT IS BUILT THE WAY IT IS
 * ─────────────────────────────────────────────────────────────────────────
 *
 * 1. THE TIMELINE IS CSS, NOT JAVASCRIPT. The backdrop fade, the line and the
 *    letters are CSS animations (globals.css, "Brand intro"), so they run from
 *    first paint and finish even if JavaScript never loads — the overlay can
 *    never get stuck over the page. JavaScript adds only the flight into the
 *    logo slot; without it the wordmark fades out with the backdrop.
 *
 * 2. ONCE PER VISIT, DECIDED BEFORE PAINT. INTRO_GATE (brand-intro-gate.ts,
 *    rendered inline in app/layout.tsx) runs before the overlay is parsed. On a repeat load in
 *    the same tab session, or with reduced motion, it injects a style that
 *    hides the overlay, so it never flashes. Client-side navigation back to
 *    "/" never replays it (see the layout effect below).
 *
 * 3. NO TEXT IN THE HTML. The letters are CSS generated content
 *    (`data-ch` → ::before), and the whole overlay is aria-hidden. The real
 *    wordmark is the navbar link; this is decoration over it, so it adds no
 *    duplicate text for crawlers or screen readers, and it does not change the
 *    page's content fingerprint (scripts/content-hash.mjs).
 *
 * 4. ANY INPUT SKIPS IT. A tap, key press, wheel or touch finishes every
 *    animation at once. Nobody waits on decoration to reach the booking button.
 */

/** Seconds; mirrored in globals.css. FLY_AT is when the flight starts. */
const FLY_AT = 1.75;
const FLY_FOR = 0.7;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

declare global {
  interface Window {
    __bhrtIntro?: "play" | "skip" | "done";
  }
}

/**
 * The line: a loose curve that loops over the B, then runs out past the end.
 * Drawn in a 600×137 box stretched over the wordmark; `pathLength=1` lets the
 * CSS dash animation work in fractions of the path.
 */
const LINE =
  "M-14 98 C 12 98, 30 46, 56 44 C 84 42, 94 90, 68 98 C 46 104, 40 68, 78 64 " +
  "C 170 56, 250 106, 330 92 C 400 80, 430 58, 500 66 C 556 72, 588 96, 616 92";

/**
 * Each letter starts forming as the erasing tail passes it (0.98s → 1.53s),
 * timed from frames of the real line: the loop over the B takes the first
 * stretch of the path, so the tail only reaches the B at about 1.0s.
 */
const ERASE_START = 0.98;
const ERASE_FOR = 0.55;

export default function BrandIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const mark = markRef.current;
    if (!root || !mark) return;

    const retire = () => {
      if (window.__bhrtIntro !== "skip") {
        const s = document.createElement("style");
        s.textContent = RETIRE_CSS;
        document.head.appendChild(s);
      }
      window.__bhrtIntro = "done";
    };

    // Already hidden by the gate (repeat load, reduced motion, blocked storage).
    if (getComputedStyle(root).display === "none") return;

    // Arrived by client-side navigation, or the gate never ran: don't replay.
    if (window.__bhrtIntro !== "play") {
      retire();
      return;
    }

    const logo = document.querySelector<HTMLElement>("[data-brand-logo]");
    const timers: number[] = [];
    let flight: Animation | undefined;

    const finish = () => {
      // Skipped: the hero photo need not wait for the intro any more.
      const now = document.createElement("style");
      now.textContent = ":root{--intro-hold:0s}";
      document.head.appendChild(now);
      for (const a of root.getAnimations({ subtree: true })) a.finish();
      logo?.getAnimations().forEach((a) => a.finish());
      flight?.finish();
      cleanup();
      retire();
    };

    const onInput = () => finish();
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const cleanup = () => {
      timers.forEach(clearTimeout);
      events.forEach((e) => window.removeEventListener(e, onInput));
    };
    events.forEach((e) => window.addEventListener(e, onInput, { passive: true }));

    // Where the CSS timeline is now, so the flight joins it on cue.
    const backdrop = root.querySelector<HTMLElement>(".bi-backdrop");
    const elapsed = Number(backdrop?.getAnimations()[0]?.currentTime ?? 0) / 1000;
    const wait = Math.max(0, FLY_AT - elapsed);

    const fly = () => {
      // Hydrated too late to fly cleanly: let the CSS fade finish the job.
      if (!logo || elapsed > FLY_AT + 0.1) return;

      const m = mark.getBoundingClientRect();
      const t = logo.getBoundingClientRect();
      const start = getComputedStyle(mark).transform;
      const dx = t.left + t.width / 2 - (m.left + m.width / 2);
      const dy = t.top + t.height / 2 - (m.top + m.height / 2);
      const k = t.width / mark.offsetWidth;

      mark.classList.add("bi-flying");
      flight = mark.animate(
        [
          { transform: start },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${k})` },
        ],
        { duration: FLY_FOR * 1000, easing: EASE, fill: "forwards" },
      );
    };

    // Measure after webfonts settle, so the landing matches the real logo.
    document.fonts.ready.then(() => {
      timers.push(window.setTimeout(fly, wait * 1000));
    });
    timers.push(
      window.setTimeout(() => {
        cleanup();
        retire();
      }, (FLY_AT + FLY_FOR + 0.15) * 1000),
    );

    return cleanup;
  }, []);

  const letters = [...SITE.name];
  const last = Math.max(1, letters.length - 1);

  return (
    <div id="brand-intro" ref={rootRef} aria-hidden="true" className="brand-intro">
      <div className="bi-backdrop" />
      <span ref={markRef} className="bi-mark font-heading text-lg font-semibold tracking-wide text-forest min-[400px]:text-xl lg:text-2xl">
        <svg className="bi-line" viewBox="0 0 600 137" preserveAspectRatio="none" focusable="false">
          <path d={LINE} pathLength={1} />
        </svg>
        {/*
          The whole word holds the box and takes over just before the flight,
          so the landing has the logo's own kerning; the separate letters on
          top of it are only for forming.
        */}
        <span data-ch={SITE.name} className="bi-word" />
        <span className="bi-letters">
          {letters.map((ch, i) => (
            <span
              key={i}
              data-ch={ch}
              className="bi-letter"
              style={{ animationDelay: `${(ERASE_START + (i / last) * ERASE_FOR).toFixed(3)}s` }}
            />
          ))}
        </span>
      </span>
    </div>
  );
}
