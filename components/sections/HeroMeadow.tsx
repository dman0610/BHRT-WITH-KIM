import type { ComponentType, CSSProperties, SVGProps } from "react";
import MeadowMotionGate from "@/components/sections/MeadowMotionGate";

/**
 * The homepage hero's meadow (2026-12-06): paper-cut hills, water, plants,
 * flowers, a bird and a sun, growing from the bottom edge of the hero.
 *
 * SOURCE. The artwork is the "Brusha" illustrated studio hero from 21st.dev,
 * which Dallin supplied (hero-prompts/, git-ignored). Its SVG geometry is kept
 * as drawn; three things changed:
 *   - Removed: the seated girl (raster, off-audience), the eye card and the
 *     spiky sun with a face.
 *   - Recoloured to the practice palette: greens → forest/vine, bright blues →
 *     a dusty lake blue, corals → blush, yellows → a paler butter that never
 *     reads as the gold booking buttons.
 *   - Motion moved from the `motion` library to CSS (globals.css, "Meadow"),
 *     so this is a server component: no new dependency, no hydration, and the
 *     art is in the HTML on first paint. The per-leaf sway became per-piece
 *     sway (see MOTION).
 *
 * SKY. The sun is not a fixed piece: it rides an arc set by the hero's
 * time-of-day sky (hero-sky-script.ts) and sets behind the hills; a crescent
 * moon takes over at night. Sun and moon sit in their own layer BEHIND the
 * land; the land dims through dusk as one group (a single GPU filter on
 * .meadow-land), so the sun and moon stay bright.
 *
 * MOTION — PERFORMANCE RULES (measured 2026-12-06, see globals.css "Meadow").
 * Nothing moves inside an SVG at rest. Moving SVG shapes can't be handed to
 * the compositor: the first version swayed ~50 leaves, grass clumps and
 * ripples inside the SVGs, and every frame re-styled, repainted and
 * re-textured them (46% of the main thread on desktop). Now:
 *   - whole pieces sway/float/bob as their own HTML layer (`.meadow-move`,
 *     transform only), so the textured drawing is rasterised once and the
 *     GPU moves it: ~free.
 *   - grass and the water ripples are still.
 *   - the bird keeps its wing beat (the only in-SVG idle motion) and is drawn
 *     without the paper filter, so that repaint is one small drawing.
 *   - one staggered rise on load (translate + opacity), after the brand intro
 *     (`--intro-hold`). Reduced motion: nothing moves. MeadowMotionGate pauses
 *     the idle loops while the hero is off screen.
 *
 * Decorative only: aria-hidden, no text, pointer events only on the painted
 * shapes (desktop hover: a leaf sways, a flower grows, the bird bobs).
 */

/* ─────────────────────── Artwork (from Brusha, recoloured) ─────────────────────── */

const { LumoraGroundShapes, BLUE_HILLS } = (() => {



// Blue hill outlines, shared with LumoraBlueWaves, which draws the drifting ripples clipped to them unfiltered
const BLUE_HILLS = [
  {
    id: 'lumora-waves-left-edge',
    clip: 'M-720 457 L -720 300 C -560 286, -380 298, -240 290 C -180 270, -80 258, -10 276 C 50 292, 100 318, 120 360 L 130 457 Z',
    x0: -720,
    x1: 130,
    y0: 258,
    y1: 457
  },
  {
    id: 'lumora-waves-left',
    clip: 'M92 457 C 96 360, 128 282, 196 258 C 236 244, 268 262, 300 250 C 352 230, 392 214, 446 228 C 508 244, 548 290, 556 352 C 562 400, 560 430, 560 457 Z',
    x0: 92,
    x1: 560,
    y0: 214,
    y1: 457
  },
  {
    id: 'lumora-waves-right',
    clip: 'M700 457 C 706 360, 760 300, 840 284 C 900 272, 950 262, 1010 250 C 1060 240, 1100 238, 1140 238 C 1200 236, 1300 220, 1350 226 C 1400 232, 1424 250, 1440 262 L 2140 262 L 2140 457 Z',
    x0: 700,
    x1: 2140,
    y0: 220,
    y1: 457
  },
  {
    id: 'lumora-waves-right-edge',
    clip: 'M1288 457 C 1292 380, 1330 330, 1384 322 C 1404 320, 1418 324, 1424 328 L 2140 330 V457 Z',
    x0: 1288,
    x1: 2140,
    y0: 320,
    y1: 457
  }
]

const CORNER_LEAVES = [
  // reaching out past the left edge of the frame
  { x: -150, y: 470, angle: -18, len: 170, half: 46, fill: '#4e7b58', vein: '#a3bfa3' },
  { x: -70, y: 470, angle: 8, len: 196, half: 50, fill: '#2d5a3d', vein: '#7a9e7e' },
  { x: -10, y: 470, angle: 34, len: 150, half: 44, fill: '#4e7b58', vein: '#a3bfa3' },
  { x: -210, y: 470, angle: -46, len: 130, half: 42, fill: '#2d5a3d', vein: '#7a9e7e' },
  { x: 176, y: 470, angle: -34, len: 132, half: 50, fill: '#2d5a3d', vein: '#678f6c' },
  { x: 250, y: 470, angle: 18, len: 124, half: 48, fill: '#33603f', vein: '#7a9e7e' },
  { x: 120, y: 470, angle: -70, len: 96, half: 40, fill: '#33603f', vein: '#7a9e7e' },
  { x: 1352, y: 470, angle: -28, len: 120, half: 48, fill: '#2d5a3d', vein: '#678f6c' },
  { x: 1420, y: 470, angle: 22, len: 116, half: 46, fill: '#33603f', vein: '#7a9e7e' }
]

// Broad leaf with a rounded tip
const roundLeaf = (len: number, half: number) =>
  `M0 0 C ${half * 1.25} ${-len * 0.2} ${half * 1.1} ${-len * 0.95} 0 ${-len} C ${-half * 1.1} ${-len * 0.95} ${-half * 1.25} ${-len * 0.2} 0 0 Z`

type LumoraGroundShapesProps = SVGProps< SVGSVGElement > & {
  /**
   * 'back': the blue hills only; 'front': mound, bushes and leaves. The ripple
   * layer goes between them. Omitted: everything
   */
  layer?: 'back' | 'front'
}

/**
 * The ground the whole composition grows from, in the full 1424×457 frame: blue and green paper hills, the sandy
 * centre rock and broad rounded leaves in both bottom corners. Its edges run out to x −720…2140, so very wide,
 * short screens never see where they end
 */
const LumoraGroundShapes = ({ layer, ...props }: LumoraGroundShapesProps) => {
  return (
    <svg viewBox='0 0 1424 457' aria-hidden {...props}>
      {layer !== 'front' && (
        <>
          <g>
            <path
              d='M-720 457 L -720 300 C -560 286, -380 298, -240 290 C -180 270, -80 258, -10 276 C 50 292, 100 318, 120 360 L 130 457 Z'
              fill='#9cc3ce'
            />
            <path d='M-200 300 C -150 282, -80 278, -30 290 C -70 306, -140 312, -200 300 Z' fill='#c9dee2' />
            <path
              d='M-560 296 C -500 284, -420 284, -370 292 C -420 304, -500 306, -560 296 Z'
              fill='#c9dee2'
              opacity='0.8'
            />
            <path
              d='M-720 457 L -720 392 C -560 380, -400 374, -260 384 C -200 362, -160 352, -110 352 C -40 350, 30 380, 70 457 Z'
              fill='#33603f'
            />
            <path d='M-190 392 C -150 372, -96 370, -60 386 C -100 402, -150 404, -190 392 Z' fill='#678f6c' />
          </g>

          <g>
            <path
              d='M92 457 C 96 360, 128 282, 196 258 C 236 244, 268 262, 300 250 C 352 230, 392 214, 446 228 C 508 244, 548 290, 556 352 C 562 400, 560 430, 560 457 Z'
              fill='#9cc3ce'
            />
            <path
              d='M300 252 C 352 232, 400 220, 450 232 C 470 250, 446 280, 404 286 C 360 292, 316 280, 300 252 Z'
              fill='#c9dee2'
            />
            <path
              d='M120 360 C 140 320, 190 300, 230 316 C 250 340, 220 372, 180 380 C 150 386, 124 380, 120 360 Z'
              fill='#c9dee2'
              opacity='0.8'
            />
            <path
              d='M470 300 C 500 296, 534 318, 546 352 C 520 362, 486 350, 470 300 Z'
              fill='#86b2c0'
              opacity='0.45'
            />
            <path

              d='M-40 352 C -30 300, 10 270, 50 282 C 80 292, 84 330, 60 350 C 30 368, -10 366, -40 352 Z'
              fill='#9cc3ce'
            />
          </g>

          {/**
           * Right meadow hill: the same light blue as the left hill, running from just right of the centre
           * rock, behind the right-hand plants and flowers, out past the frame edge
           */}
          <g>
            <path
              d='M700 457 C 706 360, 760 300, 840 284 C 900 272, 950 262, 1010 250 C 1060 240, 1100 238, 1140 238 C 1200 236, 1300 220, 1350 226 C 1400 232, 1424 250, 1440 262 L 2140 262 L 2140 457 Z'
              fill='#9cc3ce'
            />
            <path d='M1090 250 C 1140 232, 1210 236, 1250 250 C 1210 266, 1140 268, 1090 250 Z' fill='#c9dee2' />
            <path
              d='M1290 238 C 1330 226, 1380 230, 1410 244 C 1374 254, 1326 252, 1290 238 Z'
              fill='#c9dee2'
              opacity='0.8'
            />
            <path d='M880 300 C 910 282, 950 276, 980 284 C 950 300, 914 308, 880 300 Z' fill='#c9dee2' opacity='0.8' />
            <path
              d='M760 360 C 780 330, 810 318, 834 326 C 814 348, 786 362, 760 360 Z'
              fill='#86b2c0'
              opacity='0.45'
            />
          </g>

          <g>
            <path
              d='M1288 457 C 1292 380, 1330 330, 1384 322 C 1404 320, 1418 324, 1424 328 L 2140 330 V457 Z'
              fill='#9cc3ce'
            />
            <path
              d='M1336 360 C 1360 340, 1396 338, 1424 348 V392 C 1394 396, 1356 384, 1336 360 Z'
              fill='#9cc3ce'
              opacity='0.7'
            />
            <path

              d='M1330 300 C 1334 252, 1372 222, 1424 218 L 2140 216 V 336 L 1330 336 Z'
              fill='#c9dee2'
            />
          </g>
        </>
      )}

      {layer !== 'back' && (
        <>
          {/*
            Brusha's sandy centre rock (the girl's seat), recoloured as a sage
            meadow mound: with the girl removed, a bare boulder read as an
            empty stage. Same shape, so the grass and flowers still sit on it.
          */}
          <g>
            <path
              d='M420 457 C 424 378, 470 302, 560 280 C 620 266, 720 264, 792 280 C 872 300, 914 372, 922 457 Z'
              fill='#93b294'
            />
            <path d='M486 326 C 540 296, 630 282, 724 286 C 650 304, 566 318, 486 326 Z' fill='#b5cbb3' />
            <path
              d='M860 360 C 884 390, 900 420, 906 452'
              fill='none'
              stroke='#7a9e7e'
              strokeWidth='4'
              strokeLinecap='round'
              opacity='0.6'
            />
            <g fill='#7a9e7e' opacity='0.7'>
              <circle cx='560' cy='420' r='2.2' />
              <circle cx='610' cy='398' r='1.8' />
              <circle cx='680' cy='432' r='2.4' />
              <circle cx='742' cy='404' r='1.6' />
              <circle cx='800' cy='436' r='2' />
              <circle cx='640' cy='446' r='1.6' />
              <circle cx='716' cy='330' r='1.8' />
              <circle cx='600' cy='350' r='2' />
              <circle cx='800' cy='340' r='1.6' />
              <circle cx='536' cy='440' r='1.4' />
            </g>
          </g>

          <g>
            <path
              d='M128 457 C 132 412, 176 372, 232 368 C 270 366, 296 384, 320 380 C 360 372, 420 368, 460 396 C 484 414, 490 440, 488 457 Z'
              fill='#33603f'
            />
            <path d='M180 400 C 216 382, 268 384, 296 404 C 260 418, 210 418, 180 400 Z' fill='#678f6c' />
            <path
              d='M1290 457 C 1296 420, 1330 392, 1376 388 C 1400 386, 1416 390, 1424 394 L 2140 396 V457 Z'
              fill='#33603f'
            />
            <path d='M1318 420 C 1346 404, 1388 402, 1414 414 C 1390 428, 1346 432, 1318 420 Z' fill='#678f6c' />
            <path

              d='M1150 457 C 1168 418, 1218 400, 1268 406 C 1300 412, 1312 438, 1314 457 Z'
              fill='#2d5a3d'
            />
          </g>

          <g>
            {CORNER_LEAVES.map((leaf, i) => (
              <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
                {/* idle: sways on its own tempo; hover: this leaf alone sways harder. Both pivot at its base. */}
                <g>
                  <g className='mw-leaf'>
                    <path d={roundLeaf(leaf.len, leaf.half)} fill={leaf.fill} />
                    <g fill='none' stroke={leaf.vein} strokeWidth='2' strokeLinecap='round'>
                      <path d={`M0 -4 L0 ${-leaf.len * 0.9}`} />
                      <path
                        d={`M0 ${-leaf.len * 0.35} L ${leaf.half * 0.6} ${-leaf.len * 0.55} M0 ${-leaf.len * 0.35} L ${-leaf.half * 0.6} ${-leaf.len * 0.55}`}
                      />
                      <path
                        d={`M0 ${-leaf.len * 0.6} L ${leaf.half * 0.5} ${-leaf.len * 0.78} M0 ${-leaf.len * 0.6} L ${-leaf.half * 0.5} ${-leaf.len * 0.78}`}
                      />
                    </g>
                  </g>
                </g>
              </g>
            ))}
          </g>
        </>
      )}
    </svg>
  )
}


  return { LumoraGroundShapes, BLUE_HILLS }
})()

const { LumoraBlueWaves } = (() => {



// One period of a wave, in frame units; travelling exactly one period loops seamlessly
const PERIOD = 80

// A long wavy line: one quadratic hump, then smooth repeats every half period
const wavePath = (x: number, y: number, cycles: number) =>
  `M${x} ${y} q ${PERIOD / 4} -5 ${PERIOD / 2} 0 ` +
  Array.from({ length: cycles * 2 - 1 }, () => `t ${PERIOD / 2} 0`).join(' ')

/**
 * Water-like ripples clipped to the blue hills, drifting sideways forever (alternate rows in opposite directions).
 * Its own layer outside the paper-texture filter, so the moving lines never force a re-filter; reduced motion
 * (MotionConfig) leaves them still. Same frame as the ground
 */
const LumoraBlueWaves = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 1424 457' aria-hidden {...props}>
      {BLUE_HILLS.map(({ id, clip, x0, x1, y0, y1 }) => {
        const rows = Array.from({ length: Math.floor((y1 - y0) / 30) }, (_, i) => y0 + 18 + i * 30)
        const start = x0 - PERIOD * 2
        const cycles = Math.ceil((x1 - start) / PERIOD) + 2

        return (
          <g key={id}>
            <clipPath id={id}>
              <path d={clip} />
            </clipPath>
            <g
              clipPath={`url(#${id})`}
              fill='none'
              stroke='#eaf3f3'
              strokeWidth='2.4'
              strokeLinecap='round'
              opacity='0.6'
            >
              {rows.map((y, i) => (
                <path
                  key={y}
                  d={wavePath(start + (i % 2) * (PERIOD / 2), y, cycles)}
                />
              ))}
            </g>
          </g>
        )
      })}
    </svg>
  )
}


  return { LumoraBlueWaves }
})()

const { LumoraBirdTrail } = (() => {

// Looping ink line trailing behind the bird, drawn as a single path
const LumoraBirdTrail = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 206 96' fill='none' aria-hidden {...props}>
      <path
        d='M2 46 C 30 30, 60 14, 92 8 C 118 4, 128 14, 108 22 C 84 32, 82 46, 110 40 C 140 34, 132 54, 112 58 C 96 62, 108 72, 136 68 C 168 64, 196 66, 200 80 C 202 90, 190 93, 186 85'
        stroke='#2b3a30'
        strokeWidth='2.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}


  return { LumoraBirdTrail }
})()

const { LumoraBlueBird } = (() => {



/**
 * Paper-cut bluebird flying left, with separate groups for wing, tail, body, head and beak. It holds its
 * position: the body hovers, the wing flaps from the shoulder and the tail flutters, and hovering adds one bob
 */
const LumoraBlueBird = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 190 168' aria-hidden {...props}>
      {/* idle: hovering flight, bobbing gently in place */}
      <g>
        {/* hover: the bird bobs up and down once */}
        <g className='mw-bird-bob'>
          <g className='mw-tail'>
            <path
              d='M100 112 C 130 110, 160 104, 186 108 C 172 116, 162 120, 154 124 C 168 132, 174 140, 176 148 C 158 146, 146 142, 138 140 C 142 150, 140 160, 136 168 C 120 152, 108 134, 100 112 Z'
              fill='#6893a8'
            />
            <path
              d='M120 120 L 170 112 M122 128 L 160 140 M118 132 L 134 158'
              stroke='#5a8399'
              strokeWidth='1.5'
              opacity='0.7'
            />
          </g>

          <g>
            <ellipse cx='94' cy='98' rx='52' ry='30' transform='rotate(-12 94 98)' fill='#7fa9bc' />
            <path d='M50 104 C 70 122, 104 128, 130 116 C 108 136, 70 132, 50 104 Z' fill='#b3cfd9' />
          </g>

          {/* wing beats up and down from the shoulder */}
          <g className='mw-wing'>
            <path
              d='M70 80 C 80 50, 110 20, 160 4 C 150 20, 150 30, 142 38 C 160 34, 172 36, 178 40 C 162 52, 152 58, 142 64 C 152 66, 158 72, 160 76 C 130 88, 100 92, 70 80 Z'
              fill='#8db5c6'
            />
            <path
              d='M84 74 L 150 14 M96 80 L 166 42 M108 84 L 152 72'
              stroke='#6893a8'
              strokeWidth='1.5'
              opacity='0.7'
            />
          </g>

          <g>
            <circle cx='48' cy='80' r='25' fill='#7fa9bc' />
            <path d='M26 75 L 1 85 L 26 91 Z' fill='#d98a6f' />
            <circle cx='42' cy='74' r='3.2' fill='#2b3a30' />
          </g>
        </g>
      </g>
    </svg>
  )
}


  return { LumoraBlueBird }
})()

const { LumoraCenterLeaves } = (() => {



// A clump of leaves just right of the centre rock
type LeafType = { x: number; y: number; angle: number; len: number; half: number; tone: 'dark' | 'mid' }

const TONES = {
  dark: { fill: '#2d5a3d', light: '#3a6646', vein: '#7a9e7e' },
  mid: { fill: '#4e7b58', light: '#678f6c', vein: '#a3bfa3' }
}

const LEAVES: LeafType[] = [
  { x: 40, y: 207, angle: -6, len: 168, half: 30, tone: 'mid' },
  { x: 58, y: 207, angle: 14, len: 120, half: 24, tone: 'dark' },
  { x: 118, y: 207, angle: 22, len: 104, half: 24, tone: 'dark' },
  { x: 128, y: 207, angle: -18, len: 84, half: 20, tone: 'mid' }
]

const leafPath = (len: number, half: number) =>
  `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} C ${-half * 0.8} ${-len * 0.7} ${-half} ${-len * 0.22} 0 0 Z`

const halfPath = (len: number, half: number) => `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} Z`

const LumoraCenterLeaves = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 160 207' aria-hidden {...props}>
      {/* idle: the whole clump sways softly from its base; each leaf leans on top */}
      <g>
        {LEAVES.map((leaf, i) => {
          const tone = TONES[leaf.tone]

          return (
            <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
              {/* idle: sways on its own tempo; hover: this leaf alone sways harder. Both pivot at its base. */}
              <g>
                <g className='mw-leaf'>
                  <path d={leafPath(leaf.len, leaf.half)} fill={tone.fill} />
                  <path d={halfPath(leaf.len, leaf.half)} fill={tone.light} />
                  <path d={`M0 0 L0 ${-leaf.len * 0.9}`} stroke={tone.vein} strokeWidth='1.5' strokeLinecap='round' />
                </g>
              </g>
            </g>
          )
        })}
      </g>
    </svg>
  )
}


  return { LumoraCenterLeaves }
})()

const { LumoraGrass } = (() => {



/**
 * A band of grass from the front of the centre rock to the right edge, in frame units (viewBox x 430…2140,
 * y 310…457): low over the rock so the stone shows above it, a little taller beyond. Blades are grouped into
 * clumps that sway gently, each on its own tempo
 */
const GREENS = ['#2d5a3d', '#4e7b58', '#33603f', '#678f6c']
const GROUND = 457

// Blade height along x: low across the stone, a little taller beyond
const heightAt = (x: number, i: number) => {
  const wobble = [0, 14, -8, 20, -4, 10, -12][i % 7]

  // Low in front of the stone, so it shows above
  if (x < 930) return 44 + wobble * 0.6

  return 62 + wobble
}

const blade = (x: number, h: number, lean: number, w: number) =>
  `M${x - w} ${GROUND} C ${x - w * 0.4} ${GROUND - h * 0.5}, ${x + lean * 0.6} ${GROUND - h * 0.85}, ${x + lean} ${GROUND - h} C ${x + lean * 0.4} ${GROUND - h * 0.6}, ${x + w * 0.6} ${GROUND - h * 0.3}, ${x + w} ${GROUND} Z`

// Blades per swaying clump
const CLUMP = 6

const BLADES = Array.from({ length: 122 }, (_, i) => {
  const x = 440 + i * 14 + ((i * 7) % 5)
  const lean = [-10, 8, -4, 12, -7, 5, -12, 9][i % 8]

  return { x, h: heightAt(x, i), lean, w: (x < 820 ? 7 : 5) + (i % 3), fill: GREENS[i % GREENS.length] }
})

const CLUMPS = Array.from({ length: Math.ceil(BLADES.length / CLUMP) }, (_, c) =>
  BLADES.slice(c * CLUMP, c * CLUMP + CLUMP)
)

const LumoraGrass = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='430 310 1710 147' aria-hidden {...props}>
      {/* solid grass band behind the blades, low across the stone's foot */}
      <path

        d='M432 457 C 436 432, 460 422, 500 420 C 640 416, 800 416, 920 414 C 1000 414, 1300 410, 2140 412 L 2140 457 Z'
        fill='#33603f'
      />
      {CLUMPS.map((clump, c) => (
        <g key={c}>
          {clump.map(b => (
            <path key={b.x} d={blade(b.x, b.h, b.lean, b.w)} fill={b.fill} />
          ))}
        </g>
      ))}
    </svg>
  )
}


  return { LumoraGrass }
})()

const { LumoraLeftPlants } = (() => {



// Cluster of tall cut-paper leaves behind the white and pink flowers
type LeafType = { x: number; y: number; angle: number; len: number; half: number; tone: 'dark' | 'mid' }

const TONES = {
  dark: { fill: '#2d5a3d', light: '#3a6646', vein: '#7a9e7e' },
  mid: { fill: '#4e7b58', light: '#678f6c', vein: '#a3bfa3' }
}

const LEAVES: LeafType[] = [
  // far left, leaning out
  { x: 46, y: 304, angle: -40, len: 128, half: 22, tone: 'dark' },
  { x: 66, y: 304, angle: -16, len: 176, half: 26, tone: 'mid' },

  { x: 92, y: 304, angle: -28, len: 150, half: 24, tone: 'dark' },

  // tall centre leaf, with a broad lighter one beside it
  { x: 116, y: 304, angle: -3, len: 262, half: 34, tone: 'dark' },
  { x: 142, y: 304, angle: 12, len: 206, half: 32, tone: 'mid' },
  { x: 200, y: 304, angle: 26, len: 150, half: 24, tone: 'dark' },

  // pair reaching up and right
  { x: 176, y: 112, angle: 36, len: 112, half: 20, tone: 'dark' },
  { x: 182, y: 140, angle: 64, len: 104, half: 19, tone: 'mid' },

  // low leaves at the pink flower's foot
  { x: 232, y: 304, angle: -14, len: 96, half: 20, tone: 'mid' },
  { x: 262, y: 304, angle: 34, len: 98, half: 20, tone: 'dark' }
]

const leafPath = (len: number, half: number) =>
  `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} C ${-half * 0.8} ${-len * 0.7} ${-half} ${-len * 0.22} 0 0 Z`

const halfPath = (len: number, half: number) => `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} Z`

const LumoraLeftPlants = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 300 304' aria-hidden {...props}>
      {/* idle: the whole cluster sways softly from its base; each leaf leans on top */}
      <g>
        <g fill='none' stroke='#2d5a3d' strokeWidth='4' strokeLinecap='round'>
          <path d='M168 304 C 168 240, 172 180, 178 120' />
        </g>

        <g>
          {LEAVES.map((leaf, i) => {
            const tone = TONES[leaf.tone]

            return (
              <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
                {/* idle: sways on its own tempo; hover: this leaf alone sways harder. Both pivot at its base. */}
                <g>
                  <g className='mw-leaf'>
                    <path d={leafPath(leaf.len, leaf.half)} fill={tone.fill} />
                    <path d={halfPath(leaf.len, leaf.half)} fill={tone.light} />
                    <path d={`M0 0 L0 ${-leaf.len * 0.9}`} stroke={tone.vein} strokeWidth='1.5' strokeLinecap='round' />
                  </g>
                </g>
              </g>
            )
          })}
        </g>
      </g>
    </svg>
  )
}


  return { LumoraLeftPlants }
})()

const { LumoraMeadowFlowers } = (() => {



type FlowerType = {
  id: string

  // Bloom centre
  x: number
  y: number
  petals: number
  len: number
  half: number
  fill: string
  stroke?: string
  core: number
  leaf?: 'left' | 'right'

  // Degrees each way
  sway: number

  // Tempo, direction and start
  seed: number
}

const FLOWERS: FlowerType[] = [
  // far left, beside the sun (wide screens)
  {
    id: 'meadow-flower-left-high',
    x: -97,
    y: 376,
    petals: 5,
    len: 14,
    half: 7,
    fill: '#ffffff',
    stroke: '#e6e3da',
    core: 4,
    leaf: 'right',
    sway: 4,
    seed: 10
  },
  {
    id: 'meadow-flower-left-low',
    x: -28,
    y: 431,
    petals: 6,
    len: 11,
    half: 5.5,
    fill: '#f2ce6a',
    core: 3.5,
    leaf: 'left',
    sway: 4.5,
    seed: 11
  },

  // in the grass over the front of the centre rock
  {
    id: 'meadow-flower-rock-coral',
    x: 548,
    y: 418,
    petals: 6,
    len: 12,
    half: 6,
    fill: '#e8ae98',
    core: 3.8,
    leaf: 'right',
    sway: 4.5,
    seed: 16
  },
  {
    id: 'meadow-flower-rock-white',
    x: 618,
    y: 424,
    petals: 5,
    len: 13,
    half: 6.5,
    fill: '#ffffff',
    stroke: '#e6e3da',
    core: 4,
    leaf: 'left',
    sway: 4,
    seed: 17
  },

  // between the centre leaves
  {
    id: 'meadow-flower-centre',
    x: 822,
    y: 408,
    petals: 6,
    len: 17,
    half: 8,
    fill: '#e8ae98',
    core: 5,
    leaf: 'left',
    sway: 4,
    seed: 12
  },

  // in the right-hand meadow
  {
    id: 'meadow-flower-purple-foot',
    x: 1224,
    y: 417,
    petals: 5,
    len: 18,
    half: 8.5,
    fill: '#ffffff',
    stroke: '#e6e3da',
    core: 5.5,
    leaf: 'right',
    sway: 4,
    seed: 13
  },

  // on the right hill, a tall-stemmed bloom (wide screens)
  {
    id: 'meadow-flower-right-tall',
    x: 1456,
    y: 282,
    petals: 5,
    len: 22,
    half: 10,
    fill: '#b7a9d6',
    core: 6,
    leaf: 'left',
    sway: 3,
    seed: 14
  },

  // far right foot (wide screens)
  {
    id: 'meadow-flower-right-low',
    x: 1489,
    y: 411,
    petals: 6,
    len: 14,
    half: 6.5,
    fill: '#e8ae98',
    core: 4,
    leaf: 'right',
    sway: 4.5,
    seed: 15
  }
]

// Stems run down to the frame's bottom edge
const GROUND = 457

const petal = (len: number, half: number) =>
  `M0 0 C ${half} ${-len * 0.3} ${half} ${-len * 0.85} 0 ${-len} C ${-half} ${-len * 0.85} ${-half} ${-len * 0.3} 0 0 Z`

const leafPath = (f: FlowerType) => {
  const y = f.y + (GROUND - f.y) * 0.55
  const dir = f.leaf === 'left' ? -1 : 1

  return `M${f.x} ${y} C ${f.x + dir * 10} ${y - 9}, ${f.x + dir * 22} ${y - 8}, ${f.x + dir * 26} ${y - 2} C ${f.x + dir * 18} ${y + 4}, ${f.x + dir * 8} ${y + 4}, ${f.x} ${y} Z`
}

/**
 * Extra flowers filling the meadow's gaps, in the frame's own units (viewBox x −240…1664, so the ones past its
 * edges show on wide screens). Each sways from the base of its stem and grows a little when hovered
 */
const LumoraMeadowFlowers = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='-240 0 1904 457' aria-hidden {...props}>
      {FLOWERS.map(f => (
        <g key={f.id}>
          <path
            d={`M${f.x} ${f.y + 4} C ${f.x - 1} ${f.y + (GROUND - f.y) * 0.4}, ${f.x + 2} ${f.y + (GROUND - f.y) * 0.7}, ${f.x + 1} ${GROUND}`}
            fill='none'
            stroke='#33603f'
            strokeWidth='3'
            strokeLinecap='round'
          />
          {f.leaf && <path d={leafPath(f)} fill='#4e7b58' />}
          <g className='mw-pop'>
            <g transform={`translate(${f.x} ${f.y})`}>
              {Array.from({ length: f.petals }, (_, i) => (
                <path
                  key={i}
                  d={petal(f.len, f.half)}
                  transform={`rotate(${(360 / f.petals) * i + 18})`}
                  fill={f.fill}
                  stroke={f.stroke ?? 'none'}
                  strokeWidth='1.2'
                />
              ))}
              <circle r={f.core} fill='#efc65a' />
              <circle r={f.core * 0.45} cx={-f.core * 0.2} cy={-f.core * 0.2} fill='#f6dc8c' />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}


  return { LumoraMeadowFlowers }
})()

const { LumoraPaperTexture } = (() => {

/**
 * Filter definitions only: each piece (.lm-piece) gets a mottled watercolour / cut-paper texture clipped to its
 * outline, padded for shapes that overhang their box. Brightness-neutral: each noise layer scales the colour by
 * (1 − k/2 + k·noise), so it lightens and darkens around the true colour instead of dimming it
 */
const LumoraPaperTexture = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg width='0' height='0' aria-hidden focusable='false' style={{ position: 'absolute' }} {...props}>
      <filter id='lumora-paper' x='-20%' y='-20%' width='140%' height='140%' colorInterpolationFilters='sRGB'>
        {/* soft blotches, like pigment pooling in watercolor paper */}
        <feTurbulence type='fractalNoise' baseFrequency='0.018 0.024' numOctaves='3' seed='7' result='blotNoise' />
        <feColorMatrix in='blotNoise' type='matrix' values='1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1' result='blot' />
        <feComposite
          in='SourceGraphic'
          in2='blot'
          operator='arithmetic'
          k1='0.22'
          k2='0.89'
          k3='0'
          k4='0'
          result='blotted'
        />

        {/* fine fibre grain */}
        <feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' seed='3' result='grainNoise' />
        <feColorMatrix
          in='grainNoise'
          type='matrix'
          values='1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1'
          result='grain'
        />
        <feComposite
          in='blotted'
          in2='grain'
          operator='arithmetic'
          k1='0.12'
          k2='0.94'
          k3='0'
          k4='0'
          result='textured'
        />

        <feComposite in='textured' in2='SourceGraphic' operator='in' />
      </filter>
      {/* same texture, for the ground and grass that reach far past the frame */}
      <filter id='lumora-paper-wide' x='-55%' y='-20%' width='210%' height='140%' colorInterpolationFilters='sRGB'>
        {/* soft blotches, like pigment pooling in watercolor paper */}
        <feTurbulence type='fractalNoise' baseFrequency='0.018 0.024' numOctaves='3' seed='7' result='blotNoise' />
        <feColorMatrix in='blotNoise' type='matrix' values='1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1' result='blot' />
        <feComposite
          in='SourceGraphic'
          in2='blot'
          operator='arithmetic'
          k1='0.22'
          k2='0.89'
          k3='0'
          k4='0'
          result='blotted'
        />

        {/* fine fibre grain */}
        <feTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' seed='3' result='grainNoise' />
        <feColorMatrix
          in='grainNoise'
          type='matrix'
          values='1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1'
          result='grain'
        />
        <feComposite
          in='blotted'
          in2='grain'
          operator='arithmetic'
          k1='0.12'
          k2='0.94'
          k3='0'
          k4='0'
          result='textured'
        />

        <feComposite in='textured' in2='SourceGraphic' operator='in' />
      </filter>
    </svg>
  )
}


  return { LumoraPaperTexture }
})()

const { LumoraPinkFlower } = (() => {



/**
 * Coral layered bloom: a back row of broad rounded petals fanned upward and a
 * paler front row, sitting in a cup of leaves
 */
const BACK = [-78, -54, -30, -8, 14, 36, 58, 80].map((angle, i) => ({
  angle,
  len: [56, 70, 80, 84, 84, 78, 68, 54][i],
  half: 17,
  fill: i % 2 ? '#e29a82' : '#e8ae98'
}))

const FRONT = [-56, -24, 6, 34, 62].map((angle, i) => ({
  angle,
  len: [44, 54, 58, 52, 42][i],
  half: 16,
  fill: i % 2 ? '#edbba6' : '#f1c7b4'
}))

// Broad petal with a rounded, slightly squared tip
const petal = (len: number, half: number) =>
  `M0 0 C ${half * 1.3} ${-len * 0.25} ${half * 1.2} ${-len} 0 ${-len} C ${-half * 1.2} ${-len} ${-half * 1.3} ${-len * 0.25} 0 0 Z`

const LumoraPinkFlower = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 142 160' aria-hidden {...props}>
      {/* idle: the whole plant sways on its own tempo from its base; hover still grows the head */}
      <g>
        <g fill='none' stroke='#2d5a3d' strokeWidth='4' strokeLinecap='round'>
          <path d='M70 110 C 70 130, 72 146, 74 160' />
        </g>

        {/* hover: the bloom grows a little, from its base */}
        <g className='mw-pop' style={{ transformOrigin: '50% 90%' }}>
          <g transform='translate(71 108)'>
            {BACK.map((p, i) => (
              <g key={i} transform={`rotate(${p.angle})`}>
                <path d={petal(p.len, p.half)} fill={p.fill} />
                <path d={`M0 -8 L0 ${-p.len * 0.82}`} stroke='#d9876f' strokeWidth='1.3' opacity='0.55' />
              </g>
            ))}
          </g>

          <g transform='translate(71 110)'>
            {FRONT.map((p, i) => (
              <g key={i} transform={`rotate(${p.angle})`}>
                <path d={petal(p.len, p.half)} fill={p.fill} />
                <path d={`M0 -6 L0 ${-p.len * 0.78}`} stroke='#e3a08a' strokeWidth='1.2' opacity='0.6' />
              </g>
            ))}
          </g>
        </g>

        <g>
          <path d='M70 126 C 50 110, 20 108, 6 118 C 22 136, 52 140, 70 126 Z' fill='#4e7b58' />
          <path d='M72 128 C 92 112, 124 110, 138 120 C 122 138, 92 142, 72 128 Z' fill='#33603f' />
        </g>
      </g>
    </svg>
  )
}


  return { LumoraPinkFlower }
})()

const { LumoraRightPlant } = (() => {



/**
 * Tall leafy stalk on the card's right edge: broad lance leaves alternating up
 * one stem, a few tiny yellow buds at its foot
 */
type LeafType = { x: number; y: number; angle: number; len: number; half: number; tone: 'dark' | 'mid' }

const TONES = {
  dark: { fill: '#2d5a3d', light: '#3a6646', vein: '#7a9e7e' },
  mid: { fill: '#4e7b58', light: '#678f6c', vein: '#a3bfa3' }
}

const LEAVES: LeafType[] = [
  { x: 86, y: 96, angle: -10, len: 96, half: 26, tone: 'dark' },
  { x: 98, y: 122, angle: 34, len: 98, half: 25, tone: 'mid' },
  { x: 82, y: 190, angle: -38, len: 102, half: 27, tone: 'mid' },
  { x: 96, y: 212, angle: 44, len: 100, half: 26, tone: 'dark' },
  { x: 82, y: 280, angle: -50, len: 96, half: 25, tone: 'dark' },
  { x: 98, y: 302, angle: 50, len: 90, half: 24, tone: 'mid' },
  { x: 86, y: 362, angle: -60, len: 80, half: 22, tone: 'mid' }
]

const leafPath = (len: number, half: number) =>
  `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} C ${-half * 0.8} ${-len * 0.7} ${-half} ${-len * 0.22} 0 0 Z`

const halfPath = (len: number, half: number) => `M0 0 C ${half} ${-len * 0.22} ${half * 0.8} ${-len * 0.7} 0 ${-len} Z`

const LumoraRightPlant = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 150 452' aria-hidden {...props}>
      {/* idle: the whole stalk sways softly from its base, and each leaf leans on top of that */}
      <g>
        <g fill='none' stroke='#2d5a3d' strokeWidth='4.5' strokeLinecap='round'>
          <path d='M100 452 C 96 330, 90 200, 86 90' />
        </g>

        <g>
          {LEAVES.map((leaf, i) => {
            const tone = TONES[leaf.tone]

            return (
              <g key={i} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
                {/* idle: sways on its own tempo; hover: this leaf alone sways harder. Both pivot at its base. */}
                <g>
                  <g className='mw-leaf'>
                    <path d={leafPath(leaf.len, leaf.half)} fill={tone.fill} />
                    <path d={halfPath(leaf.len, leaf.half)} fill={tone.light} />
                    <path d={`M0 0 L0 ${-leaf.len * 0.9}`} stroke={tone.vein} strokeWidth='1.5' strokeLinecap='round' />
                  </g>
                </g>
              </g>
            )
          })}
        </g>

        <g fill='#f0c95a'>
          <circle cx='126' cy='402' r='5' />
          <circle cx='138' cy='396' r='4' />
          <circle cx='144' cy='410' r='4.5' />
        </g>
      </g>
    </svg>
  )
}


  return { LumoraRightPlant }
})()

const { LumoraSmallFlowers } = (() => {



/**
 * Two small flowers filling the gaps at the foot of the left plants: a white
 * daisy and a coral bloom. Each sways on its own and grows a little on hover
 */
const petal = (len: number, half: number) =>
  `M0 0 C ${half} ${-len * 0.3} ${half} ${-len * 0.85} 0 ${-len} C ${-half} ${-len * 0.85} ${-half} ${-len * 0.3} 0 0 Z`

type BloomProps = {
  cx: number
  cy: number
  petals: number
  len: number
  half: number
  fill: string
  stroke?: string
  core: number
}

const Bloom = ({ cx, cy, petals, len, half, fill, stroke, core }: BloomProps) => (
  <g transform={`translate(${cx} ${cy})`}>
    {Array.from({ length: petals }, (_, i) => (
      <path
        key={i}
        d={petal(len, half)}
        transform={`rotate(${(360 / petals) * i + 18})`}
        fill={fill}
        stroke={stroke ?? 'none'}
        strokeWidth='1.2'
      />
    ))}
    <circle r={core} fill='#efc65a' />
    <circle r={core * 0.45} cx={-core * 0.2} cy={-core * 0.2} fill='#f6dc8c' />
  </g>
)

const LumoraSmallFlowers = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 190 61' aria-hidden {...props}>
      {/* small white daisy, under the daisies above it */}
      <g>
        <g fill='none' stroke='#33603f' strokeWidth='3' strokeLinecap='round'>
          <path d='M32 46 C 32 52, 33 57, 34 61' />
        </g>
        <path d='M33 56 C 24 50, 14 50, 10 54 C 16 59, 26 60, 33 56 Z' fill='#4e7b58' />
        <g className='mw-pop'>
          <Bloom cx={32} cy={38} petals={5} len={17} half={8} fill='#ffffff' stroke='#e6e3da' core={5} />
        </g>
      </g>

      {/* small coral bloom, next to the coral flower */}
      <g>
        <g fill='none' stroke='#33603f' strokeWidth='3' strokeLinecap='round'>
          <path d='M154 44 C 155 51, 155 56, 156 61' />
        </g>
        <path d='M155 54 C 164 47, 175 47, 180 51 C 173 57, 162 58, 155 54 Z' fill='#33603f' />
        <g className='mw-pop'>
          <Bloom cx={154} cy={36} petals={6} len={15} half={7} fill='#e8ae98' core={4.5} />
        </g>
      </g>
    </svg>
  )
}


  return { LumoraSmallFlowers }
})()

const { LumoraStar } = (() => {



// Small five-point paper star above the right plant
const LumoraStar = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 66 64' aria-hidden {...props}>
      {/* idle: floats up and down; hover: grows a little */}
      <g>
        <g className='mw-pop mw-pop-lg'>
          <path
            d='M33 2 L41.5 22.5 L63 24 L46.5 38.5 L52 61 L33 49 L13.5 61.5 L19.5 38.5 L3 24.5 L24.5 22 Z'
            fill='#f0c95a'
            strokeLinejoin='round'
            stroke='#f0c95a'
            strokeWidth='3'
          />
          <path d='M33 10 L38 23.5 L33 40 Z' fill='#f6dc8c' />
        </g>
      </g>
    </svg>
  )
}


  return { LumoraStar }
})()

const { LumoraWhiteFlowers } = (() => {



// One large and one small white daisy on green stems
const petal = (len: number, half: number) =>
  `M0 0 C ${half} ${-len * 0.3} ${half} ${-len * 0.85} 0 ${-len} C ${-half} ${-len * 0.85} ${-half} ${-len * 0.3} 0 0 Z`

const Daisy = ({
  cx,
  cy,
  petals,
  len,
  half,
  core
}: {
  cx: number
  cy: number
  petals: number
  len: number
  half: number
  core: number
}) => (
  <g transform={`translate(${cx} ${cy})`}>
    {Array.from({ length: petals }, (_, i) => (
      <path
        key={i}
        d={petal(len, half)}
        transform={`rotate(${(360 / petals) * i + 12})`}
        fill='#ffffff'
        stroke='#e6e3da'
        strokeWidth='1.5'
      />
    ))}
    <circle r={core} fill='#efc65a' />
    <circle r={core * 0.45} cx={-core * 0.2} cy={-core * 0.2} fill='#f6dc8c' />
  </g>
)

const LumoraWhiteFlowers = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 164 210' aria-hidden {...props}>
      {/* idle: the whole plant sways on its own tempo from its base; hover still grows the head */}
      <g>
        <g fill='none' stroke='#33603f' strokeWidth='4' strokeLinecap='round'>
          <path d='M107 70 C 104 120, 98 160, 94 210' />
          <path d='M37 128 C 40 160, 46 186, 50 210' />
        </g>
        <g>
          <path d='M100 150 C 116 130, 140 128, 150 134 C 138 150, 116 156, 100 150 Z' fill='#4e7b58' />
          <path d='M44 176 C 30 160, 12 158, 4 164 C 14 178, 32 182, 44 176 Z' fill='#2d5a3d' />
        </g>

        {/* hover: each daisy head grows a little on its own */}
        <g className='mw-pop'>
          <Daisy cx={107} cy={56} petals={6} len={48} half={20} core={11} />
        </g>
        <g className='mw-pop'>
          <Daisy cx={37} cy={116} petals={5} len={30} half={13} core={7} />
        </g>
      </g>
    </svg>
  )
}


  return { LumoraWhiteFlowers }
})()

const { LumoraYellowCircle } = (() => {



// A hand-cut yellow sun disc, slightly out of round, that grows a little on hover
const LumoraYellowCircle = (props: SVGProps< SVGSVGElement >) => {
  return (
    <svg viewBox='0 0 104 104' aria-hidden {...props}>
      <g className='mw-pop mw-pop-lg'>
        <path
          d='M52 3 C 80 2, 102 24, 101 53 C 100 80, 78 102, 50 101 C 23 100, 2 78, 3 51 C 4 24, 25 4, 52 3 Z'
          fill='#f2ce6a'
        />
        <path d='M20 30 C 30 14, 52 8, 70 12 C 52 18, 34 26, 20 30 Z' fill='#f7de95' />
      </g>
    </svg>
  )
}


  return { LumoraYellowCircle }
})()
/**
 * Crescent moon for the night looks: the sun's own hand-cut disc (same path as
 * LumoraYellowCircle), in pale cream, masked by an offset circle — not a new
 * drawing.
 */
const MeadowMoon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 104 104" aria-hidden {...props}>
    <mask id="meadow-moon-cut">
      <rect width="104" height="104" fill="#fff" />
      <circle cx="74" cy="34" r="44" fill="#000" />
    </mask>
    <path
      d="M52 3 C 80 2, 102 24, 101 53 C 100 80, 78 102, 50 101 C 23 100, 2 78, 3 51 C 4 24, 25 4, 52 3 Z"
      fill="#f3ead2"
      mask="url(#meadow-moon-cut)"
    />
  </svg>
);

/* ─────────────────────────────── Composition ─────────────────────────────── */

/** Every piece sits in one 1424 × 457 frame; x / y / w in frame units. */
const FRAME = { width: 1424, height: 457 };

/**
 * Idle motion for a whole piece, run by its `.meadow-move` layer (transform
 * only). `amp` degrees each way for a sway, around `origin`; each piece has
 * its own tempo and start so the meadow never moves in lockstep.
 */
type Motion =
  | { kind: "sway"; amp: number; dur: number; delay: number; origin: string }
  | { kind: "float" }
  | { kind: "bob" };

type Piece = {
  Svg: ComponentType<SVGProps<SVGSVGElement>>;
  x: number;
  y: number;
  w: number;
  flip?: boolean;
  /** Small detail, dropped on phones where the strip is cropped to its centre. */
  minor?: boolean;
  /** Reaches far past the frame (ground, grass): needs the wider filter region. */
  wide?: boolean;
  /** Drawn without the paper filter (the ripples; the bird, whose wing beats). */
  bare?: boolean;
  /** Lands last, after the artwork. */
  detail?: boolean;
  motion?: Motion;
};

const sway = (amp: number, dur: number, delay: number, origin = "50% 100%"): Motion => ({
  kind: "sway",
  amp,
  dur,
  delay,
  origin,
});

const GroundBack = (props: SVGProps<SVGSVGElement>) => <LumoraGroundShapes layer="back" {...props} />;
const GroundFront = (props: SVGProps<SVGSVGElement>) => <LumoraGroundShapes layer="front" {...props} />;

/** Paint order, back to front. Positions are Brusha's, minus the removed pieces. */
const PIECES: Piece[] = [
  { Svg: GroundBack, x: 0, y: 0, w: 1424, wide: true },
  { Svg: LumoraBlueWaves, x: 0, y: 0, w: 1424, bare: true },
  { Svg: GroundFront, x: 0, y: 0, w: 1424, wide: true },
  { Svg: LumoraStar, x: 1144, y: 56, w: 66, minor: true, detail: true, motion: { kind: "float" } },
  { Svg: LumoraLeftPlants, x: 180, y: 156, w: 300, motion: sway(1.4, 3.2, -0.4, "40% 100%") },
  { Svg: LumoraCenterLeaves, x: 728, y: 250, w: 160, motion: sway(2, 2.6, -1.1, "45% 100%") },
  { Svg: LumoraBirdTrail, x: 982, y: 110, w: 206, minor: true, detail: true },
  { Svg: LumoraBlueBird, x: 866, y: 50, w: 190, detail: true, bare: true, motion: { kind: "bob" } },
  { Svg: LumoraGrass, x: 430, y: 310, w: 1710, wide: true },
  { Svg: LumoraPinkFlower, x: 653, y: 318, w: 142, motion: sway(2.6, 2.2, -0.7) },
  { Svg: LumoraWhiteFlowers, x: 766, y: 316, w: 164, motion: sway(2.2, 2.9, -1.6) },
  { Svg: LumoraRightPlant, x: 1276, y: -4, w: 150, motion: sway(1.2, 3.6, -2, "65% 100%") },
  { Svg: LumoraLeftPlants, x: 1000, y: 146, w: 300, flip: true, motion: sway(1.4, 3.4, -1.3, "40% 100%") },
  { Svg: LumoraWhiteFlowers, x: 1078, y: 258, w: 150, motion: sway(2.2, 2.5, -0.2) },
  { Svg: LumoraPinkFlower, x: 1186, y: 302, w: 132, motion: sway(2.6, 2.4, -1.9) },
  { Svg: LumoraMeadowFlowers, x: -240, y: 0, w: 1904 },
  { Svg: LumoraWhiteFlowers, x: 260, y: 252, w: 164, motion: sway(2.2, 2.7, -0.9) },
  { Svg: LumoraSmallFlowers, x: 210, y: 396, w: 190, motion: sway(2.4, 2.1, -1.4) },
  { Svg: LumoraPinkFlower, x: 402, y: 306, w: 142, motion: sway(2.6, 2.3, -0.5) },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const motionStyle = (m: Motion): CSSProperties =>
  m.kind === "sway"
    ? ({
        "--mw-a": `${m.amp}deg`,
        "--mw-d": `${m.dur}s`,
        "--mw-dl": `${m.delay}s`,
        transformOrigin: m.origin,
      } as CSSProperties)
    : {};

export default function HeroMeadow() {
  let artwork = 0;
  let detail = 0;

  return (
    <div className="meadow" aria-hidden="true">
      <LumoraPaperTexture />

      {/*
        Sun and moon, behind the land so the sun sets behind the hills, and
        outside its dimming so they stay bright. Position and visibility come
        from the hero sky (hero-sky-script.ts).
      */}
      <div className="meadow-celestial">
        <div className="meadow-piece meadow-sun" style={{ "--mw-in": "0.30s" } as CSSProperties}>
          <div className="meadow-paper">
            <LumoraYellowCircle className="block h-auto w-full overflow-visible" />
          </div>
        </div>
        <div className="meadow-piece meadow-moon" style={{ "--mw-in": "0.30s" } as CSSProperties}>
          <div className="meadow-paper">
            <MeadowMoon className="block h-auto w-full overflow-visible" />
          </div>
        </div>
      </div>

      <div className="meadow-land">
        {PIECES.map((p, i) => {
          // Artwork rises in paint order; the small details land last.
          const delay = p.detail ? 0.32 + detail++ * 0.06 : artwork++ * 0.02;
          const art = (
            <div className={p.bare ? undefined : p.wide ? "meadow-paper meadow-paper-wide" : "meadow-paper"}>
              <p.Svg className="block h-auto w-full overflow-visible" />
            </div>
          );
          return (
            <div
              key={i}
              className={`meadow-piece${p.minor ? " hidden sm:block" : ""}${p.detail ? " meadow-detail" : ""}`}
              style={
                {
                  left: pct(p.x, FRAME.width),
                  top: pct(p.y, FRAME.height),
                  width: pct(p.w, FRAME.width),
                  transform: p.flip ? "scaleX(-1)" : undefined,
                  "--mw-in": `${delay.toFixed(2)}s`,
                } as CSSProperties
              }
            >
              {p.motion ? (
                <div className={`meadow-move mw-${p.motion.kind}`} style={motionStyle(p.motion)}>
                  {art}
                </div>
              ) : (
                art
              )}
            </div>
          );
        })}
      </div>
      <MeadowMotionGate />
    </div>
  );
}
