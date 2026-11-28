/* Light / dark theme switch.
   The saved choice (or the system setting) is applied before the page draws
   by the inline script in index.html; this button flips and remembers it. */
import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const KEY = "pinnacle-theme";
const listeners = new Set();
const root = () => document.documentElement;
const current = () => (root().dataset.theme === "dark" ? "dark" : "light");

function applyTheme(theme, remember) {
  root().dataset.theme = theme;
  root().style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#070f1c" : "#ffffff");
  if (remember) {
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  }
  listeners.forEach((l) => l());
}

// Follow the system setting until the visitor picks a theme themselves
if (typeof window !== "undefined") {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {
      /* ignore */
    }
    if (!saved) applyTheme(e.matches ? "dark" : "light", false);
  });
}

const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, () => "light");
  const next = theme === "dark" ? "light" : "dark";

  const onClick = (e) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      applyTheme(next, true);
      return;
    }
    // Reveal the new theme in a circle growing out of the button
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(() => applyTheme(next, true));
    transition.ready
      .then(() => {
        root().animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      className="m-theme-toggle"
      onClick={onClick}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <Moon size={19} className="m-icon-moon" aria-hidden="true" />
      <Sun size={19} className="m-icon-sun" aria-hidden="true" />
    </button>
  );
}
