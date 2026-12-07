import type { CSSProperties } from "react";
import meadow from "@/components/sections/meadow/meadow-images.json";

/**
 * The homepage hero's meadow: paper-cut hills, water, plants, flowers, a bird
 * and a sun, growing from the bottom edge of the hero.
 *
 * BAKED IMAGES, NOT LIVE SVG (2026-12-06). The drawing lives in
 * meadow/meadow-art.tsx; `npm run bake:meadow` renders it, paper texture and
 * all, into public/meadow/ and records where each image sits in
 * meadow-images.json. As inline SVG it nearly doubled the homepage HTML and
 * made every visitor's device recompute a per-pixel noise texture — the lag
 * Dallin saw even with the meadow standing still. Numbers in meadow-art.tsx.
 *
 * LAYERS, in paint order: back (ground, water, left plants), the bird's trail,
 * the bird, front (grass, flowers, right plant). Each rises once on load, a
 * beat apart, timed after the brand intro (`--intro-hold`); then nothing
 * moves (Dallin: "freeze everything in place").
 *
 * ART DIRECTION. The ground layers come in three crops, chosen by <picture>
 * with the same breakpoints the strip's own layout uses (globals.css,
 * "Meadow"): phones only ever see frame x 200–1100, laptops exactly the
 * frame, and screens past 1680px the ground and grass that run beyond it.
 * Each crop is placed by its own --{p,m,w}-{l,t,w,h} custom properties.
 *
 * SKY. The sun rides an arc set by the time-of-day sky (hero-sky-script.ts)
 * and sets behind the hills; a crescent moon takes over at night. They sit
 * BEHIND the land and outside its dusk dimming (.meadow-land's filter).
 *
 * Decorative only: aria-hidden, empty alt, no pointer events.
 */

type File = { w: number; h: number; base: string };
type Placement = { x: number; y: number; w: number; h: number; files: File[] };
type Crop = "phone" | "main" | "wide" | "all";

const { frame } = meadow;
const layers = meadow.layers as Record<string, Partial<Record<Crop, Placement>>>;

const pct = (v: number, of: number) => `${+((v / of) * 100).toFixed(4)}%`;
const srcset = (p: Placement, ext: "avif" | "webp") =>
  p.files.map((f) => `/meadow/${f.base}.${ext} ${f.w}w`).join(", ");

/**
 * Rendered width of an image of `w` frame units, as `sizes`. The strip is
 * 240% / 190% / 165% of the screen on phones, then min(100vw, 1680px).
 */
function sizes(w: number, crop: Crop) {
  const k = w / frame.width;
  const vw = (n: number) => `${+(k * n).toFixed(2)}vw`;
  const desk = `min(${vw(100)}, ${Math.round(k * 1680)}px)`;
  const phone = `(max-width: 479px) ${vw(240)}, (max-width: 639px) ${vw(190)}`;
  if (crop === "phone") return `${phone}, ${vw(165)}`;
  if (crop === "main") return desk;
  if (crop === "wide") return `${Math.round(k * 1680)}px`;
  return `${phone}, (max-width: 767px) ${vw(165)}, ${desk}`;
}

const MEDIA: Record<Crop, string | undefined> = {
  phone: "(max-width: 767px)",
  wide: "(min-width: 1681px)",
  main: undefined,
  all: undefined,
};

function place(prefix: string, p: Placement) {
  return {
    [`--${prefix}-l`]: pct(p.x, frame.width),
    [`--${prefix}-t`]: pct(p.y, frame.height),
    [`--${prefix}-w`]: pct(p.w, frame.width),
    [`--${prefix}-h`]: pct(p.h, frame.height),
  };
}

function Layer({
  name,
  rise,
  className = "",
  lazy = false,
}: {
  name: string;
  rise: number;
  className?: string;
  lazy?: boolean;
}) {
  const l = layers[name];
  const base = (l.main ?? l.all)!;
  const style = {
    ...place("m", base),
    ...(l.phone && place("p", l.phone)),
    ...(l.wide && place("w", l.wide)),
    "--mw-in": `${rise}s`,
  } as CSSProperties;
  const crops = (["phone", "wide", "main", "all"] as const).filter((c) => l[c]);
  const fallback = base.files[0];

  return (
    <picture>
      {crops.flatMap((c) =>
        (["avif", "webp"] as const).map((ext) => (
          <source
            key={`${c}-${ext}`}
            type={`image/${ext}`}
            media={MEDIA[c]}
            srcSet={srcset(l[c]!, ext)}
            sizes={sizes(l[c]!.w, c)}
          />
        ))
      )}
      <img
        src={`/meadow/${fallback.base}.webp`}
        width={fallback.w}
        height={fallback.h}
        alt=""
        decoding="async"
        loading={lazy ? "lazy" : undefined}
        className={`meadow-piece meadow-img ${className}`}
        style={style}
      />
    </picture>
  );
}

function SkyPiece({ name, className }: { name: "sun" | "moon"; className: string }) {
  const p = layers[name].all!;
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(p, "avif")} sizes={sizes(p.w, "all")} />
      <source type="image/webp" srcSet={srcset(p, "webp")} sizes={sizes(p.w, "all")} />
      <img
        src={`/meadow/${p.files[0].base}.webp`}
        width={p.files[0].w}
        height={p.files[0].h}
        alt=""
        decoding="async"
        className={`meadow-piece ${className}`}
        style={{ "--mw-in": "0.30s" } as CSSProperties}
      />
    </picture>
  );
}

export default function HeroMeadow() {
  return (
    <div className="meadow" aria-hidden="true">
      <div className="meadow-celestial">
        <SkyPiece name="sun" className="meadow-sun" />
        <SkyPiece name="moon" className="meadow-moon" />
      </div>
      <div className="meadow-land">
        <Layer name="back" rise={0} />
        {/* The trail is dropped on phones, where the strip is cropped; lazy, so it isn't fetched there. */}
        <Layer name="trail" rise={0.32} className="meadow-detail hidden sm:block" lazy />
        <Layer name="bird" rise={0.38} className="meadow-detail" />
        <Layer name="front" rise={0.12} />
      </div>
    </div>
  );
}
