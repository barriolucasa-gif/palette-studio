import type { StyleAnalysis } from "../types";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1] ?? "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Returns null when the backend isn't reachable or the API key isn't configured yet — never throws for that case. */
export async function analyzeStyle(file: File): Promise<StyleAnalysis | null> {
  try {
    const image = await fileToBase64(file);
    const res = await fetch(`${API_BASE}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image, mediaType: file.type }),
    });

    if (!res.ok) return null;
    const data = (await res.json()) as Omit<StyleAnalysis, "source">;
    return { ...data, source: "claude" };
  } catch {
    return null;
  }
}
