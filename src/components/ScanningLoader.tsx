import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SwatchColor } from "../types";

const STEPS = [
  "Calibrando sensor óptico",
  "Muestreando pigmento dominante",
  "Leyendo densidad de textura",
  "Comparando contra referencias de estilo",
  "Compilando ADN visual",
];

type Props = {
  imageUrl: string;
  palette: SwatchColor[];
};

export function ScanningLoader({ imageUrl, palette }: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const revealed = palette.length > 0;

  useEffect(() => {
    const id = setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    }, 700);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center gap-10 py-6">
      <span className="text-label">Analizando</span>

      <div className="relative w-full max-w-xl">
        <motion.div
          className="absolute -inset-8 rounded-[40px] opacity-60 blur-3xl"
          style={{ background: "conic-gradient(from 0deg, var(--dna-accent), transparent 55%)" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        />

        <div className="glass-strong relative overflow-hidden rounded-[28px]">
          <motion.img
            src={imageUrl}
            alt="Objeto a analizar"
            className="block w-full object-cover"
            animate={{ filter: revealed ? "grayscale(0%) saturate(1.08)" : "grayscale(100%) saturate(1)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "12.5% 12.5%",
            }}
          />

          <div className="pointer-events-none absolute inset-0 bg-black/15" />

          {!revealed && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 h-28"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, color-mix(in srgb, var(--dna-accent) 60%, white) 45%, transparent)",
              }}
              animate={{ top: ["-15%", "110%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
          )}

          {revealed && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{ background: "radial-gradient(circle, white, transparent 70%)" }}
            />
          )}

          {[
            "left-4 top-4",
            "right-4 top-4 rotate-90",
            "bottom-4 left-4 -rotate-90",
            "bottom-4 right-4 rotate-180",
          ].map((pos) => (
            <svg
              key={pos}
              className={`pointer-events-none absolute h-5 w-5 text-white/70 ${pos}`}
              viewBox="0 0 16 16"
              fill="none"
            >
              <path d="M0 0H8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M0 0V8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ))}
        </div>

        <div className="mt-8 flex h-14 items-center justify-center gap-3">
          <AnimatePresence>
            {revealed &&
              palette.map((color, i) => (
                <motion.span
                  key={color.hex + i}
                  initial={{ opacity: 0, y: -70, scale: 0.3 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.09, type: "spring", stiffness: 260, damping: 16 }}
                  className="h-9 w-9 rounded-full sm:h-11 sm:w-11"
                  style={{ backgroundColor: color.hex, boxShadow: `0 0 28px -2px ${color.hex}` }}
                />
              ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex h-6 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={stepIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="text-mono-label"
          >
            {STEPS[stepIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
