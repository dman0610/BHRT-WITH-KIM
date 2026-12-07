#!/usr/bin/env node
/**
 * Bakes the homepage meadow into images.  `npm run bake:meadow`
 *
 * Source: components/sections/meadow/meadow-art.tsx (SVG, with a paper
 * texture filter). Output: public/meadow/*.{avif,webp} and
 * components/sections/meadow/meadow-images.json, which HeroMeadow.tsx reads.
 * Commit all three. Why the meadow is baked at all: see meadow-art.tsx.
 *
 * How: the art file is compiled with TypeScript, rendered to static HTML with
 * React, opened in headless Chrome and photographed one layer at a time on a
 * transparent background. Each layer is cut into the crops each screen size
 * can actually see:
 *
 *   phone  (< 768px)   the strip is 165–240% of the screen, centred, so only
 *                      frame x 200–1100 is ever visible
 *   main   (768–1680)  exactly the frame, x 0–1424
 *   wide   (> 1680)    the frame stops growing at 1680px and is centred, so
 *                      the ground and grass that run past it show on big screens
 *
 * KEEPING THE GRAIN. The paper texture's fine grain is 1–2 device pixels
 * across, and any resize blurs it away. And it is measured in CSS px, so its
 * size depends on the screen: a 3x phone draws it in 3-pixel specks, a 1x
 * laptop in single pixels. So every image is RENDERED by Chrome the way its
 * target screen would draw it — at that screen's pixel ratio and CSS scale —
 * never shrunk from a big master, and the sizes are picked so common screens
 * need almost no further scaling in the browser (VARIANTS below).
 *
 * Needs Google Chrome. Set CHROME_PATH if it is not in the usual place.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "components/sections/meadow/meadow-art.tsx");
const OUT_DIR = path.join(ROOT, "public/meadow");
const MANIFEST = path.join(ROOT, "components/sections/meadow/meadow-images.json");

/*
 * Bake-page geometry, in CSS px = frame units. Every clip edge is a multiple
 * of 20 and every density a multiple of 0.05, so each edge lands on a whole
 * device pixel and the stitched strips meet without a seam.
 */
const OX = 1000; // frame origin on the page; the art runs left to x −880
const OY = 120;
const LX0 = -900; // land shots span frame x −900 … 2400
const LW = 3300;
const TOP = -20; // … and y −20 … 457, where the hero clips the strip
const FRAME_H = 457;
const STRIP = 1100; // Chrome stalls on one shot much wider than this

/**
 * [device px per frame unit, pixel ratio of the screen it is for], per crop.
 * Device px per unit that screens need:
 *   phone  360@3x 1.82 · 390/393@3x 1.97 · 412@2.625 1.82 · 430@3x 2.17 ·
 *          480–767px at 2x 1.3–1.8
 *   main   1366@1 0.96 · 1440@1 1.01 · 1536@1.25 1.35 · 1024@2 1.44 ·
 *          1280–1440@2 1.8–2.02 · 1680@2 2.36
 *   wide   1680px strip: 1.18 at 1x, 2.36 at 2x
 * The browser takes the smallest image at least as sharp as it needs.
 */
const VARIANTS = {
  phone: [[1.35, 2], [1.6, 2], [1.85, 3], [2, 3], [2.2, 3]],
  main: [[1.05, 1], [1.35, 1.25], [1.6, 2], [2.05, 2], [2.4, 2]],
  wide: [[1.2, 1], [2.4, 2]],
  all: [[1.05, 1], [1.6, 2], [2, 3], [2.4, 2]],
};
const key = ([d, r]) => `${d}@${r}`;
/** Crop windows, frame x. "all" = the small pieces, one crop for every screen. */
const WINDOWS = { phone: [200, 1100], main: [0, 1424], wide: [LX0, LX0 + LW], all: [LX0, LX0 + LW] };
const LAYERS = {
  back: ["phone", "main", "wide"],
  trail: ["all"],
  bird: ["all"],
  front: ["phone", "main", "wide"],
};

const AVIF = { quality: 72, effort: 6 };
const WEBP = { quality: 88, alphaQuality: 90, effort: 6 };

const T0 = Date.now();
const log = (m) => console.log(`[${((Date.now() - T0) / 1000).toFixed(0).padStart(3)}s] ${m}`);

function findChrome() {
  const c = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  const hit = c.find((p) => existsSync(p));
  if (!hit) throw new Error("Chrome not found. Set CHROME_PATH.");
  return hit;
}

async function launch(chromePath) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const port = 9700 + Math.floor(Math.random() * 200);
  const profile = path.join(tmpdir(), `bake-meadow-${Date.now()}`);
  const proc = spawn(chromePath, ["--headless=new", `--remote-debugging-port=${port}`, "--no-first-run", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
  let target;
  for (let i = 0; i < 80 && !target; i++) {
    await sleep(250);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {}
  }
  if (!target) throw new Error("Chrome did not start");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const close = () => { ws.close(); proc.kill(); setTimeout(() => rmSync(profile, { recursive: true, force: true }), 1000); };
  return { send, sleep, close };
}

/** Bounding box of pixels with alpha > 2 inside columns [x0, x1). */
function alphaBox(raw, { width, height }, x0, x1) {
  let bx0 = Infinity, by0 = Infinity, bx1 = -1, by1 = -1;
  for (let y = 0; y < height; y++) {
    for (let x = Math.max(0, x0); x < Math.min(width, x1); x++) {
      if (raw[(y * width + x) * 4 + 3] > 2) {
        if (x < bx0) bx0 = x; if (x > bx1) bx1 = x;
        if (y < by0) by0 = y; if (y > by1) by1 = y;
      }
    }
  }
  return bx1 < 0 ? null : { x0: bx0, y0: by0, x1: bx1 + 1, y1: by1 + 1 };
}

async function main() {
  // 1. Compile the art and render the bake sheet.
  const cache = path.join(ROOT, "node_modules/.cache/bake-meadow");
  mkdirSync(cache, { recursive: true });
  const js = ts.transpileModule(readFileSync(SRC, "utf8"), {
    compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const compiled = path.join(cache, "meadow-art.mjs");
  writeFileSync(compiled, js);
  const art = await import(`${pathToFileURL(compiled).href}?t=${Date.now()}`);
  /** The sheet drawn at `unit` CSS px per frame unit (see MeadowSheet). */
  const sheetFor = (unit) => {
    const file = path.join(cache, `sheet-${unit.toFixed(5)}.html`);
    writeFileSync(
      file,
      `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent}#o{position:absolute;left:${OX * unit}px;top:${OY * unit}px}</style></head>` +
        `<body><div id="o">${renderToStaticMarkup(createElement(art.MeadowSheet, { unit }))}</div></body></html>`
    );
    return pathToFileURL(file).href;
  };

  // 2. Chrome, and a camera: one layer, one density, one clip (CSS px).
  const { send, sleep, close } = await launch(findChrome());
  await send("Page.enable");
  await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  /**
   * Photograph one layer at [d, ratio]. `clip` is in frame units relative to
   * the page origin; the page is drawn at d / ratio CSS px per unit.
   */
  let current = {};
  async function shoot(layer, [d, ratio], clipUnits) {
    const unit = d / ratio;
    if (current.d !== d || current.ratio !== ratio) {
      await send("Emulation.setDeviceMetricsOverride", { width: Math.ceil((OX + 2500) * unit), height: Math.ceil((OY + 760) * unit), deviceScaleFactor: ratio, mobile: false });
      await send("Page.navigate", { url: sheetFor(unit) });
      await sleep(1200);
      current = { d, ratio };
    }
    const clip = { x: clipUnits.x * unit, y: clipUnits.y * unit, width: clipUnits.width * unit, height: clipUnits.height * unit };
    if (current.layer !== layer) {
      await send("Runtime.evaluate", {
        expression: `document.querySelectorAll('[data-layer]').forEach(e=>e.style.visibility=e.dataset.layer===${JSON.stringify(layer)}?'visible':'hidden');1`,
      });
      await sleep(300);
    }
    current.layer = layer;
    const tiles = [];
    for (let du = 0; du < clipUnits.width; du += STRIP) {
      const wu = Math.min(STRIP, clipUnits.width - du);
      const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: clip.x + du * unit, y: clip.y, width: wu * unit, height: clip.height, scale: 1 } });
      tiles.push({ input: Buffer.from(r.result.data, "base64"), left: Math.round(du * d), top: 0 });
    }
    if (tiles.length === 1) return tiles[0].input;
    const height = (await sharp(tiles[0].input).metadata()).height;
    const width = Math.round(clipUnits.width * d);
    return sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(tiles).png().toBuffer();
  }
  const landClip = { x: OX + LX0, y: OY + TOP, width: LW, height: FRAME_H - TOP };

  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });
  const manifest = { frame: art.FRAME, layers: {} };

  async function save(name, png, box, d, files) {
    // `box` in frame units relative to the shot's origin; to device px at d.
    const left = Math.round(box.x * d), top = Math.round(box.y * d);
    const meta = await sharp(png).metadata();
    const width = Math.min(Math.round(box.w * d), meta.width - left);
    const height = Math.min(Math.round(box.h * d), meta.height - top);
    const img = sharp(png).extract({ left, top, width, height });
    const base = `${name}-${width}`;
    await img.clone().avif(AVIF).toFile(path.join(OUT_DIR, `${base}.avif`));
    await img.clone().webp(WEBP).toFile(path.join(OUT_DIR, `${base}.webp`));
    files.push({ w: width, h: height, base });
  }

  // 3. The land layers.
  const REF = 2.4;
  for (const [layer, crops] of Object.entries(LAYERS)) {
    log(`${layer}: finding its edges`);
    const ref = await shoot(layer, [REF, REF], landClip);
    const { data, info } = await sharp(ref).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    // Each crop's box in whole frame units (relative to the shot origin).
    const boxes = {};
    for (const crop of crops) {
      const [wx0, wx1] = WINDOWS[crop];
      const b = alphaBox(data, info, Math.round((wx0 - LX0) * REF), Math.round((wx1 - LX0) * REF));
      if (!b) throw new Error(`${layer}/${crop}: empty`);
      const x0 = Math.max(wx0 - LX0, Math.floor(b.x0 / REF)), x1 = Math.min(wx1 - LX0, Math.ceil(b.x1 / REF));
      const y0 = Math.floor(b.y0 / REF), y1 = FRAME_H - TOP;
      boxes[crop] = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    manifest.layers[layer] = {};
    for (const crop of crops) {
      const b = boxes[crop];
      manifest.layers[layer][crop] = { x: b.x + LX0, y: b.y + TOP, w: b.w, h: b.h, files: [] };
    }
    const variants = [...new Map(crops.flatMap((c) => VARIANTS[c]).map((v) => [key(v), v])).values()];
    for (const v of variants) {
      log(`${layer}: rendering at ${v[0]} px/unit for ${v[1]}x screens`);
      const png = await shoot(layer, v, landClip);
      for (const crop of crops) {
        if (VARIANTS[crop].some((c) => key(c) === key(v))) await save(`${layer}-${crop}`, png, boxes[crop], v[0], manifest.layers[layer][crop].files);
      }
    }
    for (const crop of crops) manifest.layers[layer][crop].files.sort((a, b) => a.w - b.w);
  }

  // 4. Sun and moon: drawn below the land on the sheet, 104 units square.
  const S = art.SKY_PIECES.size;
  for (const layer of ["sun", "moon"]) {
    const { x, y } = art.SKY_PIECES[layer];
    const entry = { x: 0, y: 0, w: S, h: S, files: [] };
    for (const v of VARIANTS.all) {
      log(`${layer}: rendering at ${v[0]} px/unit for ${v[1]}x screens`);
      const png = await shoot(layer, v, { x: OX + x, y: OY + y, width: S, height: S });
      await save(layer, png, { x: 0, y: 0, w: S, h: S }, v[0], entry.files);
    }
    manifest.layers[layer] = { all: entry };
  }
  close();

  writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
  const total = { avif: 0, webp: 0 };
  for (const f of readdirSync(OUT_DIR)) total[f.split(".").pop()] += readFileSync(path.join(OUT_DIR, f)).length;
  log(`baked ${readdirSync(OUT_DIR).length} files into public/meadow (avif ${Math.round(total.avif / 1024)}KB, webp ${Math.round(total.webp / 1024)}KB in all)`);
  log(`wrote ${path.relative(ROOT, MANIFEST)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
