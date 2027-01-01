import { useEffect, useState, useRef, useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { githubProfile } from "@/data/projects";
import { cn } from "@/lib/cn";
import { cycleTheme, onThemeChange, isDarkNow } from "@/lib/theme";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
];

// Animated Hamburger to Cross component
const HamburgerCross = ({ isOpen }: { isOpen: boolean }) => {
  const topLineStyle = {
    transform: isOpen ? "rotate(45deg) translate(1px, 5px)" : "rotate(0) translate(0)",
    transformOrigin: "center",
    transition: "transform 300ms ease-in-out",
  };
  const middleLineStyle = {
    opacity: isOpen ? 0 : 1,
    transform: isOpen ? "scaleX(0)" : "scaleX(1)",
    transformOrigin: "center",
    transition: "opacity 300ms ease-in-out, transform 300ms ease-in-out",
  };
  const bottomLineStyle = {
    transform: isOpen ? "rotate(-45deg) translate(1px, -5px)" : "rotate(0) translate(0)",
    transformOrigin: "center",
    transition: "transform 300ms ease-in-out",
  };

  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className="size-5 text-fg" aria-hidden="true">
      <path
        d="M4 6h16"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        style={topLineStyle}
      />
      <path
        d="M4 12h16"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        style={middleLineStyle}
      />
      <path
        d="M4 18h16"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        style={bottomLineStyle}
      />
    </svg>
  );
};

// Subscribe to theme changes using a synchronous store for SSR compatibility
function useTheme() {
  const isDark = useSyncExternalStore(
    (callback) => onThemeChange(callback),
    () => isDarkNow(),
    () => false // SSR fallback - assume dark
  );
  return !isDark;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const isLight = useTheme();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const close = () => {
      if (media.matches) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    media.addEventListener("change", close);
    window.addEventListener("keydown", onKey);
    return () => {
      media.removeEventListener("change", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const getThemeIcon = (isLight: boolean) => {
    return isLight ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />;
  };

  const getThemeLabel = (isLight: boolean) => {
    return isLight ? "Light mode" : "Dark mode";
  };

  const handleMenuToggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className={cn(
            "font-mono text-sm font-medium tracking-wide text-fg transition-opacity",
            open && "pointer-events-none opacity-0",
          )}
        >
          TYC
          <span className="text-subtle"> / EE</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                "text-sm transition-colors duration-150",
                active === section.id ? "text-fg" : "text-muted hover:text-fg",
              )}
              aria-current={active === section.id ? "true" : undefined}
            >
              {section.label}
            </a>
          ))}
          <a
            href={githubProfile}
            target="_blank"
            rel="noreferrer noopener"
            className="text-sm text-muted transition-colors duration-150 hover:text-fg"
          >
            GitHub
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className={cn(
              "press inline-flex size-11 items-center justify-center rounded-full border border-line text-fg transition-all hover:bg-raised",
              open && "pointer-events-none opacity-0",
            )}
            aria-label={`Theme: ${getThemeLabel(isLight)}. Click to cycle.`}
            onClick={cycleTheme}
            title={`Theme: ${getThemeLabel(isLight)}`}
          >
            {getThemeIcon(isLight)}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            className="press inline-flex size-11 items-center justify-center text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu-overlay"
            onClick={handleMenuToggle}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <HamburgerCross isOpen={open} />
          </button>
        </div>
      </div>

      {/* Apple-style mobile menu: the background panel and links are animated
          independently so the menu appears to drop down from the header. */}
      <div
        ref={menuItemsRef}
        id="mobile-menu-overlay"
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-50 origin-top overflow-hidden bg-bg transition-[opacity,transform,visibility] duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden",
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-6 scale-y-95 opacity-0",
        )}
        role="dialog"
        aria-modal={open ? "true" : undefined}
        aria-hidden={!open}
        aria-label="Navigation menu"
      >
        <div
          className={cn(
            "relative z-10 h-full px-6 pt-12 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]",
            open ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0",
          )}
        >
          <nav className="flex flex-col items-start gap-5" aria-label="Mobile">
            {sections.map((section, index) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={cn(
                  "text-[2.25rem] font-medium leading-none tracking-tight transition-[opacity,transform,color] duration-1000",
                  active === section.id ? "text-fg" : "text-muted hover:text-fg",
                  open ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0",
                )}
                onClick={() => setOpen(false)}
                style={{
                  transitionDelay: open ? `${index * 100 + 100}ms` : `${(sections.length - index) * 55}ms`,
                }}
              >
                {section.label}
              </a>
            ))}
            <a
              href={githubProfile}
              target="_blank"
              rel="noreferrer noopener"
              className={cn(
                "text-[2.25rem] font-medium leading-none tracking-tight text-muted transition-[opacity,transform,color] duration-500 hover:text-fg",
                open ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0",
              )}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${sections.length * 55 + 90}ms` : "0ms" }}
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
