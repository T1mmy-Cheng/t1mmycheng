import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const WIDTH = 12;
const DEPTH = 8.5;
const BASE_HEIGHT = 0.5;
const KEYBOARD_WIDTH = 8.6;
const KEYBOARD_DEPTH = 4;
const KEY_GAP = 0.07;
const FINAL_LID_ANGLE = -68; // 180 - 68 = 112 degree interior angle

type KeyLabel = [label: string, units?: number];

const KEY_ROWS: KeyLabel[][] = [
  [
    ["esc"],
    ["F1"],
    ["F2"],
    ["F3"],
    ["F4"],
    ["F5"],
    ["F6"],
    ["F7"],
    ["F8"],
    ["F9"],
    ["F10"],
    ["F11"],
    ["F12"],
    ["del"],
  ],
  [
    ["~"],
    ["1"],
    ["2"],
    ["3"],
    ["4"],
    ["5"],
    ["6"],
    ["7"],
    ["8"],
    ["9"],
    ["0"],
    ["-"],
    ["="],
    ["⌫", 1.6],
  ],
  [
    ["tab", 1.5],
    ["Q"],
    ["W"],
    ["E"],
    ["R"],
    ["T"],
    ["Y"],
    ["U"],
    ["I"],
    ["O"],
    ["P"],
    ["["],
    ["]"],
    ["\\"],
  ],
  [
    ["caps", 1.7],
    ["A"],
    ["S"],
    ["D"],
    ["F"],
    ["G"],
    ["H"],
    ["J"],
    ["K"],
    ["L"],
    [";"],
    ["'"],
    ["↵", 1.6],
  ],
  [
    ["shift", 2.2],
    ["Z"],
    ["X"],
    ["C"],
    ["V"],
    ["B"],
    ["N"],
    ["M"],
    [","],
    ["."],
    ["/"],
    ["shift", 2.2],
  ],
  [["ctrl"], ["opt"], ["cmd"], ["", 3.4], ["cmd"], ["opt"], ["←"], ["↓"], ["→"]],
];

const LOGO_FONT_STACK = 'italic 400 232px "Didot", "Bodoni 72", Georgia, "Times New Roman", serif';

/** Monitor aspect ratio (w/h) at or above which the laptop ride is used. */
const LAPTOP_ASPECT = 1.25;
/** Scroll fraction spent on the laptop intro zoom before the spin begins. */
const INTRO_END = 0.22; // Slower intro zoom
/** Scroll fraction where the MacBook finishes opening and spinning. */
const OPEN_END = 0.5;
/** Scroll fraction where the monitor finishes zooming in to fit the viewport. */
const ZOOM_END = 0.72;
/** Chassis-bbox width target; calibrated so the closed lid lands near 60% of the page. */
const INTRO_COVERAGE = 0.67; // 5% smaller initial zoom

export type MacBookDebug = {
  progress: number;
  lidDeg: number;
  interiorDeg: number;
  rotationDeg: [number, number, number];
  keyboardUp: [number, number, number];
  screenNormal: [number, number, number];
  logoFacing: number;
  intro: number;
  introScale: number;
  laptop: boolean;
  zoom: number;
  cameraDistance: number;
  clockSeconds: number;
  clockTimestamp: number;
  tableY: number;
  tableGap: number;
};

export type MacBookSceneOptions = {
  isMobile?: boolean;
  onProgress?: (progress: number) => void;
  onIntroProgress?: (progress: number) => void;
};

export type MacBookScene = {
  setProgress: (progress: number) => void;
  setIntroProgress: (progress: number) => void;
  setTheme: (isLight: boolean) => void;
  dispose: () => void;
  debug: MacBookDebug;
  renderer: THREE.WebGLRenderer;
  displayTexture: THREE.Texture;
  clockCanvas: HTMLCanvasElement;
  scene: THREE.Scene;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(value: number) {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(value: number) {
  const t = clamp01(value);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** True for landscape monitors/laptops; phones and portrait tablets opt out. */
function laptopViewport() {
  if (typeof window === "undefined") return true;
  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  return width / height >= LAPTOP_ASPECT;
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/**
 * A flat panel with rounded corners. A plain PlaneGeometry has square corners,
 * which poke out of the lid's rounded bezel; this traces the same silhouette as
 * the surrounding frame so the glass corner matches the aluminium edge.
 */
function roundedPlane(width: number, height: number, radius: number, curveSegments = 12) {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.max(0.001, Math.min(radius, hw, hh));
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  const geometry = new THREE.ShapeGeometry(shape, curveSegments);
  const position = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  // ShapeGeometry emits world-space UVs; rewrite them to 0..1 so the screen
  // texture maps exactly to the panel like a PlaneGeometry would.
  for (let i = 0; i < position.count; i += 1) {
    uv.setXY(i, (position.getX(i) + hw) / width, (position.getY(i) + hh) / height);
  }
  uv.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
}

function makeTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
  flipY = true,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = flipY;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Center a string glyph by glyph so it can carry the generous tracking the
 * wordmark needs (canvas letterSpacing is not available everywhere).
 */
function drawTrackedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  tracking: number,
) {
  const chars = Array.from(text);
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total = widths.reduce((sum, width) => sum + width, 0) + tracking * (chars.length - 1);
  let x = cx - total / 2;
  const previousAlign = ctx.textAlign;
  ctx.textAlign = "left";
  chars.forEach((char, index) => {
    ctx.fillText(char, x, cy);
    x += widths[index] + tracking;
  });
  ctx.textAlign = previousAlign;
}

/**
 * A signature wordmark for the lid. "Timmy" and "Cheng" set in a high-contrast
 * italic serif, stacked like a signed name and finished with a hand-drawn
 * underline swash. Cut into the aluminium with a light lower lip and a graphite
 * fill so it reads as engraving rather than print.
 */
function drawLogotype(ctx: CanvasRenderingContext2D) {
  const width = 1024;
  const height = 512;
  ctx.clearRect(0, 0, width, height);
  ctx.textBaseline = "middle";

  const ink = ctx.createLinearGradient(0, 90, 0, 460);
  ink.addColorStop(0, "rgba(148,156,166,0.96)");
  ink.addColorStop(0.24, "rgba(58,64,72,0.97)");
  ink.addColorStop(0.56, "rgba(26,29,34,0.98)");
  ink.addColorStop(0.86, "rgba(16,18,22,0.98)");
  ink.addColorStop(1, "rgba(96,104,114,0.94)");

  const engrave = (text: string, cx: number, cy: number, tracking: number) => {
    ctx.save();
    ctx.font = LOGO_FONT_STACK;
    // Low light catches the bottom lip of the cut.
    ctx.save();
    ctx.translate(0, 3);
    ctx.fillStyle = "rgba(255,255,255,0.42)";
    drawTrackedText(ctx, text, cx, cy, tracking);
    ctx.restore();
    ctx.save();
    ctx.fillStyle = ink;
    ctx.shadowColor = "rgba(6,8,11,0.5)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = -2;
    drawTrackedText(ctx, text, cx, cy, tracking);
    ctx.restore();
    ctx.restore();
  };

  // Italic glyphs already lean right, so the second line is nudged with them
  // to keep the stack looking handwritten rather than block-centred.
  engrave("Timmy", width / 2 - 18, 160, 0);
  engrave("Cheng", width / 2 + 26, 356, 0);

  // A tapered swash under the name, drawn as a shallow arc that fades out at
  // both ends so it feels stroked by hand.
  const swash = ctx.createLinearGradient(266, 0, 790, 0);
  swash.addColorStop(0, "rgba(96,104,114,0)");
  swash.addColorStop(0.18, "rgba(74,81,90,0.62)");
  swash.addColorStop(0.72, "rgba(88,96,106,0.66)");
  swash.addColorStop(1, "rgba(96,104,114,0)");
  ctx.save();
  ctx.strokeStyle = swash;
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(266, 462);
  ctx.bezierCurveTo(390, 442, 660, 442, 790, 454);
  ctx.stroke();
  ctx.restore();
}

function makeBrushedMetal() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#d0d0d0";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const length = 18 + Math.random() * 130;
      const shade = 150 + Math.floor(Math.random() * 90);
      ctx.strokeStyle = `rgba(${shade},${shade},${shade},${0.05 + Math.random() * 0.12})`;
      ctx.lineWidth = Math.random() > 0.85 ? 1.4 : 0.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + length, y);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.5, 2);
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}

function makeSpeakerGrille() {
  return makeTexture(160, 560, (ctx) => {
    ctx.clearRect(0, 0, 160, 560);
    ctx.fillStyle = "rgba(14,16,19,0.78)";
    for (let y = 16; y < 548; y += 12) {
      for (let x = 12; x < 150; x += 12) {
        ctx.beginPath();
        ctx.arc(x, y, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
}

function makeShadow(isLight = false) {
  return makeTexture(256, 256, (ctx) => {
    const shadowColor = isLight ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.82)";
    const midColor = isLight ? "rgba(0,0,0,0.15)" : "rgba(0,0,0,0.34)";
    const gradient = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
    gradient.addColorStop(0, shadowColor);
    gradient.addColorStop(0.55, midColor);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  });
}

function makeWoodTexture() {
  return makeTexture(1024, 1024, (ctx) => {
    const base = ctx.createLinearGradient(0, 0, 0, 1024);
    base.addColorStop(0, "#3a2c23");
    base.addColorStop(0.5, "#2c211a");
    base.addColorStop(1, "#1d1611");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 1024, 1024);

    // Long, gently waving grain lines. Thin light strokes over a dark walnut
    // base read as a studio table without needing a photo texture.
    for (let i = 0; i < 150; i++) {
      const y = (i / 150) * 1024 + (Math.random() - 0.5) * 8;
      const amp = 6 + Math.random() * 22;
      const phase = Math.random() * Math.PI * 2;
      const light = 120 + Math.floor(Math.random() * 90);
      ctx.strokeStyle = `rgba(${light},${light - 18},${light - 40},${0.03 + Math.random() * 0.08})`;
      ctx.lineWidth = Math.random() > 0.8 ? 2.4 : 1.1;
      ctx.beginPath();
      for (let x = 0; x <= 1024; x += 16) {
        const wave = Math.sin((x / 1024) * Math.PI * 3 + phase) * amp;
        if (x === 0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    // A handful of knot ellipses for character.
    for (let i = 0; i < 4; i++) {
      const cx = 140 + Math.random() * 744;
      const cy = 160 + Math.random() * 704;
      for (let ring = 0; ring < 4; ring++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, 20 + ring * 11, 8 + ring * 5, Math.random() * 0.4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(18,12,8,${0.22 - ring * 0.04})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    const vignette = ctx.createRadialGradient(512, 512, 180, 512, 512, 760);
    vignette.addColorStop(0, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, 1024, 1024);
  });
}

function makeLightPool() {
  return makeTexture(512, 512, (ctx) => {
    const gradient = ctx.createRadialGradient(256, 256, 20, 256, 256, 254);
    gradient.addColorStop(0, "rgba(255,236,205,0.34)");
    gradient.addColorStop(0.45, "rgba(255,226,184,0.12)");
    gradient.addColorStop(1, "rgba(255,220,170,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
  });
}

function makeLogo() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) drawLogotype(ctx);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = true;
  texture.anisotropy = 8;
  const redraw = () => {
    if (ctx) drawLogotype(ctx);
    texture.needsUpdate = true;
  };
  return { texture, redraw };
}

/**
 * A slab with a rounded plan-view silhouette. RoundedBoxGeometry's radius is
 * capped by the slab's height, so it can only ever produce near-square
 * corners; this extrudes a rounded rectangle instead, which lets the lid carry
 * the same ~4% corner radius as a real MacBook while keeping a bevelled lip.
 */
function roundedSlab(
  width: number,
  depth: number,
  height: number,
  radius: number,
  bevel = 0.06,
  curveSegments = 16,
  isMobileDevice = false,
) {
  const hw = width / 2 - bevel;
  const hd = depth / 2 - bevel;
  const r = Math.max(0.001, Math.min(radius, hw, hd));
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
  const core = Math.max(0.001, height - bevel * 2);
  // Mobile: reduce curveSegments and bevelSegments for performance
  const mobileCurveSegments = isMobileDevice ? 8 : curveSegments;
  const mobileBevelSegments = isMobileDevice ? 1 : 3;
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: core,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: mobileBevelSegments,
    curveSegments: mobileCurveSegments,
    steps: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.center();
  geometry.computeBoundingBox();
  return geometry;
}

type KeyLayout = { label: string; x: number; width: number; row: number };

function layoutKeys() {
  const rowHeight = KEYBOARD_DEPTH / KEY_ROWS.length;
  const keys: KeyLayout[] = [];
  KEY_ROWS.forEach((row, rowIndex) => {
    const units = row.reduce((sum, [, width]) => sum + (width ?? 1), 0);
    const unit = KEYBOARD_WIDTH / units;
    let cursor = -KEYBOARD_WIDTH / 2;
    row.forEach(([label, width = 1]) => {
      const keyWidth = unit * width - KEY_GAP;
      keys.push({ label, x: cursor + (unit * width) / 2, width: keyWidth, row: rowIndex });
      cursor += unit * width;
    });
  });
  return { keys, rowHeight };
}

function makeKeyLegends(keys: KeyLayout[], rowHeight: number) {
  const canvasWidth = 1536;
  const canvasHeight = Math.round((canvasWidth * KEYBOARD_DEPTH) / KEYBOARD_WIDTH);
  const pixelsPerUnit = canvasWidth / KEYBOARD_WIDTH;
  return makeTexture(canvasWidth, canvasHeight, (ctx) => {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.fillStyle = "rgba(231,235,239,0.86)";
    ctx.font = `500 ${Math.round(pixelsPerUnit * 0.19)}px "IBM Plex Sans", system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    keys.forEach((key) => {
      if (!key.label) return;
      const px = (key.x + KEYBOARD_WIDTH / 2) * pixelsPerUnit;
      const z = -KEYBOARD_DEPTH / 2 + (key.row + 0.5) * rowHeight;
      const py = (z + KEYBOARD_DEPTH / 2) * pixelsPerUnit;
      ctx.fillText(key.label, px, py);
    });
  });
}

const SCREEN_W = 1400;
const SCREEN_H = 980;
const CLOCK_CX = SCREEN_W / 2;
const CLOCK_CY = 448;
const CLOCK_R = 294;
// Clock center in display geometry local coordinates (ShapeGeometry space)
// Display geometry size: (WIDTH - 0.55) x (DEPTH - 0.5)
const CLOCK_LOCAL_Y = (CLOCK_CY / SCREEN_H - 0.5) * (DEPTH - 0.5);

function makeDisplay(isLight = false) {
  return makeTexture(
    SCREEN_W,
    SCREEN_H,
    (ctx) => {
      // Screen background: light mode = light gray, dark mode = dark
      const screenBg = isLight
        ? ((ctx) => {
            const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
            g.addColorStop(0, "#f2f2f7");
            g.addColorStop(1, "#e8e8ed");
            return g;
          })(ctx)
        : ((ctx) => {
            const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
            g.addColorStop(0, "#111318");
            g.addColorStop(0.55, "#0b0d10");
            g.addColorStop(1, "#08090b");
            return g;
          })(ctx);
      ctx.fillStyle = screenBg;
      ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);

      // Dark notch at top center (MacBook camera cutout) - must be dark for QA check in both modes
      ctx.fillStyle = "#000000";
      roundedRect(ctx, CLOCK_CX - 120, 0, 240, 32, 16);
      ctx.fill();

      // Wordmark: orange status dot + "Timer".
      // Timer text color: dark in light mode, light in dark mode
      ctx.beginPath();
      ctx.arc(96, 96, 9, 0, Math.PI * 2);
      ctx.fillStyle = "#d9921c";
      ctx.fill();
      ctx.fillStyle = isLight ? "#1c1c1e" : "#eceef1";
      ctx.font = '400 38px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText("Timer", 120, 98);

      // Inset panel behind the dial (the rounded-square bezel) — KEEP DARK in both modes
      ctx.fillStyle = "#1c1c1e";
      roundedRect(ctx, CLOCK_CX - 348, CLOCK_CY - 348, 696, 696, 52);
      ctx.fill();
      // Subtle border on the bezel
      ctx.strokeStyle = isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.05)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // White dial (unchanged)
      ctx.beginPath();
      ctx.arc(CLOCK_CX, CLOCK_CY, CLOCK_R, 0, Math.PI * 2);
      ctx.fillStyle = "#f6f6f4";
      ctx.fill();

      // Hour ticks - dark in both modes
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
        const cardinal = i % 3 === 0;
        const outer = CLOCK_R - 26;
        const inner = cardinal ? CLOCK_R - 64 : CLOCK_R - 42;
        ctx.beginPath();
        ctx.moveTo(CLOCK_CX + Math.cos(angle) * inner, CLOCK_CY + Math.sin(angle) * inner);
        ctx.lineTo(CLOCK_CX + Math.cos(angle) * outer, CLOCK_CY + Math.sin(angle) * outer);
        ctx.strokeStyle = "#191b1e";
        ctx.lineWidth = cardinal ? 13 : 5.5;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Numerals - dark in both modes
      ctx.fillStyle = "#15171a";
      ctx.font = '400 62px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let hour = 1; hour <= 12; hour++) {
        const angle = (hour / 12) * Math.PI * 2 - Math.PI / 2;
        const radius = CLOCK_R - 106;
        ctx.fillText(
          String(hour),
          CLOCK_CX + Math.cos(angle) * radius,
          CLOCK_CY + Math.sin(angle) * radius + 2,
        );
      }

      // Glass sheen across the panel
      const sheen = ctx.createLinearGradient(0, 0, SCREEN_W * 0.62, SCREEN_H);
      if (isLight) {
        sheen.addColorStop(0, "rgba(0,0,0,0.04)");
        sheen.addColorStop(0.4, "rgba(0,0,0,0.01)");
        sheen.addColorStop(1, "rgba(0,0,0,0)");
      } else {
        sheen.addColorStop(0, "rgba(255,255,255,0.055)");
        sheen.addColorStop(0.4, "rgba(255,255,255,0.014)");
        sheen.addColorStop(1, "rgba(255,255,255,0)");
      }
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    },
    true,
  );
}

type ClockOverlay = {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  texture: THREE.CanvasTexture;
};

// The hands live on a half-resolution overlay: uploading a full 1400×980
// texture every frame stalls software WebGL, which in turn freezes the scroll
// animation. Half res is visually identical at the sizes the display is shown.
const CLOCK_OVERLAY_SCALE = 0.5;

function makeClockOverlay(anisotropy = 8): ClockOverlay {
  const canvas = document.createElement("canvas");
  canvas.width = SCREEN_W * CLOCK_OVERLAY_SCALE;
  canvas.height = SCREEN_H * CLOCK_OVERLAY_SCALE;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = true;
  texture.anisotropy = anisotropy;
  return { canvas, ctx, texture };
}

function drawClockOverlay(ctx: CanvasRenderingContext2D, timestamp: number, _isLight = false) {
  ctx.setTransform(CLOCK_OVERLAY_SCALE, 0, 0, CLOCK_OVERLAY_SCALE, 0, 0);
  ctx.clearRect(0, 0, SCREEN_W, SCREEN_H);

  // `timestamp` is real epoch milliseconds (Date.now()), never a
  // performance.now() reading — the hands must follow the user's wall clock.
  const date = new Date(timestamp);
  const seconds = date.getSeconds() + date.getMilliseconds() / 1000;
  const minutes = date.getMinutes() + seconds / 60;
  const hours = (date.getHours() % 12) + minutes / 60;

  const hand = (degrees: number, length: number, width: number, color: string) => {
    const angle = (degrees * Math.PI) / 180 - Math.PI / 2;
    const tail = 16;
    ctx.beginPath();
    ctx.moveTo(CLOCK_CX - Math.cos(angle) * tail, CLOCK_CY - Math.sin(angle) * tail);
    ctx.lineTo(CLOCK_CX + Math.cos(angle) * length, CLOCK_CY + Math.sin(angle) * length);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  hand(hours * 30, 158, 17, "#1b1d20");
  hand(minutes * 6, 252, 10, "#1b1d20");
  hand(seconds * 6, 274, 4, "#d9921c");

  ctx.beginPath();
  ctx.arc(CLOCK_CX, CLOCK_CY, 13, 0, Math.PI * 2);
  ctx.fillStyle = "#17191c";
  ctx.fill();

  // Live digital readout under the dial.
  const pad = (value: number) => String(value).padStart(2, "0");
  const digital = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  ctx.fillStyle = _isLight ? "#1c1c1e" : "#f2f4f6";
  ctx.font = '400 56px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(digital, CLOCK_CX, 838);
}

export function createMacBookScene(
  host: HTMLElement,
  reducedMotion = false,
  isLight = false,
  options: MacBookSceneOptions = {},
): MacBookScene {
  const isMobile = Boolean(options.isMobile);
  const onProgress = options.onProgress;
  const onIntroProgress = options.onIntroProgress;

  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  const dpr = window.devicePixelRatio || 1;
  // Mobile: cap pixel ratio at 1.5 for performance, Desktop: cap at 2
  const maxPixelRatio = isMobile ? 1.5 : 2;
  const basePixelRatio = Math.min(dpr, maxPixelRatio);
  
  const renderer = new THREE.WebGLRenderer({
    // Mobile: disable antialias for performance, Desktop: enable if dpr < 1.5
    antialias: !isMobile && dpr < 1.5,
    alpha: true,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance",
  });
  let pixelRatio = basePixelRatio;
  renderer.setPixelRatio(pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  // Mobile: use basic PCFShadowMap, Desktop: PCFSoftShadowMap for quality
  renderer.shadowMap.type = isMobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  // Disable auto-clear for manual control if needed
  renderer.autoClear = true;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 120);

  const pmrem = new THREE.PMREMGenerator(renderer);
  let environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = isLight ? 0.15 : 0.22;

  scene.add(new THREE.AmbientLight(0xffffff, 0.08));
  const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
  keyLight.name = "keyLight";
  keyLight.position.set(7, 13, 8);
  keyLight.castShadow = true;
  // Mobile: smaller shadow map (256), Desktop: 1024 for quality
  const shadowMapSize = isMobile ? 256 : 1024;
  keyLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
  // Tighten shadow camera frustum for better precision
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 30;
  keyLight.shadow.camera.left = -12;
  keyLight.shadow.camera.right = 12;
  keyLight.shadow.camera.top = 12;
  keyLight.shadow.camera.bottom = -12;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xa9c3dc, 0.3);
  fillLight.position.set(-7, 3, 2);
  scene.add(fillLight);
  const rimLight = new THREE.DirectionalLight(0xffffff, 0.6);
  rimLight.position.set(0, 4, -9);
  scene.add(rimLight);
  // Mobile: skip warm point light for performance
  if (!isMobile) {
    const warmLight = new THREE.PointLight(0xffd9a8, 0.5, 30, 2);
    warmLight.position.set(-3, 6, 10);
    scene.add(warmLight);
  }

  const brushed = track(makeBrushedMetal());
  const aluminum = track(
    isMobile
      ? new THREE.MeshStandardMaterial({
          color: isLight ? 0xd5d8dc : 0x5f676f,
          metalness: 0.86,
          roughness: 0.4,
          roughnessMap: brushed,
        })
      : new THREE.MeshPhysicalMaterial({
          color: isLight ? 0xd5d8dc : 0x5f676f,
          metalness: 0.88,
          roughness: 0.42,
          roughnessMap: brushed,
          clearcoat: 0.22,
          clearcoatRoughness: 0.35,
        }),
  );
  // Mobile: no clearcoat on deck for performance
  const deckMaterial = track(
    isMobile
      ? new THREE.MeshStandardMaterial({
          color: isLight ? 0xc6cbd0 : 0x4f5660,
          metalness: 0.82,
          roughness: 0.46,
          roughnessMap: brushed,
        })
      : new THREE.MeshPhysicalMaterial({
          color: isLight ? 0xc6cbd0 : 0x4f5660,
          metalness: 0.82,
          roughness: 0.46,
          roughnessMap: brushed,
          clearcoat: 0.22,
          clearcoatRoughness: 0.35,
        }),
  );
  const keyMaterial = track(
    new THREE.MeshStandardMaterial({
      color: isLight ? 0x30343a : 0x202328,
      metalness: 0.18,
      roughness: 0.62,
    }),
  );
  const darkMaterial = track(
    new THREE.MeshStandardMaterial({ color: 0x0a0b0d, metalness: 0.25, roughness: 0.48 }),
  );
  const hingeMaterial = track(
    new THREE.MeshStandardMaterial({ color: 0x555b62, metalness: 0.9, roughness: 0.34 }),
  );

  const rig = new THREE.Group();
  scene.add(rig);

  // Lower chassis and top deck.
  const base = new THREE.Mesh(
    track(roundedSlab(WIDTH, DEPTH, BASE_HEIGHT, 0.58, 0.12, 24, isMobile)),
    aluminum,
  );
  base.name = "chassis";
  base.position.y = -BASE_HEIGHT / 2;
  base.geometry.computeBoundingBox();
  rig.add(base);

  const deck = new THREE.Mesh(
    track(roundedSlab(WIDTH - 0.14, DEPTH - 0.14, 0.06, 0.52, 0.02, 24, isMobile)),
    deckMaterial,
  );
  deck.position.y = 0.015;
  rig.add(deck);

  const hinge = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.14, 0.14, WIDTH - 0.55, isMobile ? 12 : 20)),
    hingeMaterial,
  );
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.01, -DEPTH / 2 + 0.15);
  rig.add(hinge);

  // Keyboard well, keycaps and legends.
  const keyWell = new THREE.Mesh(
    track(new THREE.PlaneGeometry(KEYBOARD_WIDTH + 0.18, KEYBOARD_DEPTH + 0.18)),
    darkMaterial,
  );
  keyWell.rotation.x = -Math.PI / 2;
  keyWell.position.set(0, 0.048, -1.1);
  rig.add(keyWell);

  const { keys, rowHeight } = layoutKeys();
  const baseKeyWidth = KEYBOARD_WIDTH / 14 - KEY_GAP;
  const keyGeometry = track(new RoundedBoxGeometry(baseKeyWidth, 0.12, 0.56, 3, 0.045));
  const keycaps = new THREE.InstancedMesh(keyGeometry, keyMaterial, keys.length);
  const dummy = new THREE.Object3D();
  keys.forEach((key, index) => {
    const z = -KEYBOARD_DEPTH / 2 + (key.row + 0.5) * rowHeight - 1.1;
    dummy.position.set(key.x, 0.11, z);
    dummy.scale.set(key.width / baseKeyWidth, 1, 1);
    dummy.updateMatrix();
    keycaps.setMatrixAt(index, dummy.matrix);
  });
  keycaps.instanceMatrix.needsUpdate = true;
  keycaps.name = "keycaps";
  rig.add(keycaps);

  const legendTexture = track(makeKeyLegends(keys, rowHeight));
  const legends = new THREE.Mesh(
    track(new THREE.PlaneGeometry(KEYBOARD_WIDTH, KEYBOARD_DEPTH)),
    track(
      new THREE.MeshBasicMaterial({
        map: legendTexture,
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
        toneMapped: false,
      }),
    ),
  );
  legends.rotation.x = -Math.PI / 2;
  legends.position.set(0, 0.174, -1.1);
  rig.add(legends);

  // Trackpad with a recessed outline.
  const trackpadGroove = new THREE.Mesh(
    track(new RoundedBoxGeometry(4.3, 0.02, 2.7, 4, 0.1)),
    track(new THREE.MeshStandardMaterial({ color: 0x686f77, metalness: 0.7, roughness: 0.48 })),
  );
  trackpadGroove.position.set(0, 0.051, 2.15);
  rig.add(trackpadGroove);
  const trackpad = new THREE.Mesh(
    track(new RoundedBoxGeometry(4.2, 0.025, 2.6, 4, 0.09)),
    deckMaterial,
  );
  trackpad.position.set(0, 0.061, 2.15);
  rig.add(trackpad);

  // Speaker perforations beside the keyboard.
  const grilleTexture = track(makeSpeakerGrille());
  const grilleMaterial = track(
    new THREE.MeshBasicMaterial({
      map: grilleTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    }),
  );
  [-1, 1].forEach((side) => {
    const grille = new THREE.Mesh(track(new THREE.PlaneGeometry(0.78, 3.7)), grilleMaterial);
    grille.rotation.x = -Math.PI / 2;
    grille.position.set(side * 5.05, 0.05, -1.1);
    rig.add(grille);
  });

  // Side ports.
  const portGeometry = track(new RoundedBoxGeometry(0.035, 0.15, 0.38, 2, 0.045));
  [-2.1, -1.2].forEach((z, i) => {
    const port = new THREE.Mesh(i === 0 ? portGeometry : portGeometry, darkMaterial);
    port.position.set(-WIDTH / 2 + 0.012, -0.21, z);
    rig.add(port);
  });
  const headphone = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.09, 0.09, 0.04, isMobile ? 12 : 20)),
    darkMaterial,
  );
  headphone.rotation.z = Math.PI / 2;
  headphone.position.set(WIDTH / 2 - 0.01, -0.21, -1.6);
  rig.add(headphone);

  // Lid: closed flat, opens to a 112 degree interior angle (68 degrees of travel).
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.185, -DEPTH / 2 + 0.12);
  rig.add(lidPivot);

  const lidShell = new THREE.Mesh(track(roundedSlab(WIDTH, DEPTH, 0.22, 0.52, 0.1, 24, isMobile)), aluminum);
  lidShell.name = "lid-shell";
  lidShell.position.set(0, 0.13, DEPTH / 2);
  lidPivot.add(lidShell);

  const lidEdge = new THREE.Mesh(
    track(roundedSlab(WIDTH - 0.06, DEPTH - 0.06, 0.04, 0.5, 0.012, 24, isMobile)),
    hingeMaterial,
  );
  lidEdge.position.set(0, 0.025, DEPTH / 2);
  lidPivot.add(lidEdge);

  const logoArt = makeLogo();
  const logoTexture = track(logoArt.texture);
  const logo = new THREE.Mesh(
    track(new THREE.PlaneGeometry(2.72, 1.36)),
    track(
      new THREE.MeshBasicMaterial({
        map: logoTexture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        opacity: 0.96,
      }),
    ),
  );
  logo.name = "lid-wordmark";
  logo.rotation.x = -Math.PI / 2;
  // The rig starts yawed 180 degrees, which lays the lid's top face toward the
  // camera with its local X axis reversed. Turn the wordmark in its own plane
  // so it reads the right way up in the opening shot.
  logo.rotation.z = Math.PI;
  logo.position.set(0, 0.243, DEPTH / 2);
  lidPivot.add(logo);

  // The wordmark is drawn before the webfont may have loaded; repaint it once
  // IBM Plex is available so the lid never keeps the fallback face.
  if (typeof document !== "undefined" && document.fonts?.ready) {
    document.fonts.ready.then(() => logoArt.redraw()).catch(() => undefined);
  }

  const bezel = new THREE.Mesh(
    track(roundedSlab(WIDTH - 0.1, DEPTH - 0.1, 0.03, 0.46, 0.012, 24, isMobile)),
    darkMaterial,
  );
  bezel.position.set(0, 0.008, DEPTH / 2);
  lidPivot.add(bezel);

  const displayTextureRef = { current: track(makeDisplay(isLight)) };
  // Same rounded silhouette as the bezel so the black glass corner tucks
  // inside the aluminium frame instead of squaring off past it.
  const screenGeometry = track(roundedPlane(WIDTH - 0.55, DEPTH - 0.5, 0.23));
  const display = new THREE.Mesh(
    screenGeometry,
    track(
      new THREE.MeshBasicMaterial({
        map: displayTextureRef.current,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
        // Anti-aliasing for the display texture
        side: THREE.FrontSide,
      }),
    ),
  );
  // Enable texture filtering for anti-aliasing on the display
  displayTextureRef.current.minFilter = THREE.LinearFilter;
  displayTextureRef.current.magFilter = THREE.LinearFilter;
  displayTextureRef.current.anisotropy = renderer.capabilities.getMaxAnisotropy();
  display.name = "display";
  display.rotation.x = Math.PI / 2;
  display.position.set(0, -0.018, DEPTH / 2);
  lidPivot.add(display);

  // Live clock: a transparent overlay sits in front of the screen so the
  // hands can tick without redrawing the whole 1400x980 wallpaper texture.
  const clock = makeClockOverlay(isMobile ? 2 : 8);
  const clockTexture = track(clock.texture);
  const clockMaterial = track(
    new THREE.MeshBasicMaterial({
      map: clockTexture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  const clockMesh = new THREE.Mesh(screenGeometry, clockMaterial);
  clockMesh.name = "clock-overlay";
  // Sits in front of the display, sharing its full surface so the
  // hand coordinates line up exactly with the dial drawn into the texture.
  clockMesh.position.set(0, 0, 0.012);
  display.add(clockMesh);

  const clockCtx = clock.ctx;
  let clockSeconds = 0;
  let clockTimestamp = Date.now();
  let lastClockDraw = -Infinity;
  const clockDrawInterval = isMobile ? 200 : 50;
  const drawClock = (timestamp: number, isLight = false): boolean => {
    if (timestamp - lastClockDraw < clockDrawInterval) return false;
    if (clockCtx) drawClockOverlay(clockCtx, timestamp, isLight);
    clockTexture.needsUpdate = true;
    clockSeconds = new Date(timestamp).getSeconds();
    clockTimestamp = timestamp;
    lastClockDraw = timestamp;
    return true;
  };
  drawClock(Date.now(), isLight);

  rig.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const material = child.material as THREE.Material | THREE.Material[];
    const transparent = Array.isArray(material)
      ? material.some((item) => item.transparent)
      : material.transparent;
    child.castShadow = !transparent;
    child.receiveShadow = true;
  });
  display.castShadow = false;

  // Studio table: a round walnut top with a dark pedestal, plus a soft pool of
  // light so the laptop reads as a product shot instead of a floating model.
  // Everything lives in one group whose origin is the table's top surface. The
  // group is re-positioned every frame so the top always meets the lowest point
  // of the MacBook chassis, even while the rig tumbles through 3D space.
  const tableRig = new THREE.Group();
  tableRig.name = "studio-table-rig";
  scene.add(tableRig);

  const woodTexture = track(makeWoodTexture());
  woodTexture.colorSpace = THREE.SRGBColorSpace;
  const tableTopMaterial = track(
    new THREE.MeshPhysicalMaterial({
      map: woodTexture,
      color: isLight ? 0xd5a96f : 0x241a14,
      roughness: 0.56,
      metalness: 0.02,
      clearcoat: 0.24,
      clearcoatRoughness: 0.52,
      envMapIntensity: 0.4,
    }),
  );
  const tableTop = new THREE.Mesh(track(new THREE.CircleGeometry(11, isMobile ? 48 : 96)), tableTopMaterial);
  tableTop.name = "studio-table";
  tableTop.rotation.x = -Math.PI / 2;
  tableTop.position.y = 0;
  tableTop.receiveShadow = true;
  tableRig.add(tableTop);

  const tableSideMaterial = track(
    new THREE.MeshStandardMaterial({
      color: isLight ? 0x8b5f3a : 0x241a14,
      roughness: 0.74,
      metalness: 0.03,
    }),
  );
  const tableEdge = new THREE.Mesh(
    track(new THREE.CylinderGeometry(11, 11, 0.5, isMobile ? 48 : 96, 1, true)),
    tableSideMaterial,
  );
  tableEdge.position.y = -0.25;
  tableEdge.receiveShadow = true;
  tableRig.add(tableEdge);

  const pedestal = new THREE.Mesh(
    track(new THREE.CylinderGeometry(2.2, 3.2, 2.8, isMobile ? 24 : 48)),
    tableSideMaterial,
  );
  pedestal.position.y = -1.65;
  pedestal.receiveShadow = true;
  tableRig.add(pedestal);

  const poolTexture = track(makeLightPool());
  const poolMaterial = track(
    new THREE.MeshBasicMaterial({
      map: poolTexture,
      transparent: true,
      depthWrite: false,
      opacity: isLight ? 0.18 : 0.38,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    }),
  );
  const pool = new THREE.Mesh(track(new THREE.PlaneGeometry(18, 18)), poolMaterial);
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.03;
  tableRig.add(pool);

  // Soft contact shadow that rides with the table, just above the wood.
  const shadowTexture = track(makeShadow(isLight));
  const shadowMaterial = track(
    new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.42,
      toneMapped: false,
    }),
  );
  const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(16, 12)), shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.06;
  tableRig.add(shadow);

  const debug: MacBookDebug = {
    progress: 0,
    lidDeg: 0,
    interiorDeg: 180,
    rotationDeg: [62, 0, 0],
    keyboardUp: [0, 1, 0],
    screenNormal: [0, 0, 1],
    logoFacing: 1,
    intro: 0,
    introScale: 1,
    laptop: true,
    zoom: 0,
    cameraDistance: 0,
    clockSeconds: 0,
    clockTimestamp: Date.now(),
    tableY: -0.5,
    tableGap: 0,
  };

  const worldQuaternion = new THREE.Quaternion();
  const normal = new THREE.Vector3();
  const logoPosition = new THREE.Vector3();
  const toCamera = new THREE.Vector3();
  const screenCenter = new THREE.Vector3();
  const clockCenter = new THREE.Vector3();
  const logoCenter = new THREE.Vector3();
  const screenNormalVector = new THREE.Vector3();
  const basePosition = new THREE.Vector3();
  const baseTarget = new THREE.Vector3();
  const closePosition = new THREE.Vector3();
  const cameraTarget = new THREE.Vector3();
  const chassisBounds = new THREE.Box3();
  let aspect = 1;
  let lockedTargetScale = 0;
  let introTargetScaleLocked = false;
  let externalIntroProgress = 0;

  const setIntroProgress = (progress: number) => {
    externalIntroProgress = clamp01(progress);
    if (onIntroProgress) onIntroProgress(externalIntroProgress);
  };

  function apply(progress: number) {
    const t = clamp01(progress);
    // Portrait/mobile and laptop rides are split by the monitor's aspect
    // ratio, not its width: a wide short window is still a laptop.
    const laptop = laptopViewport();
    // On laptops the ride opens with a short, smooth zoom from the framed
    // opening shot to a close product shot covering about 60% of the page.
    // The spin then picks up where the old timeline began. Portrait/mobile
    // keeps the original single-stage opening.
    const intro = laptop && !reducedMotion ? smoothstep(clamp01(t / INTRO_END)) : 0;
    // Use external intro progress for MacBook upward translation during intro phase
    const introTranslateProgress = externalIntroProgress > 0 ? externalIntroProgress : intro;
    const spinStart = laptop ? INTRO_END : 0;
    // Finish the product-shot turn and lid open while there is still stage
    // runway left for the display dive.
    const spin = easeInOutCubic(clamp01((t - spinStart) / (OPEN_END - spinStart)));
    const zoom = reducedMotion
      ? 0
      : smoothstep(clamp01((t - OPEN_END) / (ZOOM_END - OPEN_END)));

    // Reset the locked intro scale when scrolling back before the intro phase.
    if (t < INTRO_END * 0.5) {
      introTargetScaleLocked = false;
      lockedTargetScale = 0;
    }

    // One continuous product reveal: a 180 degree turntable spin while the
    // lid opens to 112 degrees, both finishing together. The laptop starts
    // facing away and swings round to the viewer as the screen comes up.
    const rx = 62 - 62 * spin;
    const ry = -180 + 180 * spin;
    const rz = 0;
    rig.rotation.set(
      THREE.MathUtils.degToRad(rx),
      THREE.MathUtils.degToRad(ry),
      THREE.MathUtils.degToRad(rz),
    );
    // During intro phase (0 to INTRO_END): translate MacBook upward to center vertically
    // Starting position: x=0, y=-0.8, z=0 (well below center, near bottom of viewport)
    // End position: x=0, y=0, z=0 (vertically centered on screen)
    const introProgress = Math.min(introTranslateProgress, 1);
    rig.position.x = 0;
    rig.position.y = -0.8 + 0.8 * introProgress; // -0.8 → 0 (strong upward movement)
    rig.position.z = 0;
    
    // During spin phase, add the spin-based vertical rise
    rig.position.y += 0.12 * spin;

    // Cover follows the same eased turn, so the lid opens through the whole
    // spin rather than waiting for it to settle.
    const lidDeg = FINAL_LID_ANGLE * spin;
    lidPivot.rotation.x = THREE.MathUtils.degToRad(lidDeg);
    display.visible = spin > 0.04;
    shadowMaterial.opacity = 0.42 * smoothstep(clamp01(t * 1.6)) * (1 - zoom * 0.75);

    rig.updateMatrixWorld(true);

    // Anchor the table to the underside of the chassis. The chassis tumbles
    // around the rig origin, so its lowest world-space point moves with every
    // rotation; keep the table top just below that point (and follow its
    // horizontal footprint) instead of leaving it at a fixed world height.
    // Table stays with MacBook - no vertical offset during zoom.
    const chassisBox = base.geometry.boundingBox;
    if (chassisBox) {
      chassisBounds.copy(chassisBox).applyMatrix4(base.matrixWorld);
      debug.tableY = chassisBounds.min.y - 0.02;
      debug.tableGap = chassisBounds.min.y - debug.tableY;
      tableRig.position.set(
        (chassisBounds.min.x + chassisBounds.max.x) * 0.5,
        debug.tableY,
        (chassisBounds.min.z + chassisBounds.max.z) * 0.5,
      );
      // Table stays visible throughout all phases, following the MacBook
      tableRig.visible = true;
      // Fade out table during Phase 3 (zoom) to avoid black bar at bottom
      if (t >= OPEN_END && t < ZOOM_END) {
        const tableFadeProgress = smoothstep(clamp01((t - OPEN_END) / (ZOOM_END - OPEN_END)));
        // Fade out table materials
        tableTopMaterial.opacity = 1 - tableFadeProgress;
        tableTopMaterial.transparent = tableFadeProgress > 0;
        tableSideMaterial.opacity = 1 - tableFadeProgress;
        tableSideMaterial.transparent = tableFadeProgress > 0;
        // Also fade pool and shadow
        poolMaterial.opacity = 0.38 * (1 - tableFadeProgress);
        shadowMaterial.opacity = 0.42 * (1 - tableFadeProgress);
      } else if (t < OPEN_END) {
        // Ensure materials are fully opaque before Phase 3
        tableTopMaterial.opacity = 1;
        tableTopMaterial.transparent = false;
        tableSideMaterial.opacity = 1;
        tableSideMaterial.transparent = false;
        poolMaterial.opacity = 0.38;
        shadowMaterial.opacity = 0.42;
      }
    }

    rig.getWorldQuaternion(worldQuaternion);
    normal.set(0, 1, 0).applyQuaternion(worldQuaternion).normalize();
    const keyboardUp: [number, number, number] = [normal.x, normal.y, normal.z];

    lidPivot.getWorldQuaternion(worldQuaternion);
    normal.set(0, -1, 0).applyQuaternion(worldQuaternion).normalize();
    const screenNormal: [number, number, number] = [normal.x, normal.y, normal.z];
    screenNormalVector.copy(normal);
    screenCenter.set(0, -0.009, DEPTH / 2);
    lidPivot.localToWorld(screenCenter);

    // Compute clock face center in world coordinates for precise camera targeting
    // Clock is at V=448/980 ≈ 45.7% from top in texture, not centered vertically
    // Display geometry: (WIDTH - 0.55) x (DEPTH - 0.5), rotated PI/2 around X
    // Clock local Y in ShapeGeometry space: (448/980 - 0.5) * (DEPTH - 0.5)
    // In lidPivot local: (0, display.position.y, display.position.z - CLOCK_LOCAL_Y)
    clockCenter.set(0, -0.018, DEPTH / 2 - CLOCK_LOCAL_Y);
    lidPivot.localToWorld(clockCenter);

    // Compute logo center (Timmy Cheng logo on lid) for intro phase centering
    // Logo is at (0, 0.243, DEPTH / 2) in lidPivot local space
    logoCenter.set(0, 0.243, DEPTH / 2);
    lidPivot.localToWorld(logoCenter);

    // Product-shot framing: rise and pull back while the lid opens, then dolly
    // into the display once the laptop has settled into its final pose.
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const tanHalfFov = Math.tan(halfFov);
    const fitHalfHeight = 5.4 + 2.8 * spin;
    const viewDistance = Math.max(
      7.8 / (tanHalfFov * aspect),
      fitHalfHeight / tanHalfFov,
    );
    const elevation = THREE.MathUtils.degToRad(19 + 7 * spin);

    // Compute closeDistance so the monitor fits the user's viewport cleanly:
    // - On landscape viewports, fit the screen panel edge-to-edge while keeping
    //   the clock dial and digital readout comfortably inside the frame.
    // - On portrait viewports, frame wide enough for the full clock dial.
    const screenMeshWidth = WIDTH - 0.55;
    const screenMeshHeight = DEPTH - 0.5;
    const dHeight = screenMeshHeight / 2 / tanHalfFov;
    const dWidth = screenMeshWidth / 2 / (tanHalfFov * aspect);
    const closeDistance =
      aspect >= 1
        ? Math.min(dHeight * 1.06, dWidth * 1.02)
        : Math.max(dHeight * 1.04, 6.6 / 2 / (tanHalfFov * aspect));
    // Use clockCenter for camera position during zoom so the clock stays centered
    closePosition.copy(clockCenter).addScaledVector(screenNormalVector, closeDistance);

    // Lightweight bounding-sphere distance (avoids per-frame scene graph traversal)
    const sceneRadius = 7.4 + 1.1 * spin;
    const verticalDistance = (sceneRadius * 1.35) / Math.sin(halfFov);
    const horizontalDistance = (sceneRadius * 1.35) / Math.sin(halfFov * aspect);
    const minCameraDistance = Math.max(verticalDistance, horizontalDistance);

    // Camera position with dynamic fit - aim higher at spin=0 so the MacBook
    // sits lower in the viewport, clear of the hero copy above it.
    const cameraDistance = Math.max(viewDistance, minCameraDistance);
    const startTargetY = laptop ? 5.0 : 8.3; // Moved lower to clear "Scroll" text
    const endTargetY = 3.05;
    basePosition.set(0, Math.sin(elevation) * cameraDistance, Math.cos(elevation) * cameraDistance);
    
    // Camera target with smooth phase transitions
    // Phase 1 (0 to INTRO_END): Fixed at startTargetY (no introRise in target)
    // Phase 2 (INTRO_END to OPEN_END): Track logoCenter in 3D for smooth camera following
    // Phase 3 (OPEN_END to ZOOM_END): Smooth transition from logoCenter to computed baseTargetY
    
    // Compute baseTargetY for zoom phase
    const introRise = 1.8 * Math.min(introTranslateProgress, 1);
    const baseTargetY = startTargetY + (endTargetY - startTargetY) * spin + introRise;
    
    if (t < INTRO_END) {
      // Phase 1: Intro zoom - fixed target at startTargetY (no introRise)
      baseTarget.set(0, startTargetY, 0);
    } else if (t <= OPEN_END) {
      // Phase 2: Spin - track logoCenter in 3D for smooth camera following
      baseTarget.copy(logoCenter);
    } else {
      // Phase 3: Zoom - smooth transition from logoCenter to computed baseTargetY
      // Use zoom progress to smoothly transition baseTarget from logoCenter to (0, baseTargetY, 0)
      const zoomProgress = smoothstep(clamp01((t - OPEN_END) / (ZOOM_END - OPEN_END)));
      const targetBaseTarget = new THREE.Vector3(0, baseTargetY, 0);
      baseTarget.lerpVectors(logoCenter, targetBaseTarget, zoomProgress);
    }

    // Smoothly dolly from base framing into the center of the monitor screen (clock center)
    camera.position.lerpVectors(basePosition, closePosition, zoom);

    // Camera targeting with smooth phase transitions:
    // Phase 1 (0 to INTRO_END): Fixed at baseTarget (startTargetY, no steering)
    // Phase 2 (INTRO_END to OPEN_END): Track logoCenter in 3D
    // Phase 3 (OPEN_END to ZOOM_END): Smooth transition from logoCenter to clockCenter
    let cameraTargetProgress: number;
    let targetPoint: THREE.Vector3;

    if (t < INTRO_END) {
      // Phase 1: Intro zoom - NO steering at start, smooth transition to logoCenter at end
      // baseTarget at this phase = (0, startTargetY, 0)
      // At INTRO_END, we want to be at logoCenter, so interpolate
      const introEndProgress = smoothstep(clamp01(t / INTRO_END));
      cameraTargetProgress = introEndProgress;
      targetPoint = logoCenter;
    } else if (t < OPEN_END) {
      // Phase 2: Spin - track logoCenter in 3D
      cameraTargetProgress = 1;
      targetPoint = logoCenter;
    } else if (t < ZOOM_END) {
      // Phase 3: Final zoom - smooth transition from logoCenter to clockCenter
      cameraTargetProgress = smoothstep(clamp01((t - OPEN_END) / (ZOOM_END - OPEN_END)));
      targetPoint = clockCenter;
    } else {
      // Past zoom end - stay at clock center
      cameraTargetProgress = 1;
      targetPoint = clockCenter;
    }

    // Interpolate camera target from baseTarget to the target point
    // At Phase 2 start (INTRO_END): baseTarget = logoCenter (set above), so lerp(logoCenter, logoCenter, 1) = logoCenter ✓
    // At Phase 3 start (OPEN_END): baseTarget = logoCenter (copied during spin), lerp(logoCenter, clockCenter, 0) = logoCenter ✓
    cameraTarget.lerpVectors(baseTarget, targetPoint, cameraTargetProgress);
    camera.lookAt(cameraTarget);

    // Ensure smooth camera position transition at OPEN_END
    // At zoom start, camera position should match the base framing
    if (t >= OPEN_END && zoom < 0.01) {
      camera.position.copy(basePosition);
    }

    // Laptop intro: the camera holds the opening framing while the canvas is
    // scaled up until the closed MacBook covers about 60% of the page width.
    // The extra scale eases in during the intro (0–0.16), then eases back out
    // through the spin (0.16–0.62), so the turntable reveal lands on the same
    // framing as before. The canvas is scaled (not cropped) so no hard edge
    // cuts the lid as it grows.
    const introWeight = intro * (1 - spin);
    let introScale = 1;
    if (introWeight > 0.001 && zoom <= 0.001) {
      // Measure the laptop's projected width at the START of the intro (first
      // frame where intro > 0) and lock it. The initial pose is fixed
      // (rx=62, ry=-180), so this gives a stable target for the entire
      // ease-in + ease-out arc.
      if (!introTargetScaleLocked && intro > 0) {
        let minX = Infinity;
        let maxX = -Infinity;
        const corner = new THREE.Vector3();
        for (let ix = 0; ix < 2; ix += 1) {
          for (let iy = 0; iy < 2; iy += 1) {
            for (let iz = 0; iz < 2; iz += 1) {
              corner
                .set(
                  ix ? chassisBounds.max.x : chassisBounds.min.x,
                  iy ? chassisBounds.max.y : chassisBounds.min.y,
                  iz ? chassisBounds.max.z : chassisBounds.min.z,
                )
                .project(camera);
              minX = Math.min(minX, corner.x);
              maxX = Math.max(maxX, corner.x);
            }
          }
        }
        const projectedWidth = (maxX - minX) * 0.5 * host.clientWidth;
        const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
        lockedTargetScale = Math.min(
          2.6,
          Math.max(1, (INTRO_COVERAGE * viewportWidth) / Math.max(1, projectedWidth)),
        );
        introTargetScaleLocked = true;
      }
      const targetScale = lockedTargetScale > 0 ? lockedTargetScale : 1;
      introScale = 1 + (targetScale - 1) * introWeight;
    }

    // The WebGL canvas lives in the product-shot box above. During the final
    // zoom, grow that canvas around the viewport centre until it covers the
    // whole screen — this is what turns the display into a true full-bleed
    // takeover instead of merely filling its small layout box.
    //
    // The stage stays pinned through this range, so the transform is computed
    // from the live layout rect every frame. The crossfade back to the page
    // (and the canvas opacity) is owned by MacBook.tsx; here we only keep the
    // canvas covering the viewport while the zoom is applied.
    if (!reducedMotion && !isMobile) {
      if (zoom <= 0.001 && introScale > 1.0005) {
        host.style.transform = `scale(${introScale.toFixed(4)})`;
        const targetRatio = Math.min(2.5, basePixelRatio * introScale);
        if (Math.abs(targetRatio - pixelRatio) > 0.01) {
          pixelRatio = targetRatio;
          renderer.setPixelRatio(pixelRatio);
        }
      } else {
        if (host.style.transform) host.style.transform = "";
        if (Math.abs(pixelRatio - basePixelRatio) > 0.01) {
          pixelRatio = basePixelRatio;
          renderer.setPixelRatio(pixelRatio);
        }
      }
    }

    // The lid exterior normal is +Y in lid space; use the lid pivot (not the
    // logo plane's own -90 degree turn) so the facing test is unambiguous.
    lidPivot.getWorldQuaternion(worldQuaternion);
    normal.set(0, 1, 0).applyQuaternion(worldQuaternion).normalize();
    logo.getWorldPosition(logoPosition);
    toCamera.copy(camera.position).sub(logoPosition).normalize();

    debug.progress = t;
    debug.lidDeg = lidDeg;
    debug.interiorDeg = 180 + lidDeg;
    debug.rotationDeg = [rx, ry, rz];
    debug.keyboardUp = keyboardUp;
    debug.screenNormal = screenNormal;
    debug.logoFacing = normal.dot(toCamera);
    debug.intro = intro;
    debug.introScale = introScale;
    debug.laptop = laptop;
    debug.zoom = zoom;
    debug.cameraDistance = camera.position.distanceTo(screenCenter);
    debug.clockSeconds = clockSeconds;
    debug.clockTimestamp = clockTimestamp;
  }

  function resize() {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    aspect = width / height;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    apply(debug.progress);
    renderer.render(scene, camera);
  }

  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  apply(reducedMotion ? 1 : 0);
  renderer.render(scene, camera);

  let target = reducedMotion ? 1 : 0;
  let current = target;
  let last = performance.now();
  let lastRender = -Infinity;
  let frame = 0;
  let clockTimer = 0;
  let needsInitialRender = true;

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    // Remove frame interval throttling - let requestAnimationFrame run at native refresh rate
    // Quality optimizations (reduced geometry, simpler materials) ensure 60fps on mobile
    const delta = Math.min((now - last) / 1000, 0.2);
    last = now;

    const prev = current;
    const isMoving = Math.abs(target - current) >= 0.0005;
    if (isMoving) {
      current += (target - current) * (1 - Math.exp(-delta * 7));
      if (Math.abs(target - current) < 0.0005) current = target;
    }

    const hidden = target >= 0.999 && current >= 0.999;
    const clockUpdated = !hidden && drawClock(Date.now(), isLight);
    const poseChanged = isMoving || Math.abs(current - prev) > 0 || needsInitialRender;

    if (poseChanged) {
      apply(current);
      onProgress?.(current);
      needsInitialRender = false;
    }

    if (!hidden && (poseChanged || clockUpdated)) {
      lastRender = now;
      renderer.render(scene, camera);
    }
  }

  if (!reducedMotion) {
    frame = requestAnimationFrame(tick);
  }
  // Drive the wall-clock hands from a timer as well as rAF: the clock keeps
  // ticking even if the tab throttles animation frames, and reduced-motion
  // visitors still get a live clock while the tumble stays static.
  clockTimer = window.setInterval(() => {
    drawClock(Date.now(), isLight);
    if (reducedMotion) {
      apply(current);
      renderer.render(scene, camera);
    }
  }, 200);

  const globalTarget = window as unknown as Record<string, unknown>;
  globalTarget.__macbookScene = {
    renderer,
    camera,
    rig,
    lidPivot,
    scene,
    debug,
    displayTexture: displayTextureRef.current,
    clockCanvas: clock.canvas,
    tableTop,
    tableRig,
    base,
  };

  return {
    renderer,
    debug,
    displayTexture: displayTextureRef.current,
    clockCanvas: clock.canvas,
    scene,
    setTheme: (newIsLight: boolean) => {
      if (newIsLight === isLight) return;
      isLight = newIsLight;

      // Apply theme changes to the complete model, not just the screen texture.
      // This stays independent of scroll progress and can be applied safely
      // while the intro/spin/zoom animation is active.
      aluminum.color.setHex(isLight ? 0xd5d8dc : 0x5f676f);
      deckMaterial.color.setHex(isLight ? 0xc6cbd0 : 0x4f5660);
      keyMaterial.color.setHex(isLight ? 0x30343a : 0x202328);
      darkMaterial.color.setHex(isLight ? 0x111315 : 0x0a0b0d);
      tableTopMaterial.color.setHex(isLight ? 0xd5a96f : 0x241a14);
      tableSideMaterial.color.setHex(isLight ? 0x8b5f3a : 0x241a14);
      poolMaterial.opacity = isLight ? 0.18 : 0.38;
      scene.environmentIntensity = isLight ? 0.15 : 0.22;

      // Create new display texture with updated theme
      const newDisplayTexture = makeDisplay(isLight);
      newDisplayTexture.needsUpdate = true;
      // Apply anti-aliasing settings to the new texture
      newDisplayTexture.minFilter = THREE.LinearFilter;
      newDisplayTexture.magFilter = THREE.LinearFilter;
      newDisplayTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      // Dispose old texture
      displayTextureRef.current.dispose();
      // Update display material
      const displayMesh = scene.getObjectByName("display") as THREE.Mesh;
      if (displayMesh && displayMesh.material) {
        const material = displayMesh.material as THREE.MeshBasicMaterial;
        material.map = newDisplayTexture;
        material.needsUpdate = true;
      }
      // Update the returned displayTexture reference (using a mutable container)
      displayTextureRef.current = newDisplayTexture;
      // Force a render to ensure the new texture is displayed
      renderer.render(scene, camera);
      // Update clock overlay for new theme
      if (clockCtx) {
        drawClockOverlay(clockCtx, Date.now(), isLight);
        clockTexture.needsUpdate = true;
      }
      // Update shadow texture for new theme
      const newShadowTexture = makeShadow(isLight);
      newShadowTexture.needsUpdate = true;
      shadowTexture.dispose();
      shadowMaterial.map = newShadowTexture;
      shadowMaterial.needsUpdate = true;

      // Reapply the current animation pose immediately. This prevents an
      // active scroll journey from retaining the previous frame's theme.
      apply(current);
      renderer.render(scene, camera);
    },
    setProgress: (progress: number) => {
      target = clamp01(progress);
      if (reducedMotion) {
        current = target;
        apply(target);
        renderer.render(scene, camera);
      }
    },
    setIntroProgress: (progress: number) => {
      externalIntroProgress = clamp01(progress);
    },
    dispose: () => {
      cancelAnimationFrame(frame);
      window.clearInterval(clockTimer);
      observer.disconnect();
      if (globalTarget.__macbookScene) delete globalTarget.__macbookScene;
      disposables.forEach((item) => item.dispose());
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    },
  };
}
