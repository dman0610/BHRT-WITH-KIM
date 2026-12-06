"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __bhrtSky?: (force?: string | null, date?: Date) => string;
    __bhrtSkyPhases?: string[];
  }
}

/**
 * Keeps the hero sky in step with the clock (hero-sky-script.ts does the
 * work; this only calls it). The inline script sets the right sky before the
 * first paint; this re-applies it every minute and when the tab comes back,
 * so a page left open drifts through sunset into dusk with the fade the
 * registered properties give. Also covers client-side navigation back to "/",
 * where the inline script does not run again.
 *
 * `/?sky=<look>` pins one look; `/?sky=cycle` steps through all six, 6s each,
 * so the transitions can be watched without waiting for sunset.
 */
export default function HeroSkyClock() {
  useEffect(() => {
    const apply = window.__bhrtSky;
    if (!apply) return;

    const pinned = new URLSearchParams(window.location.search).get("sky");
    const phases = window.__bhrtSkyPhases ?? [];

    if (pinned === "cycle") {
      let i = 0;
      apply(phases[i]);
      const id = window.setInterval(() => {
        i = (i + 1) % phases.length;
        apply(phases[i]);
      }, 6000);
      return () => window.clearInterval(id);
    }

    const tick = () => apply(pinned);
    tick();
    const id = window.setInterval(tick, 60_000);
    const onVisible = () => document.visibilityState === "visible" && tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return null;
}
