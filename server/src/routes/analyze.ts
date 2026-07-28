import { Router } from "express";
import { analyzeImageStyle, isConfigured } from "../lib/anthropic.js";

const ALLOWED_MEDIA_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export const analyzeRouter = Router();

analyzeRouter.post("/analyze", async (req, res) => {
  if (!isConfigured()) {
    res.status(503).json({
      error: "not_configured",
      message: "El servidor todavía no tiene configurada ANTHROPIC_API_KEY.",
    });
    return;
  }

  const { image, mediaType } = req.body ?? {};

  if (typeof image !== "string" || typeof mediaType !== "string") {
    res.status(400).json({ error: "invalid_request", message: "Se requieren 'image' (base64) y 'mediaType'." });
    return;
  }

  if (!ALLOWED_MEDIA_TYPES.has(mediaType)) {
    res.status(400).json({ error: "invalid_request", message: `Tipo de imagen no soportado: ${mediaType}` });
    return;
  }

  try {
    const analysis = await analyzeImageStyle(image, mediaType);
    res.json(analysis);
  } catch (err) {
    console.error("[analyze] error", err);
    res.status(502).json({ error: "upstream_error", message: "No se pudo completar el análisis de estilo." });
  }
});
