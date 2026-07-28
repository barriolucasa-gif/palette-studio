import Anthropic from "@anthropic-ai/sdk";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5";

let client: Anthropic | null = null;

export function isConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

function getClient(): Anthropic {
  if (!client) {
    client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return client;
}

export type StyleAnalysis = {
  styles: { label: string; confidence: number }[];
  dominantMaterial: string;
  texture: string;
  keywords: string[];
};

const STYLE_SCHEMA = {
  type: "object",
  properties: {
    styles: {
      type: "array",
      description:
        "2-3 design style classifications ranked by confidence, e.g. Industrial, Mid-Century, Minimalista, Escandinavo, Bohemio, Contemporáneo. Confidences need not sum to 1.",
      items: {
        type: "object",
        properties: {
          label: { type: "string" },
          confidence: { type: "number" },
        },
        required: ["label", "confidence"],
        additionalProperties: false,
      },
    },
    dominantMaterial: {
      type: "string",
      description: "Dominant material or texture, e.g. 'Madera de roble', 'Metal cepillado', 'Lino'.",
    },
    texture: {
      type: "string",
      description: "One short sentence describing the visual texture/finish.",
    },
    keywords: {
      type: "array",
      description: "3-5 English keywords usable to search a stock-photo API for matching mood/reference images.",
      items: { type: "string" },
    },
  },
  required: ["styles", "dominantMaterial", "texture", "keywords"],
  additionalProperties: false,
};

export async function analyzeImageStyle(base64Data: string, mediaType: string): Promise<StyleAnalysis> {
  const response = await getClient().messages.create({
    model: MODEL,
    max_tokens: 1024,
    output_config: {
      effort: "low",
      format: { type: "json_schema", schema: STYLE_SCHEMA },
    },
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: { type: "base64", media_type: mediaType as "image/jpeg", data: base64Data },
          },
          {
            type: "text",
            text: "Analizá el estilo de diseño, el material dominante y la textura de este objeto/mueble/espacio.",
          },
        ],
      },
    ],
  });

  const block = response.content.find((b) => b.type === "text");
  if (!block || block.type !== "text") {
    throw new Error("Claude no devolvió una respuesta de texto");
  }

  return JSON.parse(block.text) as StyleAnalysis;
}
