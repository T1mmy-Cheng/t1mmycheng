import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { githubProfile } from "@/data/projects";
import { cn } from "@/lib/cn";
import { getCurrentMode, cycleTheme, onThemeChange } from "@/lib/theme";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [themeMode, setThemeMode] = useState(() => getCurrentMode());

  useEffect(() => {
    return onThemeChange(() => setThemeMode(getCurrentMode()));
  }, []);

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

  const getThemeIcon = (mode: ReturnType<typeof getCurrentMode>) => {
    switch (mode) {
      case "light":
        return <Sun className="size-5" aria-hidden="true" />;
      case "dark":
        return <Moon className="size-5" aria-hidden="true" />;
    }
  };

  const getThemeLabel = (mode: ReturnType<typeof getCurrentMode>) => {
    switch (mode) {
      case "light":
        return "Light mode";
      case "dark":
        return "Dark mode";
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="font-mono text-sm font-medium tracking-wide text-fg">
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
            className="press inline-flex size-11 items-center justify-center rounded-full border border-line text-fg hover:bg-raised transition-colors"
            aria-label={`Theme: ${getThemeLabel(themeMode)}. Click to cycle.`}
            onClick={cycleTheme}
            title={`Theme: ${getThemeLabel(themeMode)}`}
          >
            {getThemeIcon(themeMode)}
          </button>
          <button
            type="button"
            className="press inline-flex size-11 items-center justify-center rounded-full border border-line text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <div id="mobile-nav" className="mobile-nav md:hidden" data-open={open ? "true" : "false"}>
        <div inert={!open}>
          <nav className="mx-auto flex max-w-6xl flex-col px-5 pb-4 sm:px-8" aria-label="Mobile">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={cn(
                  "flex h-11 items-center text-sm",
                  active === section.id ? "text-fg" : "text-muted",
                )}
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            ))}
            <a
              href={githubProfile}
              target="_blank"
              rel="noreferrer noopener"
              className="flex h-11 items-center text-sm text-muted"
              onClick={() => setOpen(false)}
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
