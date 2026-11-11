"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { CTA_LABELS, LEARN_LINKS, NAV_ITEMS } from "@/lib/constants";
import { SITE } from "@/lib/site";
import CtaLink from "@/components/ui/CtaLink";
import { ctaCompact } from "@/components/ui/cta";

/**
 * Site header.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * THE BACKDROP IS ALWAYS ON. DO NOT MAKE IT CONDITIONAL AGAIN.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * This previously floated transparently over the hero and chose its text
 * colour at render time from `usePathname()`. That shipped white links on the
 * cream homepage in production, where they were invisible: `usePathname()`
 * HAS NO VALUE IN VERCEL'S SERVER RENDER, so the prerendered HTML took the
 * wrong branch while local builds looked fine.
 *
 * ANY design where contrast depends on the route, the scroll position, or
 * hydration has an unsafe state, and sooner or later it ships. A permanent
 * backdrop has exactly one state: ink on cream, 11.24:1, identical with
 * JavaScript off. `npm run verify` asserts it ("Nav contrast").
 *
 * Layout (2026-11-11): five items, a Learn menu, and a gold booking button.
 * Below lg the bar shows the wordmark, a compact gold "Book free call" and the
 * menu button — the booking action is never more than one tap away on a phone,
 * which it was not when the header showed only a hamburger.
 */
const linkClass = "nav-link text-ink relative inline-flex min-h-12 items-center px-3 text-sm font-semibold transition-colors hover:text-forest";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const learnRef = useRef<HTMLDivElement>(null);
  const learnButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  /* Decorative only (active underline). Wrong before hydration harms nobody. */
  const pathname = usePathname() ?? "";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Learn menu: Escape returns focus to its button; a click outside closes it.
  useEffect(() => {
    if (!learnOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLearnOpen(false);
        learnButtonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!learnRef.current?.contains(e.target as Node)) setLearnOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [learnOpen]);

  const learnActive = LEARN_LINKS.some((l) => isActive(pathname, l.href));
  const underline =
    "after:absolute after:bottom-2 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:bg-forest";

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-forest focus:text-cream focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      {/* Always rendered, always opaque. Scroll only deepens the shadow. */}
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 z-[25] h-16 lg:h-20 bg-cream/95 backdrop-blur-sm transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
      />

      <nav
        className="fixed top-0 left-0 right-0 z-[50] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-7xl px-3 min-[400px]:px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-2 lg:h-20">
            <Link
              href="/"
              className="font-heading text-lg font-semibold tracking-wide text-forest min-[400px]:text-xl lg:text-2xl"
            >
              {SITE.name}
            </Link>

            {/* Desktop */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) =>
                "children" in item ? (
                  <div
                    key={item.label}
                    ref={learnRef}
                    className="relative"
                    onBlur={(e) => {
                      // Tabbing out of the menu closes it.
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setLearnOpen(false);
                    }}
                  >
                    <button
                      ref={learnButtonRef}
                      type="button"
                      className={`${linkClass} gap-1 ${learnActive ? underline : ""}`}
                      aria-expanded={learnOpen}
                      aria-controls="learn-menu"
                      onClick={() => setLearnOpen((o) => !o)}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform ${learnOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {/*
                      Hidden with the `hidden` attribute, not unmounted, so the
                      three links stay in the server-rendered HTML.
                    */}
                    <ul
                      id="learn-menu"
                      hidden={!learnOpen}
                      className="absolute left-0 top-full mt-1 min-w-48 rounded-xl border border-forest/15 bg-white p-2 shadow-lg"
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setLearnOpen(false)}
                            className={`flex min-h-12 items-center rounded-lg px-4 text-sm font-semibold transition-colors hover:bg-mint ${
                              isActive(pathname, child.href) ? "text-forest" : "text-ink"
                            }`}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${linkClass} ${isActive(pathname, item.href) ? underline : ""}`}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <CtaLink href={SITE.booking.path} className={`ml-3 ${ctaCompact}`}>
                {CTA_LABELS.short}
              </CtaLink>
            </div>

            {/* Below lg: compact booking button + menu */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <CtaLink href={SITE.booking.path} className={`${ctaCompact} px-3.5 min-[400px]:px-4`}>
                {CTA_LABELS.short}
              </CtaLink>
              <button
                ref={menuButtonRef}
                type="button"
                className="inline-flex size-12 items-center justify-center rounded-full text-ink"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile drawer. `inert` while closed so its links leave the tab order. */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        inert={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-cream shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col px-6 pt-20 pb-10">
            {NAV_ITEMS.map((item) =>
              "children" in item ? (
                <div key={item.label} className="border-b border-ink/10 py-3">
                  {/* A group label, not a heading — the drawer sits outside the page outline. */}
                  <p className="eyebrow text-forest">{item.label}</p>
                  <ul className="mt-1">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex min-h-12 items-center pl-3 text-lg font-semibold ${
                            isActive(pathname, child.href) ? "text-forest" : "text-ink"
                          }`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-14 items-center border-b border-ink/10 text-lg font-semibold ${
                    isActive(pathname, item.href) ? "text-forest" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
            <CtaLink
              href={SITE.booking.path}
              className="mt-6 w-full"
              onClick={() => setMobileOpen(false)}
            >
              {CTA_LABELS.primary}
            </CtaLink>
          </div>
        </nav>
      </div>
    </>
  );
}
