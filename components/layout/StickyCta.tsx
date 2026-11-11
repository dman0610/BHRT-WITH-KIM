"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import CtaLink from "@/components/ui/CtaLink";
import { CTA_LABELS } from "@/lib/constants";
import { SITE } from "@/lib/site";

/**
 * Fixed booking bar for phones (below md / 768px).
 *
 * Shows once the page's opening CTAs have scrolled away, hides again while a
 * closing CTA or the footer is on screen — so it never sits on top of a
 * button that does the same job, and never covers the end of the page.
 *
 *   start: [data-sticky-cta-start] (the hero buttons); on pages without one,
 *          the first section of <main>
 *   stop:  [data-sticky-cta-stop]  (CTASection, the footer)
 *
 * Pure progressive enhancement: hidden until JavaScript runs, and absent on
 * /book pages, where the visitor is already booking. `inert` while hidden so
 * its links are not tab stops; bottom padding respects the home indicator
 * (viewport-fit=cover is set in app/layout.tsx).
 */
export default function StickyCta() {
  const pathname = usePathname() ?? "";
  const [show, setShow] = useState(false);
  const onBooking = pathname.startsWith("/book");

  useEffect(() => {
    if (onBooking) return;
    const start =
      document.querySelector("[data-sticky-cta-start]") ??
      document.querySelector("#main-content section");
    const stops = Array.from(document.querySelectorAll("[data-sticky-cta-stop]"));

    let pastStart = false;
    const stopsInView = new Set<Element>();
    const update = () => setShow(pastStart && stopsInView.size === 0);

    const startObserver = new IntersectionObserver(([entry]) => {
      pastStart = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    });
    const stopObserver = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) stopsInView.add(e.target);
        else stopsInView.delete(e.target);
      }
      update();
    });

    if (start) startObserver.observe(start);
    stops.forEach((s) => stopObserver.observe(s));
    return () => {
      startObserver.disconnect();
      stopObserver.disconnect();
    };
  }, [pathname, onBooking]);

  if (onBooking) return null;
  const visible = show;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      inert={!visible}
      aria-hidden={!visible}
    >
      <div className="flex gap-2 border-t border-forest/15 bg-cream/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(30,58,41,0.10)] backdrop-blur-sm">
        <CtaLink href={SITE.booking.path} className="flex-1 px-4">
          {CTA_LABELS.short}
        </CtaLink>
        <CtaLink href="/quiz" variant="secondary" className="px-6">
          Quiz
        </CtaLink>
      </div>
    </div>
  );
}
