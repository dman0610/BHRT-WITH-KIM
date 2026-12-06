"use client";

import { useEffect, useRef } from "react";

/**
 * Pauses the meadow's idle loops (plant sway, the star, the bird and its wing)
 * while the hero is off screen: motion nobody can see still costs a scrolling
 * visitor frames and battery. Renders an empty span; works on its parent
 * `.meadow`.
 *
 * Only the idle loops are paused (`.mw-paused` in globals.css), never the
 * entrance, which would otherwise freeze half-risen if it started off screen.
 */
export default function MeadowMotionGate() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const meadow = ref.current?.parentElement;
    if (!meadow || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      meadow.classList.toggle("mw-paused", !entry.isIntersecting);
    });
    observer.observe(meadow);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} hidden />;
}
