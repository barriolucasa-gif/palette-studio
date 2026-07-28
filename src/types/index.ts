export type SwatchColor = {
  hex: string;
  rgb: [number, number, number];
};

export type MaterialDNA = {
  imageUrl: string;
  palette: SwatchColor[];
  dominant: SwatchColor;
};

export type AppStage = "upload" | "scanning" | "result";

export type StyleAnalysis = {
  styles: { label: string; confidence: number }[];
  dominantMaterial: string;
  texture: string;
  keywords: string[];
  /** Whether this came from the paid Claude Vision call or the free local heuristic. */
  source: "claude" | "heuristic";
};
