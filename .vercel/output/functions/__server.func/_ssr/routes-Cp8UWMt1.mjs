import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CodeXml, i as Cpu, n as Sun, o as CircuitBoard, r as Moon, s as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as resetScrollToTop, i as onThemeChange, n as cycleTheme, o as resetScrollToTopIfIdle, r as isDarkNow } from "./router-I3uy6g_k.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { A as Vector3, C as PointLight, D as Scene, E as SRGBColorSpace, O as Shape, S as PlaneGeometry, T as RepeatWrapping, _ as MeshBasicMaterial, a as AmbientLight, b as Object3D, c as CircleGeometry, d as ExtrudeGeometry, f as Group, g as Mesh, h as MathUtils, i as WebGLRenderer, k as ShapeGeometry, l as CylinderGeometry, m as LinearFilter, n as RoomEnvironment, o as Box3, p as InstancedMesh, r as PMREMGenerator, s as CanvasTexture, t as RoundedBoxGeometry, u as DirectionalLight, v as MeshPhysicalMaterial, w as Quaternion, x as PerspectiveCamera, y as MeshStandardMaterial } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cp8UWMt1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var githubProfile = "https://github.com/T1mmy-Cheng";
/**
* Append an object to add a project. Use status "upcoming" until a repo exists,
* then set `repo` to the public URL.
*/
var projects = [
	{
		id: "analog-time",
		title: "Analog Time App",
		status: "featured",
		meta: "v3.1 · 2025–2026",
		summary: "Desktop analog clock with a countdown, a lap stopwatch, and a world clock.",
		overview: "A PySide6 application with a smooth analog face beside a precise digital readout. It combines a countdown timer, a stopwatch that records laps, and a world clock that detects the local timezone — Hong Kong included — and can show time anywhere else. Light and dark themes follow the system setting.",
		highlights: [
			"Smooth-motion analog dial next to a clear digital time",
			"Countdown, lap stopwatch, and a timezone-aware world clock",
			"Light and dark themes that follow the system preference"
		],
		stack: [
			"Python 3.13",
			"PySide6",
			"pytz",
			"darkdetect",
			"PyInstaller"
		],
		repo: "https://github.com/T1mmy-Cheng/Timer-with-Clock-made-by-python",
		profile: githubProfile
	},
	{
		id: "global-flight-simulator",
		title: "Global Flight Simulator",
		status: "featured",
		meta: "v1.0 · 2026–2027",
		summary: "A web-based global flight simulator with realistic flight physics, global terrain, and multiplayer support.",
		overview: "A browser-based flight simulator built with Three.js and WebGL, featuring realistic flight physics, global terrain rendering using real-world elevation data, dynamic weather systems, and multiplayer support. Built with React, Three.js, and WebGL for high-performance rendering in the browser.",
		highlights: [
			"Realistic flight physics with accurate aerodynamics",
			"Global terrain using real-world elevation data (SRTM/ASTER)",
			"Dynamic weather system with clouds, wind, and turbulence",
			"Multiplayer support with real-time position sync",
			"Runs entirely in the browser with WebGL2"
		],
		stack: [
			"TypeScript",
			"React 19",
			"Three.js r168",
			"WebGL2",
			"Vite"
		],
		repo: "https://github.com/T1mmy-Cheng/Global-Flight-Simulator",
		liveUrl: "https://global-flight-simulator.vercel.app"
	},
	{
		id: "monty-hall",
		title: "Monty Hall",
		status: "shipped",
		meta: "2026 · Solo",
		summary: "A desktop simulation of the Monty Hall problem that tracks stick and switch win rates.",
		highlights: [
			"Choose a door, then stick or switch after the host reveals one",
			"Overall, stick, and switch win rates update as you play",
			"Decisions are kept locally between sessions"
		],
		stack: ["Python", "PySide6"],
		repo: "https://github.com/T1mmy-Cheng/Monty-Hall-Game-by-Python"
	},
	{
		id: "cityu-ur",
		title: "CityU UR",
		status: "upcoming",
		meta: "2026-2027 · Underwater Robotics",
		summary: "Underwater robotics systems and vehicle electronics with CityU UR. This project will be updated as work progresses.",
		highlights: ["Power distribution, sensing, and control hardware for underwater vehicles", "Project details and documentation will be updated soon"],
		stack: [
			"Underwater Robotics",
			"Embedded Systems",
			"Hardware"
		]
	}
];
var statusLabel = {
	featured: "Featured",
	shipped: "Shipped",
	upcoming: "Upcoming"
};
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Reveal({ children, className, delay = 0 }) {
	const ref = (0, import_react.useRef)(null);
	const [shown, setShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setShown(true);
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry?.isIntersecting) return;
			setShown(true);
			observer.disconnect();
		}, {
			threshold: .18,
			rootMargin: "0px 0px -8% 0px"
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: cn("reveal", shown && "is-in", className),
		style: delay ? { transitionDelay: `${delay}ms` } : void 0,
		children
	});
}
var interests = [
	{
		title: "Electrical engineering",
		body: "Circuits, signals, and how a design behaves once it leaves the schematic.",
		icon: Cpu
	},
	{
		title: "Hardware and robotics",
		body: "Vehicle electronics and the underwater systems we work on with CityU UR.",
		icon: CircuitBoard
	},
	{
		title: "Software",
		body: "Desktop tools and the interfaces that make hardware usable day to day.",
		icon: CodeXml
	}
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "scroll-mt-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title text-fg",
						children: "About"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-xs text-subtle",
						children: "01"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 60,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-xl space-y-5 text-base leading-normal text-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I am an electrical engineering undergraduate at City University of Hong Kong, and a junior member of CityU\xA0UR. The team builds underwater robots, so the work is as much about power, sensing, and control in the water as it is about what is drawn on a bench." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Alongside that I write software. The Analog Time App is a desktop clock and timing suite — analog face, digital precision, and tools I actually use. Source for that, and for smaller experiments, is on GitHub." })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 120,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "border-y border-line",
							children: interests.map((interest) => {
								const Icon = interest.icon;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 border-b border-line py-5 last:border-b-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "mt-0.5 size-5 text-accent",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-medium text-fg",
										children: interest.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm leading-normal text-muted",
										children: interest.body
									})] })]
								}, interest.title);
							})
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs text-accent",
								children: "GitHub"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-mono text-base text-fg",
								children: "github.com/T1mmy-Cheng"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: "Profile, repositories, and project source."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: githubProfile,
							target: "_blank",
							rel: "noreferrer noopener",
							className: "press primary-action w-full sm:w-auto",
							children: ["Open GitHub", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
								className: "size-4",
								"aria-hidden": "true"
							})]
						})]
					})
				})
			]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium text-fg",
					children: "Tim Yau Cheng"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Electrical Engineering · City University of Hong Kong"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Junior member, CityU UR"
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 text-sm md:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: githubProfile,
					target: "_blank",
					rel: "noreferrer noopener",
					className: "text-muted transition-colors duration-150 hover:text-fg",
					children: "github.com/T1mmy-Cheng"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs text-subtle",
					children: ["© ", (/* @__PURE__ */ new Date()).getFullYear()]
				})]
			})]
		})
	});
}
var WIDTH = 12;
var DEPTH = 8.5;
var BASE_HEIGHT = .5;
var KEYBOARD_WIDTH = 8.6;
var KEYBOARD_DEPTH = 4;
var KEY_GAP = .07;
var FINAL_LID_ANGLE = -68;
var KEY_ROWS = [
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
		["del"]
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
		["⌫", 1.6]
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
		["\\"]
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
		["↵", 1.6]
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
		["shift", 2.2]
	],
	[
		["ctrl"],
		["opt"],
		["cmd"],
		["", 3.4],
		["cmd"],
		["opt"],
		["←"],
		["↓"],
		["→"]
	]
];
var LOGO_FONT_STACK = "italic 400 232px \"Didot\", \"Bodoni 72\", Georgia, \"Times New Roman\", serif";
/** Monitor aspect ratio (w/h) at or above which the laptop ride is used. */
var LAPTOP_ASPECT = 1.25;
/** Scroll fraction spent on the laptop intro zoom before the spin begins. */
var INTRO_END$1 = .22;
/** Scroll fraction where the MacBook finishes opening and spinning. */
var OPEN_END$1 = .5;
/** Scroll fraction where the monitor finishes zooming in to fit the viewport. */
var ZOOM_END = .72;
/** Chassis-bbox width target; calibrated so the closed lid lands near 60% of the page. */
var INTRO_COVERAGE = .67;
function clamp01(value) {
	return Math.min(1, Math.max(0, value));
}
function smoothstep(value) {
	const t = clamp01(value);
	return t * t * (3 - 2 * t);
}
function easeInOutCubic(value) {
	const t = clamp01(value);
	return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
/** True for landscape monitors/laptops; phones and portrait tablets opt out. */
function laptopViewport() {
	if (typeof window === "undefined") return true;
	return Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight) >= LAPTOP_ASPECT;
}
function roundedRect(ctx, x, y, w, h, r) {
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
function roundedPlane(width, height, radius, curveSegments = 12) {
	const hw = width / 2;
	const hh = height / 2;
	const r = Math.max(.001, Math.min(radius, hw, hh));
	const shape = new Shape();
	shape.moveTo(-hw + r, -hh);
	shape.lineTo(hw - r, -hh);
	shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
	shape.lineTo(hw, hh - r);
	shape.quadraticCurveTo(hw, hh, hw - r, hh);
	shape.lineTo(-hw + r, hh);
	shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
	shape.lineTo(-hw, -hh + r);
	shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
	const geometry = new ShapeGeometry(shape, curveSegments);
	const position = geometry.getAttribute("position");
	const uv = geometry.getAttribute("uv");
	for (let i = 0; i < position.count; i += 1) uv.setXY(i, (position.getX(i) + hw) / width, (position.getY(i) + hh) / height);
	uv.needsUpdate = true;
	geometry.computeVertexNormals();
	return geometry;
}
function makeTexture(width, height, draw, flipY = true) {
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (ctx) draw(ctx);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.flipY = flipY;
	texture.anisotropy = 8;
	return texture;
}
/**
* Center a string glyph by glyph so it can carry the generous tracking the
* wordmark needs (canvas letterSpacing is not available everywhere).
*/
function drawTrackedText(ctx, text, cx, cy, tracking) {
	const chars = Array.from(text);
	const widths = chars.map((char) => ctx.measureText(char).width);
	let x = cx - (widths.reduce((sum, width) => sum + width, 0) + tracking * (chars.length - 1)) / 2;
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
function drawLogotype(ctx) {
	const width = 1024;
	ctx.clearRect(0, 0, width, 512);
	ctx.textBaseline = "middle";
	const ink = ctx.createLinearGradient(0, 90, 0, 460);
	ink.addColorStop(0, "rgba(148,156,166,0.96)");
	ink.addColorStop(.24, "rgba(58,64,72,0.97)");
	ink.addColorStop(.56, "rgba(26,29,34,0.98)");
	ink.addColorStop(.86, "rgba(16,18,22,0.98)");
	ink.addColorStop(1, "rgba(96,104,114,0.94)");
	const engrave = (text, cx, cy, tracking) => {
		ctx.save();
		ctx.font = LOGO_FONT_STACK;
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
	engrave("Timmy", width / 2 - 18, 160, 0);
	engrave("Cheng", 538, 356, 0);
	const swash = ctx.createLinearGradient(266, 0, 790, 0);
	swash.addColorStop(0, "rgba(96,104,114,0)");
	swash.addColorStop(.18, "rgba(74,81,90,0.62)");
	swash.addColorStop(.72, "rgba(88,96,106,0.66)");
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
			ctx.strokeStyle = `rgba(${shade},${shade},${shade},${.05 + Math.random() * .12})`;
			ctx.lineWidth = Math.random() > .85 ? 1.4 : .6;
			ctx.beginPath();
			ctx.moveTo(x, y);
			ctx.lineTo(x + length, y);
			ctx.stroke();
		}
	}
	const texture = new CanvasTexture(canvas);
	texture.wrapS = RepeatWrapping;
	texture.wrapT = RepeatWrapping;
	texture.repeat.set(2.5, 2);
	texture.colorSpace = "";
	return texture;
}
function makeSpeakerGrille() {
	return makeTexture(160, 560, (ctx) => {
		ctx.clearRect(0, 0, 160, 560);
		ctx.fillStyle = "rgba(14,16,19,0.78)";
		for (let y = 16; y < 548; y += 12) for (let x = 12; x < 150; x += 12) {
			ctx.beginPath();
			ctx.arc(x, y, 2.1, 0, Math.PI * 2);
			ctx.fill();
		}
	});
}
function makeShadow(isLight = false) {
	return makeTexture(256, 256, (ctx) => {
		const shadowColor = isLight ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.82)";
		const midColor = isLight ? "rgba(0,0,0,0.15)" : "rgba(0,0,0,0.34)";
		const gradient = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
		gradient.addColorStop(0, shadowColor);
		gradient.addColorStop(.55, midColor);
		gradient.addColorStop(1, "rgba(0,0,0,0)");
		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, 256, 256);
	});
}
function makeWoodTexture() {
	return makeTexture(1024, 1024, (ctx) => {
		const base = ctx.createLinearGradient(0, 0, 0, 1024);
		base.addColorStop(0, "#3a2c23");
		base.addColorStop(.5, "#2c211a");
		base.addColorStop(1, "#1d1611");
		ctx.fillStyle = base;
		ctx.fillRect(0, 0, 1024, 1024);
		for (let i = 0; i < 150; i++) {
			const y = i / 150 * 1024 + (Math.random() - .5) * 8;
			const amp = 6 + Math.random() * 22;
			const phase = Math.random() * Math.PI * 2;
			const light = 120 + Math.floor(Math.random() * 90);
			ctx.strokeStyle = `rgba(${light},${light - 18},${light - 40},${.03 + Math.random() * .08})`;
			ctx.lineWidth = Math.random() > .8 ? 2.4 : 1.1;
			ctx.beginPath();
			for (let x = 0; x <= 1024; x += 16) {
				const wave = Math.sin(x / 1024 * Math.PI * 3 + phase) * amp;
				if (x === 0) ctx.moveTo(x, y + wave);
				else ctx.lineTo(x, y + wave);
			}
			ctx.stroke();
		}
		for (let i = 0; i < 4; i++) {
			const cx = 140 + Math.random() * 744;
			const cy = 160 + Math.random() * 704;
			for (let ring = 0; ring < 4; ring++) {
				ctx.beginPath();
				ctx.ellipse(cx, cy, 20 + ring * 11, 8 + ring * 5, Math.random() * .4, 0, Math.PI * 2);
				ctx.strokeStyle = `rgba(18,12,8,${.22 - ring * .04})`;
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
		gradient.addColorStop(.45, "rgba(255,226,184,0.12)");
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
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.flipY = true;
	texture.anisotropy = 8;
	const redraw = () => {
		if (ctx) drawLogotype(ctx);
		texture.needsUpdate = true;
	};
	return {
		texture,
		redraw
	};
}
/**
* A slab with a rounded plan-view silhouette. RoundedBoxGeometry's radius is
* capped by the slab's height, so it can only ever produce near-square
* corners; this extrudes a rounded rectangle instead, which lets the lid carry
* the same ~4% corner radius as a real MacBook while keeping a bevelled lip.
*/
function roundedSlab(width, depth, height, radius, bevel = .06, curveSegments = 16, isMobileDevice = false) {
	const hw = width / 2 - bevel;
	const hd = depth / 2 - bevel;
	const r = Math.max(.001, Math.min(radius, hw, hd));
	const shape = new Shape();
	shape.moveTo(-hw + r, -hd);
	shape.lineTo(hw - r, -hd);
	shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
	shape.lineTo(hw, hd - r);
	shape.quadraticCurveTo(hw, hd, hw - r, hd);
	shape.lineTo(-hw + r, hd);
	shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
	shape.lineTo(-hw, -hd + r);
	shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
	const core = Math.max(.001, height - bevel * 2);
	const geometry = new ExtrudeGeometry(shape, {
		depth: core,
		bevelEnabled: true,
		bevelThickness: bevel,
		bevelSize: bevel,
		bevelSegments: isMobileDevice ? 1 : 3,
		curveSegments: isMobileDevice ? 8 : curveSegments,
		steps: 1
	});
	geometry.rotateX(-Math.PI / 2);
	geometry.center();
	geometry.computeBoundingBox();
	return geometry;
}
function layoutKeys() {
	const rowHeight = KEYBOARD_DEPTH / KEY_ROWS.length;
	const keys = [];
	KEY_ROWS.forEach((row, rowIndex) => {
		const unit = KEYBOARD_WIDTH / row.reduce((sum, [, width]) => sum + (width ?? 1), 0);
		let cursor = -8.6 / 2;
		row.forEach(([label, width = 1]) => {
			const keyWidth = unit * width - KEY_GAP;
			keys.push({
				label,
				x: cursor + unit * width / 2,
				width: keyWidth,
				row: rowIndex
			});
			cursor += unit * width;
		});
	});
	return {
		keys,
		rowHeight
	};
}
function makeKeyLegends(keys, rowHeight) {
	const canvasWidth = 1536;
	const canvasHeight = Math.round(canvasWidth * KEYBOARD_DEPTH / KEYBOARD_WIDTH);
	const pixelsPerUnit = canvasWidth / KEYBOARD_WIDTH;
	return makeTexture(canvasWidth, canvasHeight, (ctx) => {
		ctx.clearRect(0, 0, canvasWidth, canvasHeight);
		ctx.fillStyle = "rgba(231,235,239,0.86)";
		ctx.font = `500 ${Math.round(pixelsPerUnit * .19)}px "IBM Plex Sans", system-ui, sans-serif`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		keys.forEach((key) => {
			if (!key.label) return;
			const px = (key.x + KEYBOARD_WIDTH / 2) * pixelsPerUnit;
			const py = (-2 + (key.row + .5) * rowHeight + KEYBOARD_DEPTH / 2) * pixelsPerUnit;
			ctx.fillText(key.label, px, py);
		});
	});
}
var SCREEN_W = 1400;
var SCREEN_H = 980;
var CLOCK_CX = SCREEN_W / 2;
var CLOCK_CY = 448;
var CLOCK_R = 294;
var CLOCK_LOCAL_Y = (CLOCK_CY / SCREEN_H - .5) * 8;
function makeDisplay(isLight = false) {
	return makeTexture(SCREEN_W, SCREEN_H, (ctx) => {
		ctx.fillStyle = isLight ? ((ctx) => {
			const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
			g.addColorStop(0, "#f2f2f7");
			g.addColorStop(1, "#e8e8ed");
			return g;
		})(ctx) : ((ctx) => {
			const g = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
			g.addColorStop(0, "#111318");
			g.addColorStop(.55, "#0b0d10");
			g.addColorStop(1, "#08090b");
			return g;
		})(ctx);
		ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
		ctx.fillStyle = "#000000";
		roundedRect(ctx, 580, 0, 240, 32, 16);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(96, 96, 9, 0, Math.PI * 2);
		ctx.fillStyle = "#d9921c";
		ctx.fill();
		ctx.fillStyle = isLight ? "#1c1c1e" : "#eceef1";
		ctx.font = "400 38px \"IBM Plex Mono\", ui-monospace, monospace";
		ctx.textAlign = "left";
		ctx.textBaseline = "middle";
		ctx.fillText("Timer", 120, 98);
		ctx.fillStyle = "#1c1c1e";
		roundedRect(ctx, 352, 100, 696, 696, 52);
		ctx.fill();
		ctx.strokeStyle = isLight ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.05)";
		ctx.lineWidth = 2;
		ctx.stroke();
		ctx.beginPath();
		ctx.arc(CLOCK_CX, CLOCK_CY, CLOCK_R, 0, Math.PI * 2);
		ctx.fillStyle = "#f6f6f4";
		ctx.fill();
		for (let i = 0; i < 12; i++) {
			const angle = i / 12 * Math.PI * 2 - Math.PI / 2;
			const cardinal = i % 3 === 0;
			const outer = 268;
			const inner = cardinal ? 230 : 252;
			ctx.beginPath();
			ctx.moveTo(CLOCK_CX + Math.cos(angle) * inner, CLOCK_CY + Math.sin(angle) * inner);
			ctx.lineTo(CLOCK_CX + Math.cos(angle) * outer, CLOCK_CY + Math.sin(angle) * outer);
			ctx.strokeStyle = "#191b1e";
			ctx.lineWidth = cardinal ? 13 : 5.5;
			ctx.lineCap = "round";
			ctx.stroke();
		}
		ctx.fillStyle = "#15171a";
		ctx.font = "400 62px \"IBM Plex Mono\", ui-monospace, monospace";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		for (let hour = 1; hour <= 12; hour++) {
			const angle = hour / 12 * Math.PI * 2 - Math.PI / 2;
			const radius = 188;
			ctx.fillText(String(hour), CLOCK_CX + Math.cos(angle) * radius, CLOCK_CY + Math.sin(angle) * radius + 2);
		}
		const sheen = ctx.createLinearGradient(0, 0, SCREEN_W * .62, SCREEN_H);
		if (isLight) {
			sheen.addColorStop(0, "rgba(0,0,0,0.04)");
			sheen.addColorStop(.4, "rgba(0,0,0,0.01)");
			sheen.addColorStop(1, "rgba(0,0,0,0)");
		} else {
			sheen.addColorStop(0, "rgba(255,255,255,0.055)");
			sheen.addColorStop(.4, "rgba(255,255,255,0.014)");
			sheen.addColorStop(1, "rgba(255,255,255,0)");
		}
		ctx.fillStyle = sheen;
		ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
	}, true);
}
var CLOCK_OVERLAY_SCALE = .5;
function makeClockOverlay(anisotropy = 8) {
	const canvas = document.createElement("canvas");
	canvas.width = SCREEN_W * CLOCK_OVERLAY_SCALE;
	canvas.height = SCREEN_H * CLOCK_OVERLAY_SCALE;
	const ctx = canvas.getContext("2d");
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.flipY = true;
	texture.anisotropy = anisotropy;
	return {
		canvas,
		ctx,
		texture
	};
}
function drawClockOverlay(ctx, timestamp, _isLight = false) {
	ctx.setTransform(CLOCK_OVERLAY_SCALE, 0, 0, CLOCK_OVERLAY_SCALE, 0, 0);
	ctx.clearRect(0, 0, SCREEN_W, SCREEN_H);
	const date = new Date(timestamp);
	const seconds = date.getSeconds() + date.getMilliseconds() / 1e3;
	const minutes = date.getMinutes() + seconds / 60;
	const hours = date.getHours() % 12 + minutes / 60;
	const hand = (degrees, length, width, color) => {
		const angle = degrees * Math.PI / 180 - Math.PI / 2;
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
	const pad = (value) => String(value).padStart(2, "0");
	const digital = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
	ctx.fillStyle = _isLight ? "#1c1c1e" : "#f2f4f6";
	ctx.font = "400 56px \"IBM Plex Mono\", ui-monospace, monospace";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillText(digital, CLOCK_CX, 838);
}
function createMacBookScene(host, reducedMotion = false, isLight = false, options = {}) {
	const isMobile = Boolean(options.isMobile);
	const onProgress = options.onProgress;
	options.onIntroProgress;
	const disposables = [];
	const track = (item) => {
		disposables.push(item);
		return item;
	};
	const dpr = window.devicePixelRatio || 1;
	const basePixelRatio = Math.min(dpr, isMobile ? 1.5 : 2);
	const renderer = new WebGLRenderer({
		antialias: !isMobile && dpr < 1.5,
		alpha: true,
		preserveDrawingBuffer: false,
		powerPreference: "high-performance"
	});
	let pixelRatio = basePixelRatio;
	renderer.setPixelRatio(pixelRatio);
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = 4;
	renderer.toneMappingExposure = 1;
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = isMobile ? 1 : 2;
	renderer.autoClear = true;
	renderer.domElement.style.display = "block";
	renderer.domElement.style.width = "100%";
	renderer.domElement.style.height = "100%";
	host.appendChild(renderer.domElement);
	const scene = new Scene();
	const camera = new PerspectiveCamera(36, 1, .5, 120);
	const pmrem = new PMREMGenerator(renderer);
	let environment = pmrem.fromScene(new RoomEnvironment(), .04);
	scene.environment = environment.texture;
	scene.environmentIntensity = isLight ? .15 : .22;
	scene.add(new AmbientLight(16777215, .08));
	const keyLight = new DirectionalLight(16777215, .95);
	keyLight.name = "keyLight";
	keyLight.position.set(7, 13, 8);
	keyLight.castShadow = true;
	const shadowMapSize = isMobile ? 256 : 1024;
	keyLight.shadow.mapSize.set(shadowMapSize, shadowMapSize);
	keyLight.shadow.camera.near = 1;
	keyLight.shadow.camera.far = 30;
	keyLight.shadow.camera.left = -12;
	keyLight.shadow.camera.right = 12;
	keyLight.shadow.camera.top = 12;
	keyLight.shadow.camera.bottom = -12;
	keyLight.shadow.bias = -4e-4;
	keyLight.shadow.normalBias = .02;
	scene.add(keyLight);
	const fillLight = new DirectionalLight(11125724, .3);
	fillLight.position.set(-7, 3, 2);
	scene.add(fillLight);
	const rimLight = new DirectionalLight(16777215, .6);
	rimLight.position.set(0, 4, -9);
	scene.add(rimLight);
	if (!isMobile) {
		const warmLight = new PointLight(16767400, .5, 30, 2);
		warmLight.position.set(-3, 6, 10);
		scene.add(warmLight);
	}
	const brushed = track(makeBrushedMetal());
	const aluminum = track(isMobile ? new MeshStandardMaterial({
		color: isLight ? 14014684 : 6252399,
		metalness: .86,
		roughness: .4,
		roughnessMap: brushed
	}) : new MeshPhysicalMaterial({
		color: isLight ? 14014684 : 6252399,
		metalness: .88,
		roughness: .42,
		roughnessMap: brushed,
		clearcoat: .22,
		clearcoatRoughness: .35
	}));
	const deckMaterial = track(isMobile ? new MeshStandardMaterial({
		color: isLight ? 13028304 : 5199456,
		metalness: .82,
		roughness: .46,
		roughnessMap: brushed
	}) : new MeshPhysicalMaterial({
		color: isLight ? 13028304 : 5199456,
		metalness: .82,
		roughness: .46,
		roughnessMap: brushed,
		clearcoat: .22,
		clearcoatRoughness: .35
	}));
	const keyMaterial = track(new MeshStandardMaterial({
		color: isLight ? 3159098 : 2106152,
		metalness: .18,
		roughness: .62
	}));
	const darkMaterial = track(new MeshStandardMaterial({
		color: 658189,
		metalness: .25,
		roughness: .48
	}));
	const hingeMaterial = track(new MeshStandardMaterial({
		color: 5593954,
		metalness: .9,
		roughness: .34
	}));
	const rig = new Group();
	scene.add(rig);
	const base = new Mesh(track(roundedSlab(WIDTH, DEPTH, BASE_HEIGHT, .58, .12, 24, isMobile)), aluminum);
	base.name = "chassis";
	base.position.y = -.5 / 2;
	base.geometry.computeBoundingBox();
	rig.add(base);
	const deck = new Mesh(track(roundedSlab(11.86, 8.36, .06, .52, .02, 24, isMobile)), deckMaterial);
	deck.position.y = .015;
	rig.add(deck);
	const hinge = new Mesh(track(new CylinderGeometry(.14, .14, 11.45, isMobile ? 12 : 20)), hingeMaterial);
	hinge.rotation.z = Math.PI / 2;
	hinge.position.set(0, .01, -4.1);
	rig.add(hinge);
	const keyWell = new Mesh(track(new PlaneGeometry(8.78, 4.18)), darkMaterial);
	keyWell.rotation.x = -Math.PI / 2;
	keyWell.position.set(0, .048, -1.1);
	rig.add(keyWell);
	const { keys, rowHeight } = layoutKeys();
	const baseKeyWidth = KEYBOARD_WIDTH / 14 - KEY_GAP;
	const keyGeometry = track(new RoundedBoxGeometry(baseKeyWidth, .12, .56, 3, .045));
	const keycaps = new InstancedMesh(keyGeometry, keyMaterial, keys.length);
	const dummy = new Object3D();
	keys.forEach((key, index) => {
		const z = -2 + (key.row + .5) * rowHeight - 1.1;
		dummy.position.set(key.x, .11, z);
		dummy.scale.set(key.width / baseKeyWidth, 1, 1);
		dummy.updateMatrix();
		keycaps.setMatrixAt(index, dummy.matrix);
	});
	keycaps.instanceMatrix.needsUpdate = true;
	keycaps.name = "keycaps";
	rig.add(keycaps);
	const legendTexture = track(makeKeyLegends(keys, rowHeight));
	const legends = new Mesh(track(new PlaneGeometry(KEYBOARD_WIDTH, KEYBOARD_DEPTH)), track(new MeshBasicMaterial({
		map: legendTexture,
		transparent: true,
		depthWrite: false,
		opacity: .9,
		toneMapped: false
	})));
	legends.rotation.x = -Math.PI / 2;
	legends.position.set(0, .174, -1.1);
	rig.add(legends);
	const trackpadGroove = new Mesh(track(new RoundedBoxGeometry(4.3, .02, 2.7, 4, .1)), track(new MeshStandardMaterial({
		color: 6844279,
		metalness: .7,
		roughness: .48
	})));
	trackpadGroove.position.set(0, .051, 2.15);
	rig.add(trackpadGroove);
	const trackpad = new Mesh(track(new RoundedBoxGeometry(4.2, .025, 2.6, 4, .09)), deckMaterial);
	trackpad.position.set(0, .061, 2.15);
	rig.add(trackpad);
	const grilleTexture = track(makeSpeakerGrille());
	const grilleMaterial = track(new MeshBasicMaterial({
		map: grilleTexture,
		transparent: true,
		depthWrite: false,
		opacity: .85
	}));
	[-1, 1].forEach((side) => {
		const grille = new Mesh(track(new PlaneGeometry(.78, 3.7)), grilleMaterial);
		grille.rotation.x = -Math.PI / 2;
		grille.position.set(side * 5.05, .05, -1.1);
		rig.add(grille);
	});
	const portGeometry = track(new RoundedBoxGeometry(.035, .15, .38, 2, .045));
	[-2.1, -1.2].forEach((z, i) => {
		const port = new Mesh(i === 0 ? portGeometry : portGeometry, darkMaterial);
		port.position.set(-5.988, -.21, z);
		rig.add(port);
	});
	const headphone = new Mesh(track(new CylinderGeometry(.09, .09, .04, isMobile ? 12 : 20)), darkMaterial);
	headphone.rotation.z = Math.PI / 2;
	headphone.position.set(WIDTH / 2 - .01, -.21, -1.6);
	rig.add(headphone);
	const lidPivot = new Group();
	lidPivot.position.set(0, .185, -4.13);
	rig.add(lidPivot);
	const lidShell = new Mesh(track(roundedSlab(WIDTH, DEPTH, .22, .52, .1, 24, isMobile)), aluminum);
	lidShell.name = "lid-shell";
	lidShell.position.set(0, .13, DEPTH / 2);
	lidPivot.add(lidShell);
	const lidEdge = new Mesh(track(roundedSlab(11.94, 8.44, .04, .5, .012, 24, isMobile)), hingeMaterial);
	lidEdge.position.set(0, .025, DEPTH / 2);
	lidPivot.add(lidEdge);
	const logoArt = makeLogo();
	const logoTexture = track(logoArt.texture);
	const logo = new Mesh(track(new PlaneGeometry(2.72, 1.36)), track(new MeshBasicMaterial({
		map: logoTexture,
		transparent: true,
		depthWrite: false,
		toneMapped: false,
		opacity: .96
	})));
	logo.name = "lid-wordmark";
	logo.rotation.x = -Math.PI / 2;
	logo.rotation.z = Math.PI;
	logo.position.set(0, .243, DEPTH / 2);
	lidPivot.add(logo);
	if (typeof document !== "undefined" && document.fonts?.ready) document.fonts.ready.then(() => logoArt.redraw()).catch(() => void 0);
	const bezel = new Mesh(track(roundedSlab(11.9, 8.4, .03, .46, .012, 24, isMobile)), darkMaterial);
	bezel.position.set(0, .008, DEPTH / 2);
	lidPivot.add(bezel);
	const displayTextureRef = { current: track(makeDisplay(isLight)) };
	const screenGeometry = track(roundedPlane(11.45, 8, .23));
	const display = new Mesh(screenGeometry, track(new MeshBasicMaterial({
		map: displayTextureRef.current,
		toneMapped: false,
		polygonOffset: true,
		polygonOffsetFactor: -1,
		polygonOffsetUnits: -1,
		side: 0
	})));
	displayTextureRef.current.minFilter = LinearFilter;
	displayTextureRef.current.magFilter = LinearFilter;
	displayTextureRef.current.anisotropy = renderer.capabilities.getMaxAnisotropy();
	display.name = "display";
	display.rotation.x = Math.PI / 2;
	display.position.set(0, -.018, DEPTH / 2);
	lidPivot.add(display);
	const clock = makeClockOverlay(isMobile ? 2 : 8);
	const clockTexture = track(clock.texture);
	const clockMaterial = track(new MeshBasicMaterial({
		map: clockTexture,
		transparent: true,
		depthWrite: false,
		toneMapped: false,
		polygonOffset: true,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -2
	}));
	const clockMesh = new Mesh(screenGeometry, clockMaterial);
	clockMesh.name = "clock-overlay";
	clockMesh.position.set(0, 0, .012);
	display.add(clockMesh);
	const clockCtx = clock.ctx;
	let clockSeconds = 0;
	let clockTimestamp = Date.now();
	let lastClockDraw = -Infinity;
	const clockDrawInterval = isMobile ? 200 : 50;
	const drawClock = (timestamp, isLight = false) => {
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
		if (!(child instanceof Mesh)) return;
		const material = child.material;
		child.castShadow = !(Array.isArray(material) ? material.some((item) => item.transparent) : material.transparent);
		child.receiveShadow = true;
	});
	display.castShadow = false;
	const tableRig = new Group();
	tableRig.name = "studio-table-rig";
	scene.add(tableRig);
	const woodTexture = track(makeWoodTexture());
	woodTexture.colorSpace = SRGBColorSpace;
	const tableTopMaterial = track(new MeshPhysicalMaterial({
		map: woodTexture,
		color: isLight ? 14002543 : 2365972,
		roughness: .56,
		metalness: .02,
		clearcoat: .24,
		clearcoatRoughness: .52,
		envMapIntensity: .4
	}));
	const tableTop = new Mesh(track(new CircleGeometry(11, isMobile ? 48 : 96)), tableTopMaterial);
	tableTop.name = "studio-table";
	tableTop.rotation.x = -Math.PI / 2;
	tableTop.position.y = 0;
	tableTop.receiveShadow = true;
	tableRig.add(tableTop);
	const tableSideMaterial = track(new MeshStandardMaterial({
		color: isLight ? 9133882 : 2365972,
		roughness: .74,
		metalness: .03
	}));
	const tableEdge = new Mesh(track(new CylinderGeometry(11, 11, .5, isMobile ? 48 : 96, 1, true)), tableSideMaterial);
	tableEdge.position.y = -.25;
	tableEdge.receiveShadow = true;
	tableRig.add(tableEdge);
	const pedestal = new Mesh(track(new CylinderGeometry(2.2, 3.2, 2.8, isMobile ? 24 : 48)), tableSideMaterial);
	pedestal.position.y = -1.65;
	pedestal.receiveShadow = true;
	tableRig.add(pedestal);
	const poolTexture = track(makeLightPool());
	const poolMaterial = track(new MeshBasicMaterial({
		map: poolTexture,
		transparent: true,
		depthWrite: false,
		opacity: isLight ? .18 : .38,
		blending: 2,
		toneMapped: false
	}));
	const pool = new Mesh(track(new PlaneGeometry(18, 18)), poolMaterial);
	pool.rotation.x = -Math.PI / 2;
	pool.position.y = .03;
	tableRig.add(pool);
	const shadowTexture = track(makeShadow(isLight));
	const shadowMaterial = track(new MeshBasicMaterial({
		map: shadowTexture,
		transparent: true,
		depthWrite: false,
		opacity: .42,
		toneMapped: false
	}));
	const shadow = new Mesh(track(new PlaneGeometry(16, 12)), shadowMaterial);
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = .06;
	tableRig.add(shadow);
	const debug = {
		progress: 0,
		lidDeg: 0,
		interiorDeg: 180,
		rotationDeg: [
			62,
			0,
			0
		],
		keyboardUp: [
			0,
			1,
			0
		],
		screenNormal: [
			0,
			0,
			1
		],
		logoFacing: 1,
		intro: 0,
		introScale: 1,
		laptop: true,
		zoom: 0,
		cameraDistance: 0,
		clockSeconds: 0,
		clockTimestamp: Date.now(),
		tableY: -.5,
		tableGap: 0
	};
	const worldQuaternion = new Quaternion();
	const normal = new Vector3();
	const logoPosition = new Vector3();
	const toCamera = new Vector3();
	const screenCenter = new Vector3();
	const clockCenter = new Vector3();
	const logoCenter = new Vector3();
	const screenNormalVector = new Vector3();
	const basePosition = new Vector3();
	const baseTarget = new Vector3();
	const closePosition = new Vector3();
	const cameraTarget = new Vector3();
	const chassisBounds = new Box3();
	let aspect = 1;
	let lockedTargetScale = 0;
	let introTargetScaleLocked = false;
	let externalIntroProgress = 0;
	function apply(progress) {
		const t = clamp01(progress);
		const laptop = laptopViewport();
		const intro = laptop && !reducedMotion ? smoothstep(clamp01(t / INTRO_END$1)) : 0;
		const introTranslateProgress = externalIntroProgress > 0 ? externalIntroProgress : intro;
		const spinStart = laptop ? INTRO_END$1 : 0;
		const spin = easeInOutCubic(clamp01((t - spinStart) / (OPEN_END$1 - spinStart)));
		const zoom = reducedMotion ? 0 : smoothstep(clamp01((t - OPEN_END$1) / .21999999999999997));
		if (t < INTRO_END$1 * .5) {
			introTargetScaleLocked = false;
			lockedTargetScale = 0;
		}
		const rx = 62 - 62 * spin;
		const ry = -180 + 180 * spin;
		const rz = 0;
		rig.rotation.set(MathUtils.degToRad(rx), MathUtils.degToRad(ry), MathUtils.degToRad(rz));
		const introProgress = Math.min(introTranslateProgress, 1);
		rig.position.x = 0;
		rig.position.y = -.8 + .8 * introProgress;
		rig.position.z = 0;
		rig.position.y += .12 * spin;
		const lidDeg = FINAL_LID_ANGLE * spin;
		lidPivot.rotation.x = MathUtils.degToRad(lidDeg);
		display.visible = spin > .04;
		shadowMaterial.opacity = .42 * smoothstep(clamp01(t * 1.6)) * (1 - zoom * .75);
		rig.updateMatrixWorld(true);
		const chassisBox = base.geometry.boundingBox;
		if (chassisBox) {
			chassisBounds.copy(chassisBox).applyMatrix4(base.matrixWorld);
			debug.tableY = chassisBounds.min.y - .02;
			debug.tableGap = chassisBounds.min.y - debug.tableY;
			tableRig.position.set((chassisBounds.min.x + chassisBounds.max.x) * .5, debug.tableY, (chassisBounds.min.z + chassisBounds.max.z) * .5);
			tableRig.visible = true;
			if (t >= OPEN_END$1 && t < ZOOM_END) {
				const tableFadeProgress = smoothstep(clamp01((t - OPEN_END$1) / .21999999999999997));
				tableTopMaterial.opacity = 1 - tableFadeProgress;
				tableTopMaterial.transparent = tableFadeProgress > 0;
				tableSideMaterial.opacity = 1 - tableFadeProgress;
				tableSideMaterial.transparent = tableFadeProgress > 0;
				poolMaterial.opacity = .38 * (1 - tableFadeProgress);
				shadowMaterial.opacity = .42 * (1 - tableFadeProgress);
			} else if (t < OPEN_END$1) {
				tableTopMaterial.opacity = 1;
				tableTopMaterial.transparent = false;
				tableSideMaterial.opacity = 1;
				tableSideMaterial.transparent = false;
				poolMaterial.opacity = .38;
				shadowMaterial.opacity = .42;
			}
		}
		rig.getWorldQuaternion(worldQuaternion);
		normal.set(0, 1, 0).applyQuaternion(worldQuaternion).normalize();
		const keyboardUp = [
			normal.x,
			normal.y,
			normal.z
		];
		lidPivot.getWorldQuaternion(worldQuaternion);
		normal.set(0, -1, 0).applyQuaternion(worldQuaternion).normalize();
		const screenNormal = [
			normal.x,
			normal.y,
			normal.z
		];
		screenNormalVector.copy(normal);
		screenCenter.set(0, -.009, DEPTH / 2);
		lidPivot.localToWorld(screenCenter);
		clockCenter.set(0, -.018, DEPTH / 2 - CLOCK_LOCAL_Y);
		lidPivot.localToWorld(clockCenter);
		logoCenter.set(0, .243, DEPTH / 2);
		lidPivot.localToWorld(logoCenter);
		const halfFov = MathUtils.degToRad(camera.fov / 2);
		const tanHalfFov = Math.tan(halfFov);
		const fitHalfHeight = 5.4 + 2.8 * spin;
		const viewDistance = Math.max(7.8 / (tanHalfFov * aspect), fitHalfHeight / tanHalfFov);
		const elevation = MathUtils.degToRad(19 + 7 * spin);
		const screenMeshWidth = 11.45;
		const dHeight = 4 / tanHalfFov;
		const dWidth = screenMeshWidth / 2 / (tanHalfFov * aspect);
		const closeDistance = aspect >= 1 ? Math.min(dHeight * 1.06, dWidth * 1.02) : Math.max(dHeight * 1.04, 6.6 / 2 / (tanHalfFov * aspect));
		closePosition.copy(clockCenter).addScaledVector(screenNormalVector, closeDistance);
		const sceneRadius = 7.4 + 1.1 * spin;
		const verticalDistance = sceneRadius * 1.35 / Math.sin(halfFov);
		const horizontalDistance = sceneRadius * 1.35 / Math.sin(halfFov * aspect);
		const cameraDistance = Math.max(viewDistance, Math.max(verticalDistance, horizontalDistance));
		const startTargetY = laptop ? 5 : 8.3;
		const endTargetY = 3.05;
		basePosition.set(0, Math.sin(elevation) * cameraDistance, Math.cos(elevation) * cameraDistance);
		const introRise = 1.8 * Math.min(introTranslateProgress, 1);
		const baseTargetY = startTargetY + (endTargetY - startTargetY) * spin + introRise;
		if (t < INTRO_END$1) baseTarget.set(0, startTargetY, 0);
		else if (t <= OPEN_END$1) baseTarget.copy(logoCenter);
		else {
			const zoomProgress = smoothstep(clamp01((t - OPEN_END$1) / .21999999999999997));
			const targetBaseTarget = new Vector3(0, baseTargetY, 0);
			baseTarget.lerpVectors(logoCenter, targetBaseTarget, zoomProgress);
		}
		camera.position.lerpVectors(basePosition, closePosition, zoom);
		let cameraTargetProgress;
		let targetPoint;
		if (t < INTRO_END$1) {
			cameraTargetProgress = smoothstep(clamp01(t / INTRO_END$1));
			targetPoint = logoCenter;
		} else if (t < OPEN_END$1) {
			cameraTargetProgress = 1;
			targetPoint = logoCenter;
		} else if (t < ZOOM_END) {
			cameraTargetProgress = smoothstep(clamp01((t - OPEN_END$1) / .21999999999999997));
			targetPoint = clockCenter;
		} else {
			cameraTargetProgress = 1;
			targetPoint = clockCenter;
		}
		cameraTarget.lerpVectors(baseTarget, targetPoint, cameraTargetProgress);
		camera.lookAt(cameraTarget);
		if (t >= OPEN_END$1 && zoom < .01) camera.position.copy(basePosition);
		const introWeight = intro * (1 - spin);
		let introScale = 1;
		if (introWeight > .001 && zoom <= .001) {
			if (!introTargetScaleLocked && intro > 0) {
				let minX = Infinity;
				let maxX = -Infinity;
				const corner = new Vector3();
				for (let ix = 0; ix < 2; ix += 1) for (let iy = 0; iy < 2; iy += 1) for (let iz = 0; iz < 2; iz += 1) {
					corner.set(ix ? chassisBounds.max.x : chassisBounds.min.x, iy ? chassisBounds.max.y : chassisBounds.min.y, iz ? chassisBounds.max.z : chassisBounds.min.z).project(camera);
					minX = Math.min(minX, corner.x);
					maxX = Math.max(maxX, corner.x);
				}
				const projectedWidth = (maxX - minX) * .5 * host.clientWidth;
				const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
				lockedTargetScale = Math.min(2.6, Math.max(1, INTRO_COVERAGE * viewportWidth / Math.max(1, projectedWidth)));
				introTargetScaleLocked = true;
			}
			introScale = 1 + ((lockedTargetScale > 0 ? lockedTargetScale : 1) - 1) * introWeight;
		}
		if (!reducedMotion && !isMobile) {
			if (zoom <= .001 && introScale > 1.0005) {
				host.style.transform = `scale(${introScale.toFixed(4)})`;
				const targetRatio = Math.min(2.5, basePixelRatio * introScale);
				if (Math.abs(targetRatio - pixelRatio) > .01) {
					pixelRatio = targetRatio;
					renderer.setPixelRatio(pixelRatio);
				}
			} else {
				if (host.style.transform) host.style.transform = "";
				if (Math.abs(pixelRatio - basePixelRatio) > .01) {
					pixelRatio = basePixelRatio;
					renderer.setPixelRatio(pixelRatio);
				}
			}
		}
		lidPivot.getWorldQuaternion(worldQuaternion);
		normal.set(0, 1, 0).applyQuaternion(worldQuaternion).normalize();
		logo.getWorldPosition(logoPosition);
		toCamera.copy(camera.position).sub(logoPosition).normalize();
		debug.progress = t;
		debug.lidDeg = lidDeg;
		debug.interiorDeg = 180 + lidDeg;
		debug.rotationDeg = [
			rx,
			ry,
			rz
		];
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
	let frame = 0;
	let clockTimer = 0;
	let needsInitialRender = true;
	function tick(now) {
		frame = requestAnimationFrame(tick);
		const delta = Math.min((now - last) / 1e3, .2);
		last = now;
		const prev = current;
		const isMoving = Math.abs(target - current) >= 5e-4;
		if (isMoving) {
			current += (target - current) * (1 - Math.exp(-delta * 7));
			if (Math.abs(target - current) < 5e-4) current = target;
		}
		const hidden = target >= .999 && current >= .999;
		const clockUpdated = !hidden && drawClock(Date.now(), isLight);
		const poseChanged = isMoving || Math.abs(current - prev) > 0 || needsInitialRender;
		if (poseChanged) {
			apply(current);
			onProgress?.(current);
			needsInitialRender = false;
		}
		if (!hidden && (poseChanged || clockUpdated)) renderer.render(scene, camera);
	}
	if (!reducedMotion) frame = requestAnimationFrame(tick);
	clockTimer = window.setInterval(() => {
		drawClock(Date.now(), isLight);
		if (reducedMotion) {
			apply(current);
			renderer.render(scene, camera);
		}
	}, 200);
	const globalTarget = window;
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
		base
	};
	return {
		renderer,
		debug,
		displayTexture: displayTextureRef.current,
		clockCanvas: clock.canvas,
		scene,
		setTheme: (newIsLight) => {
			if (newIsLight === isLight) return;
			isLight = newIsLight;
			aluminum.color.setHex(isLight ? 14014684 : 6252399);
			deckMaterial.color.setHex(isLight ? 13028304 : 5199456);
			keyMaterial.color.setHex(isLight ? 3159098 : 2106152);
			darkMaterial.color.setHex(isLight ? 1118997 : 658189);
			tableTopMaterial.color.setHex(isLight ? 14002543 : 2365972);
			tableSideMaterial.color.setHex(isLight ? 9133882 : 2365972);
			poolMaterial.opacity = isLight ? .18 : .38;
			scene.environmentIntensity = isLight ? .15 : .22;
			const newDisplayTexture = makeDisplay(isLight);
			newDisplayTexture.needsUpdate = true;
			newDisplayTexture.minFilter = LinearFilter;
			newDisplayTexture.magFilter = LinearFilter;
			newDisplayTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
			displayTextureRef.current.dispose();
			const displayMesh = scene.getObjectByName("display");
			if (displayMesh && displayMesh.material) {
				const material = displayMesh.material;
				material.map = newDisplayTexture;
				material.needsUpdate = true;
			}
			displayTextureRef.current = newDisplayTexture;
			renderer.render(scene, camera);
			if (clockCtx) {
				drawClockOverlay(clockCtx, Date.now(), isLight);
				clockTexture.needsUpdate = true;
			}
			const newShadowTexture = makeShadow(isLight);
			newShadowTexture.needsUpdate = true;
			shadowTexture.dispose();
			shadowMaterial.map = newShadowTexture;
			shadowMaterial.needsUpdate = true;
			apply(current);
			renderer.render(scene, camera);
		},
		setProgress: (progress) => {
			target = clamp01(progress);
			if (reducedMotion) {
				current = target;
				apply(target);
				renderer.render(scene, camera);
			}
		},
		setIntroProgress: (progress) => {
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
		}
	};
}
function clamp(value, min, max) {
	return Math.min(max, Math.max(min, value));
}
function smooth(value) {
	const t = clamp(value, 0, 1);
	return t * t * (3 - 2 * t);
}
/** Scroll progress where the monitor starts zooming in and scrolling up
*  together with the About section below it. */
var HANDOFF_START = .5;
/** Scroll progress where the intro zoom phase ends (matches INTRO_END in macbookScene.ts). */
var INTRO_END = .22;
/** Scroll progress where the spin/lid-open phase ends (matches OPEN_END in macbookScene.ts). */
var OPEN_END = .5;
function useTheme$1() {
	return !(0, import_react.useSyncExternalStore)((callback) => onThemeChange(callback), () => isDarkNow(), () => false);
}
function MacBook() {
	const stageRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const copyRef = (0, import_react.useRef)(null);
	const hintRef = (0, import_react.useRef)(null);
	const gradeRef = (0, import_react.useRef)(null);
	const fadeOverlayRef = (0, import_react.useRef)(null);
	const isLight = useTheme$1();
	const isLightRef = (0, import_react.useRef)(isLight);
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		isLightRef.current = isLight;
	}, [isLight]);
	(0, import_react.useEffect)(() => {
		setMounted(true);
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
		if (window.location.hash) return;
		const deadline = performance.now() + 1200;
		const retry = () => {
			if (performance.now() > deadline) return;
			resetScrollToTopIfIdle();
		};
		resetScrollToTop();
		let first = 0;
		let second = 0;
		first = window.requestAnimationFrame(() => {
			retry();
			second = window.requestAnimationFrame(retry);
		});
		const timer = window.setTimeout(retry, 120);
		return () => {
			window.cancelAnimationFrame(first);
			window.cancelAnimationFrame(second);
			window.clearTimeout(timer);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!mounted) return;
		const stage = stageRef.current;
		const host = canvasRef.current;
		if (!stage || !host) return;
		const content = document.querySelector(".page-content");
		const gradeEl = gradeRef.current;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const isMobile = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
		if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
		const settleDeadline = performance.now() + 1400;
		let settleFrame = 0;
		const settleScroll = () => {
			if (performance.now() > settleDeadline) return;
			resetScrollToTopIfIdle();
			settleFrame = window.requestAnimationFrame(() => {
				if (performance.now() <= settleDeadline) resetScrollToTopIfIdle();
			});
		};
		settleScroll();
		const settleTimer = window.setTimeout(settleScroll, 180);
		const canvasContainer = host.parentElement;
		let revealFrame = 0;
		const syncReveal = (progress) => {
			if (!content) return;
			const t = clamp(progress, 0, 1);
			t / INTRO_END;
			(t - INTRO_END) / .28;
			const handoffZoom = clamp((t - OPEN_END) / .21999999999999997, 0, 1);
			const handoff = clamp((t - HANDOFF_START) / .5, 0, 1);
			if (canvasContainer) {
				canvasContainer.style.top = "";
				canvasContainer.style.bottom = "";
				canvasContainer.style.height = "";
			}
			const fadeOverlayProgress = smooth(clamp((handoffZoom - .8) / .15, 0, 1));
			if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = fadeOverlayProgress.toFixed(3);
			const canvasFade = smooth(clamp((handoffZoom - .55) / .45, 0, 1));
			host.style.opacity = (1 - canvasFade).toFixed(3);
			host.style.visibility = handoffZoom >= .999 ? "hidden" : "";
			const contentOpacity = smooth(clamp(handoffZoom / .45, 0, 1));
			content.style.opacity = contentOpacity.toFixed(3);
			content.style.transform = "";
			content.style.pointerEvents = handoffZoom >= .45 ? "auto" : "none";
			content.toggleAttribute("inert", handoffZoom < .45);
			content.setAttribute("data-revealed", handoff >= .999 ? "true" : "false");
			if (handoffZoom > .15) content.setAttribute("data-handoff", "true");
			else content.removeAttribute("data-handoff");
			if (gradeEl) {
				gradeEl.style.opacity = "0";
				gradeEl.style.visibility = "hidden";
			}
		};
		const scene = createMacBookScene(host, reduce, isLight, {
			isMobile,
			onProgress: syncReveal
		});
		if (!scene) return;
		const unsubscribeTheme = onThemeChange(() => {
			console.log("[MacBook] onThemeChange callback fired");
			const newIsLight = !isDarkNow();
			console.log("[MacBook] newIsLight:", newIsLight, "current isLight:", isLightRef.current);
			if (newIsLight !== isLightRef.current) {
				console.log("[MacBook] Calling scene.setTheme with:", newIsLight);
				scene.setTheme(newIsLight);
				console.log("[MacBook] scene.setTheme returned");
			}
		});
		const activeScene = scene;
		const applyCopy = (progress, passed) => {
			const t = clamp(progress, 0, 1);
			const introProgress = clamp(t / INTRO_END, 0, 1);
			if (copyRef.current) {
				copyRef.current.style.transform = `translate3d(0, ${(-passed).toFixed(2)}px, 0)`;
				copyRef.current.style.opacity = "1";
				copyRef.current.style.pointerEvents = passed > window.innerHeight * .6 ? "none" : "auto";
			}
			if (hintRef.current) hintRef.current.style.opacity = (1 - smooth(clamp(t / .16, 0, 1))).toFixed(3);
			stage.style.setProperty("--mb-shift", `${(-passed).toFixed(2)}px`);
			if (activeScene.setIntroProgress) activeScene.setIntroProgress(introProgress);
		};
		const showContent = () => {
			if (!content) return;
			content.style.opacity = "1";
			content.style.transform = "";
			content.style.pointerEvents = "auto";
			content.removeAttribute("inert");
			content.removeAttribute("data-handoff");
			content.setAttribute("data-revealed", "true");
		};
		if (reduce || !scene) {
			stage.dataset.static = "true";
			applyCopy(0, 0);
			host.style.opacity = scene ? "1" : "0";
			if (gradeEl) {
				gradeEl.style.opacity = "0";
				gradeEl.style.visibility = "hidden";
			}
			showContent();
			return () => {
				if (settleFrame) window.cancelAnimationFrame(settleFrame);
				window.clearTimeout(settleTimer);
				scene.dispose();
			};
		}
		const measure = () => {
			const rect = stage.getBoundingClientRect();
			const total = Math.max(1, stage.offsetHeight - window.innerHeight);
			const passed = clamp(-rect.top, 0, total);
			const progress = passed / total;
			activeScene.setProgress(progress);
			applyCopy(progress, passed);
		};
		const scheduleMeasure = () => {
			if (revealFrame) return;
			revealFrame = window.requestAnimationFrame(() => {
				revealFrame = 0;
				measure();
			});
		};
		measure();
		window.addEventListener("scroll", scheduleMeasure, { passive: true });
		window.addEventListener("resize", scheduleMeasure);
		const stageObserver = new ResizeObserver(scheduleMeasure);
		stageObserver.observe(stage);
		return () => {
			unsubscribeTheme();
			window.cancelAnimationFrame(revealFrame);
			window.removeEventListener("scroll", scheduleMeasure);
			window.removeEventListener("resize", scheduleMeasure);
			stageObserver.disconnect();
			if (settleFrame) window.cancelAnimationFrame(settleFrame);
			window.clearTimeout(settleTimer);
			scene.dispose();
			host.style.opacity = "";
			host.style.visibility = "";
			if (canvasContainer) {
				canvasContainer.style.top = "";
				canvasContainer.style.bottom = "";
				canvasContainer.style.height = "";
			}
			if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = "";
			stage.style.removeProperty("--mb-shift");
			if (copyRef.current) {
				copyRef.current.style.transform = "";
				copyRef.current.style.opacity = "";
				copyRef.current.style.pointerEvents = "";
			}
			if (gradeEl) {
				gradeEl.style.opacity = "";
				gradeEl.style.visibility = "";
			}
			if (content) {
				content.style.opacity = "";
				content.style.transform = "";
				content.style.pointerEvents = "";
				content.removeAttribute("inert");
				content.removeAttribute("data-handoff");
				content.removeAttribute("data-revealed");
			}
		};
	}, [mounted]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		ref: stageRef,
		className: "mb-stage",
		"aria-label": "MacBook opening",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-canvas-container",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: canvasRef,
					className: "mb-canvas",
					"aria-hidden": "true"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: fadeOverlayRef,
				className: "mb-fade-overlay",
				"aria-hidden": "true",
				style: {
					position: "fixed",
					inset: 0,
					opacity: 0,
					pointerEvents: "none",
					zIndex: 15,
					transition: "opacity 0.4s ease-out, background 0.3s ease",
					background: isLight ? "#f0f1f3" : "#0b0d10"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-sticky",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: copyRef,
					className: "mb-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-wide text-accent",
							children: "Electrical Engineering · CityUHK"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "display mt-3 text-fg",
							children: "Tim Yau Cheng"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-xl text-sm leading-normal text-muted sm:text-base",
							children: "Undergraduate at City University of Hong Kong and a junior member of CityU\xA0UR, the underwater robotics team. I work across electrical engineering, hardware and robotics systems, and the software that sits next to them."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#projects",
								className: "press primary-action",
								children: "View projects"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: githubProfile,
								target: "_blank",
								rel: "noreferrer noopener",
								className: "press secondary-action",
								children: ["GitHub", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									className: "size-4",
									"aria-hidden": "true"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							ref: hintRef,
							className: "mb-hint",
							children: "Scroll"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: gradeRef,
				className: "mb-grade",
				"aria-hidden": "true"
			})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MacBook, {});
}
var sections = [
	{
		id: "home",
		label: "Home"
	},
	{
		id: "about",
		label: "About"
	},
	{
		id: "projects",
		label: "Projects"
	}
];
var HamburgerCross = ({ isOpen }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		width: "24",
		height: "24",
		className: "size-5 text-fg",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4 6h16",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				style: {
					transform: isOpen ? "rotate(45deg) translate(1px, 5px)" : "rotate(0) translate(0)",
					transformOrigin: "center",
					transition: "transform 300ms ease-in-out"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4 12h16",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				style: {
					opacity: isOpen ? 0 : 1,
					transform: isOpen ? "scaleX(0)" : "scaleX(1)",
					transformOrigin: "center",
					transition: "opacity 300ms ease-in-out, transform 300ms ease-in-out"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M4 18h16",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				style: {
					transform: isOpen ? "rotate(-45deg) translate(1px, -5px)" : "rotate(0) translate(0)",
					transformOrigin: "center",
					transition: "transform 300ms ease-in-out"
				}
			})
		]
	});
};
function useTheme() {
	return !(0, import_react.useSyncExternalStore)((callback) => onThemeChange(callback), () => isDarkNow(), () => false);
}
function Navbar() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("home");
	const isLight = useTheme();
	const menuButtonRef = (0, import_react.useRef)(null);
	const menuItemsRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const nodes = sections.map((section) => document.getElementById(section.id)).filter((node) => node !== null);
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (visible?.target.id) setActive(visible.target.id);
		}, {
			rootMargin: "-45% 0px -45% 0px",
			threshold: [
				0,
				.2,
				.6
			]
		});
		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(min-width: 768px)");
		const close = () => {
			if (media.matches) setOpen(false);
		};
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		media.addEventListener("change", close);
		window.addEventListener("keydown", onKey);
		return () => {
			media.removeEventListener("change", close);
			window.removeEventListener("keydown", onKey);
		};
	}, []);
	const getThemeIcon = (isLight) => {
		return isLight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
			className: "size-5",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
			className: "size-5",
			"aria-hidden": "true"
		});
	};
	const getThemeLabel = (isLight) => {
		return isLight ? "Light mode" : "Dark mode";
	};
	const handleMenuToggle = () => {
		setOpen((prev) => !prev);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "fixed inset-x-0 top-0 z-40 border-b border-line bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#home",
					className: cn("font-mono text-sm font-medium tracking-wide text-fg transition-opacity", open && "pointer-events-none opacity-0"),
					children: ["TYC", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-subtle",
						children: " / EE"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden items-center gap-7 md:flex",
					"aria-label": "Primary",
					children: [sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${section.id}`,
						className: cn("text-sm transition-colors duration-150", active === section.id ? "text-fg" : "text-muted hover:text-fg"),
						"aria-current": active === section.id ? "true" : void 0,
						children: section.label
					}, section.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: githubProfile,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "text-sm text-muted transition-colors duration-150 hover:text-fg",
						children: "GitHub"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: cn("press inline-flex size-11 items-center justify-center rounded-full border border-line text-fg transition-all hover:bg-raised", open && "pointer-events-none opacity-0"),
						"aria-label": `Theme: ${getThemeLabel(isLight)}. Click to cycle.`,
						onClick: cycleTheme,
						title: `Theme: ${getThemeLabel(isLight)}`,
						children: getThemeIcon(isLight)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						ref: menuButtonRef,
						type: "button",
						className: "press inline-flex size-11 items-center justify-center text-fg md:hidden",
						"aria-expanded": open,
						"aria-controls": "mobile-menu-overlay",
						onClick: handleMenuToggle,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: open ? "Close menu" : "Open menu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HamburgerCross, { isOpen: open })]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: menuItemsRef,
			id: "mobile-menu-overlay",
			className: cn("fixed inset-x-0 bottom-0 top-16 z-50 origin-top overflow-hidden bg-bg transition-[opacity,transform,visibility] duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden", open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-6 scale-y-95 opacity-0"),
			role: "dialog",
			"aria-modal": open ? "true" : void 0,
			"aria-hidden": !open,
			"aria-label": "Navigation menu",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("relative z-10 h-full px-6 pt-12 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]", open ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-col items-start gap-5",
					"aria-label": "Mobile",
					children: [sections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${section.id}`,
						className: cn("text-[2.25rem] font-medium leading-none tracking-tight transition-[opacity,transform,color] duration-1000", active === section.id ? "text-fg" : "text-muted hover:text-fg", open ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"),
						onClick: () => setOpen(false),
						style: { transitionDelay: open ? `${index * 100 + 100}ms` : `${(sections.length - index) * 55}ms` },
						children: section.label
					}, section.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: githubProfile,
						target: "_blank",
						rel: "noreferrer noopener",
						className: cn("text-[2.25rem] font-medium leading-none tracking-tight text-muted transition-[opacity,transform,color] duration-500 hover:text-fg", open ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0"),
						onClick: () => setOpen(false),
						style: { transitionDelay: open ? `${sections.length * 55 + 90}ms` : "0ms" },
						children: "GitHub"
					})]
				})
			})
		})]
	});
}
var MARKS = Array.from({ length: 12 }, (_, i) => i);
var NUMERALS = [
	12,
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	11
];
function round2(value) {
	return Math.round(value * 100) / 100;
}
function handAngle(hours, minutes, seconds) {
	const minute = minutes + seconds / 60;
	return {
		hour: (hours % 12 + minute / 60) * 30,
		minute: minute * 6,
		second: seconds * 6
	};
}
function AnalogClock({ variant = "full" }) {
	const rootRef = (0, import_react.useRef)(null);
	const hourRef = (0, import_react.useRef)(null);
	const minuteRef = (0, import_react.useRef)(null);
	const secondRef = (0, import_react.useRef)(null);
	const digitalRef = (0, import_react.useRef)(null);
	const dateRef = (0, import_react.useRef)(null);
	const showChrome = variant === "full";
	const showReadout = variant !== "compact";
	(0, import_react.useEffect)(() => {
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		let frame = 0;
		let timer = 0;
		let lastLabel = "";
		const paint = () => {
			const now = /* @__PURE__ */ new Date();
			const parts = new Intl.DateTimeFormat("en-GB", {
				timeZone: "Asia/Hong_Kong",
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				hourCycle: "h23"
			}).formatToParts(now);
			const read = (type) => Number(parts.find((part) => part.type === type)?.value ?? 0);
			const hours = read("hour");
			const minutes = read("minute");
			const wholeSeconds = read("second");
			const angle = handAngle(hours, minutes, reduce ? wholeSeconds : wholeSeconds + now.getMilliseconds() / 1e3);
			const turn = (node, degrees) => {
				node?.setAttribute("transform", `rotate(${degrees.toFixed(3)} 100 100)`);
			};
			turn(hourRef.current, angle.hour);
			turn(minuteRef.current, angle.minute);
			turn(secondRef.current, angle.second);
			const label = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(wholeSeconds).padStart(2, "0")}`;
			if (label !== lastLabel) {
				lastLabel = label;
				if (digitalRef.current) digitalRef.current.textContent = label;
				if (dateRef.current) dateRef.current.textContent = new Intl.DateTimeFormat("en-GB", {
					timeZone: "Asia/Hong_Kong",
					weekday: "short",
					day: "numeric",
					month: "short"
				}).format(now);
				rootRef.current?.setAttribute("aria-label", `Hong Kong time ${label}`);
			}
		};
		paint();
		if (reduce) {
			timer = window.setInterval(paint, 1e3);
			return () => window.clearInterval(timer);
		}
		const loop = () => {
			paint();
			frame = window.requestAnimationFrame(loop);
		};
		frame = window.requestAnimationFrame(loop);
		return () => window.cancelAnimationFrame(frame);
	}, []);
	const dial = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: variant === "compact" ? "mx-auto w-40" : variant === "screen" ? "dial-fit" : "mx-auto w-full max-w-64",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "dial-plate aspect-square",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 200 200",
				className: "h-full w-full",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "dial-face",
						cx: "100",
						cy: "100",
						r: "98"
					}),
					MARKS.map((mark) => {
						const major = mark % 3 === 0;
						const angle = mark * Math.PI / 6;
						const inner = major ? 78 : 84;
						const outer = 93;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: round2(100 + Math.sin(angle) * inner),
							y1: round2(100 - Math.cos(angle) * inner),
							x2: round2(100 + Math.sin(angle) * outer),
							y2: round2(100 - Math.cos(angle) * outer),
							stroke: "#1a1a1a",
							strokeWidth: major ? 2.6 : 1.3,
							strokeLinecap: "round"
						}, mark);
					}),
					NUMERALS.map((numeral) => {
						const angle = (numeral === 12 ? 0 : numeral) * Math.PI / 6;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
							x: round2(100 + Math.sin(angle) * 64),
							y: round2(100 - Math.cos(angle) * 64),
							textAnchor: "middle",
							dominantBaseline: "central",
							className: "dial-num",
							children: numeral
						}, numeral);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
						ref: hourRef,
						transform: "rotate(0 100 100)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "100",
							y1: "100",
							x2: "100",
							y2: "58",
							stroke: "#1a1a1a",
							strokeWidth: "5",
							strokeLinecap: "round"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
						ref: minuteRef,
						transform: "rotate(0 100 100)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							x1: "100",
							y1: "100",
							x2: "100",
							y2: "36",
							stroke: "#1a1a1a",
							strokeWidth: "3.4",
							strokeLinecap: "round"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
						ref: secondRef,
						transform: "rotate(0 100 100)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
							className: "dial-second",
							x1: "100",
							y1: "100",
							x2: "100",
							y2: "24",
							strokeWidth: "2",
							strokeLinecap: "round"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						className: "dial-hub",
						cx: "100",
						cy: "100",
						r: "5.2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "100",
						cy: "100",
						r: "2",
						fill: "#1a1a1a"
					})
				]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		role: "timer",
		"aria-label": "Hong Kong time",
		className: showChrome ? "panel" : void 0,
		children: [
			showChrome ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 flex items-center justify-between font-mono text-xs text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clock" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Asia/Hong_Kong" })]
			}) : null,
			dial,
			showReadout ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: variant === "screen" ? "mt-2 text-center" : "mt-6 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					ref: digitalRef,
					className: variant === "screen" ? "font-mono text-sm font-medium tabular-nums tracking-tight text-fg" : "readout mx-auto font-mono text-fg",
					children: "--:--:--"
				}), variant === "screen" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					ref: dateRef,
					className: "mt-2 font-mono text-xs text-muted",
					children: "Hong Kong"
				})]
			}) : null
		]
	});
}
function ProjectCard({ project }) {
	const featured = project.status === "featured";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("panel flex h-full flex-col", featured && "md:grid md:grid-cols-[11.5rem_minmax(0,1fr)] md:items-center md:gap-8"),
		children: [featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "panel-inset mb-6 flex items-center justify-center px-4 py-6 md:mb-0",
			children: project.id === "global-flight-simulator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-28 items-center justify-center rounded-2xl border border-line bg-bg/60 text-accent",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/gfs.svg",
					alt: "Global Flight Simulator",
					className: "size-20",
					"aria-hidden": "true"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalogClock, { variant: "compact" })
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full min-w-0 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: project.status === "upcoming" ? "text-muted" : "text-accent",
							children: statusLabel[project.status]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.meta })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: cn("mt-3 font-medium tracking-tight text-fg", featured ? "text-2xl" : "text-xl"),
					children: project.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-sm leading-normal text-muted",
					children: featured ? project.overview ?? project.summary : project.summary
				}),
				!featured && project.highlights.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 space-y-2",
					children: project.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3 text-sm leading-normal text-fg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 h-px w-3 shrink-0 bg-accent",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
					}, item))
				}) : null,
				project.stack.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-5 flex flex-wrap gap-2",
					children: project.stack.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-full border border-line px-3 py-1 font-mono text-xs text-muted",
						children: tag
					}, tag))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap",
					children: [project.repo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: project.repo,
						target: "_blank",
						rel: "noreferrer noopener",
						className: project.liveUrl ? "press primary-action" : "press primary-action",
						children: ["Repository", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "size-4",
							"aria-hidden": "true"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-subtle",
						children: project.status === "upcoming" ? "Project will be updated soon" : "Repository to be added"
					}), project.liveUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: project.liveUrl,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "press secondary-action",
						children: ["Try it", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "size-4",
							"aria-hidden": "true"
						})]
					}) : null]
				})
			]
		})]
	});
}
function Projects() {
	const featured = projects.filter((project) => project.status === "featured");
	const rest = projects.filter((project) => project.status !== "featured");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "projects",
		className: "scroll-mt-16 border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title text-fg",
					children: "Projects"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs text-subtle",
					children: "02"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-sm leading-normal text-muted",
				children: "The analog timing suite is the project to open first. Other software sits beside it, and CityU UR work will join this grid when it is ready to show."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 space-y-4",
				children: [featured.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, { project }) }, project.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-2",
					children: rest.map((project, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: index * 70,
						className: "h-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectCard, { project })
					}, project.id))
				})]
			})]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page-content",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	})] })] });
}
//#endregion
export { Home as component };
