import type { SwatchColor } from "../types";
import { rgbToHsl, vividness } from "./colorFormat";

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function readableTextColor(color: SwatchColor): "#0b0b0d" | "#ffffff" {
  return relativeLuminance(color.rgb) > 0.5 ? "#0b0b0d" : "#ffffff";
}

function pickAccent(palette: SwatchColor[]): SwatchColor {
  return [...palette].sort((a, b) => vividness(rgbToHsl(b.rgb)) - vividness(rgbToHsl(a.rgb)))[0];
}

const SLOTS = ["--dna-1", "--dna-2", "--dna-3", "--dna-4", "--dna-5", "--dna-6"];

/** Tints the ambient background with the extracted palette by writing CSS variables to the root. */
export function applyPaletteTheme(palette: SwatchColor[]): void {
  const root = document.documentElement.style;
  SLOTS.forEach((slot, i) => {
    if (palette[i]) root.setProperty(slot, palette[i].hex);
  });
  if (palette.length > 0) {
    root.setProperty("--dna-accent", pickAccent(palette).hex);
  }
}

export function resetPaletteTheme(): void {
  const root = document.documentElement.style;
  [...SLOTS, "--dna-accent"].forEach((slot) => root.removeProperty(slot));
}
