import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as CodeXml, i as Cpu, o as CircuitBoard, r as Menu, s as ArrowUpRight, t as X } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CkFwNAoG.js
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
		meta: "In progress · Team",
		summary: "Electronics, pool tests, and software from CityU’s underwater robotics team. This card is reserved until that work is ready to share.",
		highlights: [],
		stack: [
			"Underwater robotics",
			"Electronics",
			"Software"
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
		className: "scroll-mt-16 border-t border-line",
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
var KEY_ROWS = [
	14,
	13,
	12,
	11
];
function MacBook() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-scene",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-laptop",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-lid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-lid-back",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-lid-front",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-screen",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-titlebar",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-mark",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Timer" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-app",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalogClock, { variant: "screen" })
						})]
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-base",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-deck",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-keys",
						children: KEY_ROWS.map((count, row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-key-row",
							children: Array.from({ length: count }, (_, key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mb-key" }, key))
						}, row))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-trackpad" })]
				})
			})]
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "home",
		className: "relative scroll-mt-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "draft-grid pointer-events-none absolute inset-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,34rem)] lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rise font-mono text-xs tracking-wide text-accent",
					children: "Electrical Engineering · CityUHK"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "rise rise-2 display mt-4 text-fg",
					children: "Tim Yau Cheng"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rise rise-3 mt-6 max-w-xl text-base leading-normal text-muted",
					children: "Undergraduate at City University of Hong Kong and a junior member of CityU\xA0UR, the underwater robotics team. I work across electrical engineering, hardware and robotics systems, and the software that sits next to them."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rise rise-4 mt-8 flex flex-col gap-3 sm:flex-row",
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
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rise rise-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MacBook, {})
			})]
		})]
	});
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
function Navbar() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("home");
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-line bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#home",
					className: "font-mono text-sm font-medium tracking-wide text-fg",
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "press inline-flex size-11 items-center justify-center rounded-full border border-line text-fg md:hidden",
					"aria-expanded": open,
					"aria-controls": "mobile-nav",
					onClick: () => setOpen((value) => !value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: open ? "Close menu" : "Open menu"
					}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
						className: "size-5",
						"aria-hidden": "true"
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "mobile-nav",
			className: "mobile-nav md:hidden",
			"data-open": open ? "true" : "false",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				inert: !open,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mx-auto flex max-w-6xl flex-col px-5 pb-4 sm:px-8",
					"aria-label": "Mobile",
					children: [sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${section.id}`,
						className: cn("flex h-11 items-center text-sm", active === section.id ? "text-fg" : "text-muted"),
						onClick: () => setOpen(false),
						children: section.label
					}, section.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: githubProfile,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "flex h-11 items-center text-sm text-muted",
						onClick: () => setOpen(false),
						children: "GitHub"
					})]
				})
			})
		})]
	});
}
function ProjectCard({ project }) {
	const featured = project.status === "featured";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("panel flex h-full flex-col", featured && "md:grid md:grid-cols-[11.5rem_minmax(0,1fr)] md:items-center md:gap-8"),
		children: [featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "panel-inset mb-6 flex items-center justify-center px-4 py-6 md:mb-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalogClock, { variant: "compact" })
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
						className: "press primary-action",
						children: ["Repository", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
							className: "size-4",
							"aria-hidden": "true"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs text-subtle",
						children: "Repository to be added"
					}), project.profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: project.profile,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "press secondary-action",
						children: ["GitHub profile", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
	] });
}
//#endregion
export { Home as component };
