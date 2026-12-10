"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { CTA_LABELS, NAV_ITEMS } from "@/lib/constants";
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
 * Layout (2026-11-11): five items, a Learn menu, and a booking button (pale sage, the booking colour).
 * Below lg the bar shows the wordmark, a compact "Book free call" and the
 * menu button — the booking action is never more than one tap away on a phone,
 * which it was not when the header showed only a hamburger.
 *
 * Phone menu (2026-12-10): a full-screen sheet under the header. While it is
 * open the header's cream backdrop rises above the dimming layer, so the
 * wordmark and close button sit on cream instead of floating over the page,
 * and the header's "Book free call" hides because the sheet ends with the
 * full booking button. The sheet opens with a Home link: a visitor could not
 * find her way back to the homepage, not knowing the wordmark is a link.
 */
const linkClass = "nav-link text-ink relative inline-flex min-h-12 items-center px-3 text-sm font-semibold transition-colors hover:text-forest";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  /** Label of the open desktop menu, or null. One menu open at a time. */
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuRefs = useRef(new Map<string, HTMLDivElement>());
  const menuButtonRefs = useRef(new Map<string, HTMLButtonElement>());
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

  // Desktop menus: Escape returns focus to the menu's button; a click outside closes it.
  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        menuButtonRefs.current.get(openMenu)?.focus();
        setOpenMenu(null);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!menuRefs.current.get(openMenu)?.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openMenu]);

  /*
    Home from the homepage: a same-URL link does not scroll, so tapping Home
    (or the wordmark) halfway down the page only closed the menu. Scroll back
    to the top of the hero instead. Other pages navigate normally and Next
    starts the homepage at the top.
  */
  const goHome = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (window.location.pathname !== "/") return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const menuId = (label: string) => `menu-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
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
        className={`fixed top-0 left-0 right-0 ${mobileOpen ? "z-[45]" : "z-[25]"} h-16 lg:h-20 bg-cream/95 backdrop-blur-sm transition-shadow duration-300 ${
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
              onClick={goHome}
              className="inline-flex min-h-12 items-center font-heading text-lg font-semibold tracking-wide text-forest min-[400px]:text-xl lg:text-2xl"
            >
              {/* The homepage brand intro lands on this span (BrandIntro.tsx). */}
              <span data-brand-logo>{SITE.name}</span>
            </Link>

            {/* Desktop */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) =>
                "children" in item ? (
                  <div
                    key={item.label}
                    ref={(el) => {
                      if (el) menuRefs.current.set(item.label, el);
                    }}
                    className="relative"
                    onBlur={(e) => {
                      // Tabbing out of the menu closes it.
                      if (!e.currentTarget.contains(e.relatedTarget as Node))
                        setOpenMenu((m) => (m === item.label ? null : m));
                    }}
                  >
                    <button
                      ref={(el) => {
                        if (el) menuButtonRefs.current.set(item.label, el);
                      }}
                      type="button"
                      className={`${linkClass} gap-1 ${
                        item.children.some((c) => isActive(pathname, c.href)) ? underline : ""
                      }`}
                      aria-expanded={openMenu === item.label}
                      aria-controls={menuId(item.label)}
                      onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform ${openMenu === item.label ? "rotate-180" : ""}`}
                      />
                    </button>
                    {/*
                      Hidden with the `hidden` attribute, not unmounted, so the
                      links stay in the server-rendered HTML.
                    */}
                    <ul
                      id={menuId(item.label)}
                      hidden={openMenu !== item.label}
                      className="absolute left-0 top-full mt-1 min-w-64 rounded-xl border border-forest/15 bg-white p-2 shadow-lg"
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpenMenu(null)}
                            className={`flex min-h-12 flex-col justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors hover:bg-mint ${
                              isActive(pathname, child.href) ? "text-forest" : "text-ink"
                            }`}
                          >
                            {child.label}
                            {child.note && <span className="text-xs font-normal text-ink">{child.note}</span>}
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
              <CtaLink
                href={SITE.booking.path}
                className={`${ctaCompact} px-3.5 transition-opacity min-[400px]:px-4 ${mobileOpen ? "invisible opacity-0" : ""}`}
              >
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
          className={`absolute top-0 right-0 h-full w-full overflow-y-auto bg-cream transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col px-6 pt-20 pb-10">
            <Link
              href="/"
              onClick={goHome}
              className={`flex min-h-14 items-center border-b border-ink/10 text-lg font-semibold ${
                pathname === "/" ? "text-forest" : "text-ink"
              }`}
            >
              Home
            </Link>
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
                          className={`flex min-h-12 flex-col justify-center py-1 pl-3 text-lg font-semibold ${
                            isActive(pathname, child.href) ? "text-forest" : "text-ink"
                          }`}
                        >
                          {child.label}
                          {child.note && <span className="text-sm font-normal text-ink">{child.note}</span>}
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
