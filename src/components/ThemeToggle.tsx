import { motion, AnimatePresence } from "framer-motion";
import type { ColorScheme } from "../hooks/useColorScheme";

type Props = {
  scheme: ColorScheme;
  onToggle: () => void;
};

export function ThemeToggle({ scheme, onToggle }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={scheme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="glass relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <AnimatePresence mode="wait" initial={false}>
        {scheme === "dark" ? (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <MoonIcon />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <SunIcon />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M15.5 10.5A6.5 6.5 0 0 1 7.5 2.5a6.5 6.5 0 1 0 8 8Z"
        stroke="var(--text)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="3.6" stroke="var(--text)" strokeWidth="1.4" />
      <g stroke="var(--text)" strokeWidth="1.4" strokeLinecap="round">
        <path d="M9 1.5v2" />
        <path d="M9 14.5v2" />
        <path d="M1.5 9h2" />
        <path d="M14.5 9h2" />
        <path d="M3.8 3.8l1.4 1.4" />
        <path d="M12.8 12.8l1.4 1.4" />
        <path d="M3.8 14.2l1.4-1.4" />
        <path d="M12.8 5.2l1.4-1.4" />
      </g>
    </svg>
  );
}
