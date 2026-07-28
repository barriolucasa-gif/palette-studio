import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImageUpload } from "./components/ImageUpload";
import { ScanningLoader } from "./components/ScanningLoader";
import { PaletteResult } from "./components/PaletteResult";
import { BackgroundGlow } from "./components/BackgroundGlow";
import { FloatingShapes } from "./components/FloatingShapes";
import { ThemeToggle } from "./components/ThemeToggle";
import { extractPalette, loadImage } from "./lib/colorExtraction";
import { applyPaletteTheme, resetPaletteTheme } from "./lib/theme";
import { analyzeStyle } from "./lib/api";
import { estimateStyle } from "./lib/styleHeuristic";
import { useColorScheme } from "./hooks/useColorScheme";
import type { AppStage, StyleAnalysis, SwatchColor } from "./types";

const MIN_SCAN_MS = 3800;

function App() {
  const { scheme, toggle } = useColorScheme();
  const [stage, setStage] = useState<AppStage>("upload");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [palette, setPalette] = useState<SwatchColor[]>([]);
  const [styleAnalysis, setStyleAnalysis] = useState<StyleAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const handleImageSelected = useCallback(async (file: File) => {
    setError(null);
    setPalette([]);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setImageUrl(url);
    setStage("scanning");

    const started = Date.now();

    try {
      const stylePromise = analyzeStyle(file);
      const img = await loadImage(url);
      const extracted = extractPalette(img, 6);
      if (extracted.length === 0) throw new Error("No se pudo extraer una paleta de esta imagen.");

      // Reveal the real palette as soon as it's known — the ambient glow and
      // the scanning particles both react to it while the pacing delay plays out.
      applyPaletteTheme(extracted);
      setPalette(extracted);

      const elapsed = Date.now() - started;
      if (elapsed < MIN_SCAN_MS) {
        await new Promise((r) => setTimeout(r, MIN_SCAN_MS - elapsed));
      }

      setStyleAnalysis((await stylePromise) ?? estimateStyle(extracted));
      setStage("result");
    } catch (err) {
      console.error(err);
      setError("No pudimos analizar esa imagen. Probá con otra foto.");
      resetPaletteTheme();
      setStage("upload");
    }
  }, []);

  const handleReset = useCallback(() => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = null;
    setImageUrl(null);
    setPalette([]);
    setStyleAnalysis(null);
    setError(null);
    resetPaletteTheme();
    setStage("upload");
  }, []);

  return (
    <div className="grain relative flex min-h-svh flex-col">
      <BackgroundGlow />
      <FloatingShapes />

      <header className="flex items-center justify-between gap-4 px-6 py-6 sm:px-10 lg:px-14">
        <span className="text-card-title whitespace-nowrap text-[var(--text)]">Palette Studio</span>
        <div className="flex items-center gap-4">
          <span className="text-nav hidden text-[var(--text-muted)] sm:inline">Portfolio · Prototipo</span>
          <ThemeToggle scheme={scheme} onToggle={toggle} />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-10 sm:px-10 lg:px-14">
        <div className="w-full max-w-6xl">
          <AnimatePresence mode="wait">
            {stage === "upload" && (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {error && (
                  <p className="text-secondary mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
                    {error}
                  </p>
                )}
                <ImageUpload onImageSelected={handleImageSelected} />
              </motion.div>
            )}

            {stage === "scanning" && imageUrl && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center"
              >
                <ScanningLoader imageUrl={imageUrl} palette={palette} />
              </motion.div>
            )}

            {stage === "result" && imageUrl && (
              <motion.div
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full"
              >
                <PaletteResult
                  imageUrl={imageUrl}
                  palette={palette}
                  styleAnalysis={styleAnalysis}
                  onReset={handleReset}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="px-6 py-8 text-center sm:px-10">
        <span className="text-mono-label">
          Análisis de color en el navegador — sin subir tu imagen a ningún servidor
        </span>
      </footer>
    </div>
  );
}

export default App;
