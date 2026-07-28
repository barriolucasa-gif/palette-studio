import { useState } from "react";
import { motion } from "framer-motion";
import type { StyleAnalysis, SwatchColor } from "../types";
import { readableTextColor } from "../lib/theme";
import { formatHsl, formatRgb, nearestColorName, rgbToHsl } from "../lib/colorFormat";
import { PreviewMockup } from "./PreviewMockup";

type Props = {
  imageUrl: string;
  palette: SwatchColor[];
  styleAnalysis: StyleAnalysis | null;
  onReset: () => void;
};

export function PaletteResult({ imageUrl, palette, styleAnalysis, onReset }: Props) {
  return (
    <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="lg:sticky lg:top-10 lg:self-start"
      >
        <span className="text-label">Fuente</span>
        <div className="glass mt-3 overflow-hidden rounded-[24px]">
          <img src={imageUrl} alt="Objeto analizado" className="block w-full object-cover" />
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-nav mt-5 flex items-center gap-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
        >
          ← Analizar otra imagen
        </button>
      </motion.div>

      <div className="flex flex-col gap-16">
        <div>
          <span className="text-label">Paleta extraída</span>
          <h2 className="text-page-title mt-2 text-[var(--text)]">El ADN visual de tu objeto</h2>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {palette.map((color, i) => (
              <SwatchCard key={color.hex + i} color={color} index={i} />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <span className="text-label">Estilo detectado</span>
            {styleAnalysis && (
              <span className="text-mono-label">
                {styleAnalysis.source === "claude" ? "Vía Claude Vision" : "Estimado localmente"}
              </span>
            )}
          </div>
          <div className="glass mt-4 rounded-[24px] p-6 sm:p-8">
            {styleAnalysis && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-5">
                  {styleAnalysis.styles.map((s) => (
                    <div key={s.label}>
                      <div className="mb-2 flex items-baseline justify-between">
                        <span className="text-body-lg text-[var(--text)]">{s.label}</span>
                        <span className="text-number-lg" style={{ color: "var(--dna-accent)" }}>
                          {Math.round(s.confidence * 100)}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--hairline-8)]">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: "var(--dna-accent)" }}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.round(s.confidence * 100)}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-body text-[var(--text-muted)]">
                  <span className="text-[var(--text)]">{styleAnalysis.dominantMaterial}.</span>{" "}
                  {styleAnalysis.texture}
                </p>
              </div>
            )}
          </div>
        </div>

        <div>
          <span className="text-label">Tu paleta en un producto real</span>
          <div className="mt-4">
            <PreviewMockup palette={palette} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SwatchCard({ color, index }: { color: SwatchColor; index: number }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const textColor = readableTextColor(color);
  const hsl = rgbToHsl(color.rgb);
  const name = nearestColorName(color.rgb);

  const rows: { label: string; value: string }[] = [
    { label: "HEX", value: color.hex.toUpperCase() },
    { label: "RGB", value: formatRgb(color.rgb) },
    { label: "HSL", value: formatHsl(hsl) },
  ];

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField((c) => (c === label ? null : c)), 1200);
    } catch {
      /* clipboard unavailable — silently ignore */
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="glass group overflow-hidden rounded-[22px]"
    >
      <div
        className="relative flex aspect-[5/4] items-end p-4"
        style={{
          backgroundColor: color.hex,
          backgroundImage: `linear-gradient(160deg, color-mix(in srgb, ${color.hex} 85%, white) 0%, ${color.hex} 55%, color-mix(in srgb, ${color.hex} 80%, black) 100%)`,
        }}
      >
        <span
          className="text-card-title relative"
          style={{ color: textColor }}
        >
          {name}
        </span>
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 60px 10px ${color.hex}` }}
        />
      </div>

      <div className="flex flex-col divide-y divide-[var(--hairline-6)]">
        {rows.map((row) => (
          <button
            key={row.label}
            type="button"
            onClick={() => copy(row.label, row.value)}
            className="flex items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[var(--hairline-4)]"
          >
            <span className="text-mono-label">{row.label}</span>
            <span className="text-mono-color text-[var(--text)]">
              {copiedField === row.label ? "Copiado ✓" : row.value}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
