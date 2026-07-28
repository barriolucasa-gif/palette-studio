import type { SwatchColor } from "../types";
import { readableTextColor } from "../lib/theme";

type Props = {
  palette: SwatchColor[];
};

export function PreviewMockup({ palette }: Props) {
  if (palette.length < 4) return null;

  const bg = palette[0];
  const surface = palette[2] ?? palette[0];
  const accent = palette[4] ?? palette[1];
  const ink = palette[5] ?? palette[1];

  const bgText = readableTextColor(bg);

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/10 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-black/40 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="ml-3 flex-1 rounded-full bg-white/5 px-3 py-1">
          <span className="text-mono-label">tuproducto.com</span>
        </div>
      </div>

      <div style={{ backgroundColor: bg.hex, color: bgText }} className="p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: accent.hex }} />
            <span className="text-nav font-semibold">Producto</span>
          </div>
          <div className="hidden items-center gap-6 sm:flex">
            <span className="text-nav opacity-70">Features</span>
            <span className="text-nav opacity-70">Precios</span>
            <span
              className="text-button rounded-full px-4 py-1.5"
              style={{ backgroundColor: accent.hex, color: readableTextColor(accent) }}
            >
              Empezar
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:mt-16">
          <h3 className="text-section-title max-w-md">Tu paleta, en un producto real.</h3>
          <p className="text-body max-w-sm opacity-70">
            Así se vería esta combinación de colores aplicada a una interfaz — nav, botones y
            superficies usando el ADN visual que extrajiste.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:mt-12">
          {palette.slice(0, 3).map((c, i) => (
            <div
              key={c.hex + i}
              className="rounded-2xl p-4"
              style={{ backgroundColor: surface.hex, color: readableTextColor(surface) }}
            >
              <span
                className="text-number-lg block"
                style={{ color: i === 0 ? accent.hex : ink.hex }}
              >
                {["24%", "3.2x", "98"][i]}
              </span>
              <span className="text-secondary" style={{ color: "currentColor", opacity: 0.6 }}>
                {["Conversión", "Retención", "NPS"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
