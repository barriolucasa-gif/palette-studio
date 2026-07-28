import { getPaletteSync } from "colorthief";
import type { SwatchColor } from "../types";

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function extractPalette(img: HTMLImageElement, count = 6): SwatchColor[] {
  const colors = getPaletteSync(img, { colorCount: count, quality: 4 });
  if (!colors || colors.length === 0) return [];

  return colors.slice(0, count).map((c) => ({
    hex: c.hex(),
    rgb: c.array(),
  }));
}
