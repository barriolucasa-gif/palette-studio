import type { StyleAnalysis, SwatchColor } from "../types";
import { rgbToHsl } from "./colorFormat";

type StyleLabel = "Industrial" | "Mid-Century" | "Minimalista" | "Escandinavo" | "Bohemio" | "Contemporáneo";

function isWarmHue(h: number): boolean {
  return h <= 60 || h >= 330;
}

function isEarthyHue(h: number): boolean {
  return h >= 20 && h <= 100;
}

/**
 * Deterministic, zero-cost stand-in for the Claude Vision call — scores a small
 * set of design styles from the palette's own hue/saturation/lightness stats.
 * Not real style detection, but gives the portfolio demo a complete, coherent
 * result with no API key and no cost.
 */
export function estimateStyle(palette: SwatchColor[]): StyleAnalysis {
  const hsl = palette.map((c) => rgbToHsl(c.rgb));
  const n = hsl.length;

  const avgSat = hsl.reduce((sum, [, s]) => sum + s, 0) / n;
  const avgLight = hsl.reduce((sum, [, , l]) => sum + l, 0) / n;
  const neutralRatio = hsl.filter(([, s]) => s < 14).length / n;
  const warmRatio = hsl.filter(([h]) => isWarmHue(h)).length / n;
  const earthyRatio = hsl.filter(([h]) => isEarthyHue(h)).length / n;
  const lights = hsl.map(([, , l]) => l);
  const contrast = Math.max(...lights) - Math.min(...lights);

  const scores: Record<StyleLabel, number> = {
    Minimalista: neutralRatio * 0.55 + (avgLight / 100) * 0.35 + (1 - avgSat / 100) * 0.1,
    Industrial: neutralRatio * 0.45 + (1 - avgLight / 100) * 0.4 + (contrast / 100) * 0.15,
    Escandinavo: (avgLight / 100) * 0.5 + (1 - avgSat / 100) * 0.3 + earthyRatio * 0.2,
    "Mid-Century": earthyRatio * 0.5 + (avgSat / 100) * 0.3 + warmRatio * 0.2,
    Bohemio: (avgSat / 100) * 0.5 + warmRatio * 0.35 + (contrast / 100) * 0.15,
    Contemporáneo: 0.3 + (1 - Math.abs(avgLight - 55) / 100) * 0.25,
  };

  const ranked = (Object.entries(scores) as [StyleLabel, number][]).sort((a, b) => b[1] - a[1]);
  const top = ranked.slice(0, 3);
  const total = top.reduce((sum, [, score]) => sum + score, 0) || 1;
  const styles = top.map(([label, score]) => ({ label, confidence: score / total }));

  const dominantMaterial = neutralRatio > 0.5 && avgLight < 45
    ? "Metal y hormigón"
    : earthyRatio > 0.45 && avgSat > 25
      ? "Madera cálida"
      : avgLight > 70 && avgSat < 25
        ? "Textil claro y cerámica mate"
        : "Superficie mixta con textura natural";

  const texture = contrast > 55
    ? "Alto contraste entre luces y sombras — superficie con relieve marcado."
    : avgSat < 15
      ? "Textura uniforme y mate, con muy poca saturación."
      : "Textura suave con variaciones cromáticas graduales.";

  const keywordMap: Record<StyleLabel, string> = {
    Industrial: "industrial interior",
    "Mid-Century": "mid century modern",
    Minimalista: "minimalist design",
    Escandinavo: "scandinavian interior",
    Bohemio: "bohemian decor",
    Contemporáneo: "modern interior",
  };
  const keywords = [...new Set(top.map(([label]) => keywordMap[label]))];

  return { styles, dominantMaterial, texture, keywords, source: "heuristic" };
}
