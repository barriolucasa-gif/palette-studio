import "dotenv/config";
import express from "express";
import cors from "cors";
import { analyzeRouter } from "./routes/analyze.js";
import { isConfigured } from "./lib/anthropic.js";

const PORT = Number(process.env.PORT) || 3001;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "http://localhost:5183")
  .split(",")
  .map((origin) => origin.trim());

const app = express();

app.use(cors({ origin: ALLOWED_ORIGINS }));
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, anthropicConfigured: isConfigured() });
});

app.use("/api", analyzeRouter);

app.listen(PORT, () => {
  console.log(`[palette-studio-server] listening on http://localhost:${PORT}`);
  console.log(`[palette-studio-server] ANTHROPIC_API_KEY configured: ${isConfigured()}`);
});
