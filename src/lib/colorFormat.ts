export type RGB = [number, number, number];
export type HSL = [number, number, number];

export function rgbToHsl([r, g, b]: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;

  if (d === 0) return [0, 0, Math.round(l * 100)];

  const s = d / (1 - Math.abs(2 * l - 1));
  let h: number;
  switch (max) {
    case rn:
      h = ((gn - bn) / d) % 6;
      break;
    case gn:
      h = (bn - rn) / d + 2;
      break;
    default:
      h = (rn - gn) / d + 4;
  }
  h = Math.round(h * 60);
  if (h < 0) h += 360;

  return [h, Math.round(s * 100), Math.round(l * 100)];
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

export function formatHsl(hsl: HSL): string {
  return `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`;
}

/** How vivid a color reads — used to pick the strongest accent out of a palette. */
export function vividness([, s, l]: HSL): number {
  return s * (1 - Math.abs(l - 55) / 100);
}

// Designer-facing name table — curated for material/interior/product vocabulary
// rather than exhaustive X11 names. Matched by nearest Euclidean distance in RGB.
const NAMED_COLORS: { name: string; rgb: RGB }[] = [
  { name: "Negro carbón", rgb: [17, 17, 19] },
  { name: "Grafito", rgb: [42, 42, 46] },
  { name: "Antracita", rgb: [58, 58, 64] },
  { name: "Gris piedra", rgb: [110, 110, 116] },
  { name: "Gris niebla", rgb: [168, 168, 174] },
  { name: "Plata", rgb: [200, 202, 206] },
  { name: "Blanco hueso", rgb: [244, 241, 234] },
  { name: "Blanco puro", rgb: [253, 253, 253] },
  { name: "Crema", rgb: [238, 227, 203] },
  { name: "Arena", rgb: [219, 196, 158] },
  { name: "Beige cálido", rgb: [209, 186, 150] },
  { name: "Camel", rgb: [193, 154, 107] },
  { name: "Terracota", rgb: [196, 108, 74] },
  { name: "Ladrillo", rgb: [156, 74, 54] },
  { name: "Óxido", rgb: [138, 58, 38] },
  { name: "Marrón cuero", rgb: [102, 62, 40] },
  { name: "Chocolate", rgb: [74, 44, 30] },
  { name: "Espresso", rgb: [45, 30, 24] },
  { name: "Mostaza", rgb: [205, 160, 46] },
  { name: "Ámbar", rgb: [224, 150, 43] },
  { name: "Ocre", rgb: [176, 128, 41] },
  { name: "Dorado", rgb: [212, 175, 92] },
  { name: "Latón", rgb: [181, 154, 96] },
  { name: "Coral", rgb: [230, 121, 101] },
  { name: "Salmón", rgb: [235, 158, 141] },
  { name: "Rosa polvo", rgb: [222, 180, 178] },
  { name: "Rosa vivo", rgb: [220, 90, 130] },
  { name: "Magenta", rgb: [190, 45, 120] },
  { name: "Vino", rgb: [104, 34, 48] },
  { name: "Borgoña", rgb: [86, 24, 38] },
  { name: "Rojo tierra", rgb: [163, 52, 42] },
  { name: "Rojo vivo", rgb: [206, 45, 40] },
  { name: "Naranja", rgb: [227, 108, 45] },
  { name: "Calabaza", rgb: [201, 95, 35] },
  { name: "Verde oliva", rgb: [110, 117, 61] },
  { name: "Verde salvia", rgb: [141, 156, 124] },
  { name: "Verde musgo", rgb: [82, 94, 58] },
  { name: "Verde bosque", rgb: [45, 79, 55] },
  { name: "Verde esmeralda", rgb: [30, 122, 84] },
  { name: "Verde menta", rgb: [154, 209, 176] },
  { name: "Verde lima", rgb: [163, 209, 79] },
  { name: "Verde azulado", rgb: [58, 122, 118] },
  { name: "Petróleo", rgb: [32, 76, 82] },
  { name: "Turquesa", rgb: [58, 168, 168] },
  { name: "Cian", rgb: [70, 190, 202] },
  { name: "Celeste", rgb: [150, 200, 224] },
  { name: "Azul cielo", rgb: [96, 160, 214] },
  { name: "Azul medio", rgb: [58, 110, 178] },
  { name: "Azul marino", rgb: [30, 54, 96] },
  { name: "Azul noche", rgb: [18, 30, 54] },
  { name: "Índigo", rgb: [64, 62, 138] },
  { name: "Lavanda", rgb: [172, 165, 214] },
  { name: "Malva", rgb: [148, 118, 150] },
  { name: "Violeta", rgb: [110, 68, 146] },
  { name: "Ciruela", rgb: [78, 42, 74] },
  { name: "Taupe", rgb: [138, 122, 106] },
  { name: "Gris cálido", rgb: [138, 132, 116] },
  { name: "Gris azulado", rgb: [110, 122, 134] },
  { name: "Piel", rgb: [232, 197, 165] },
  { name: "Nude", rgb: [222, 186, 158] },
];

export function nearestColorName(rgb: RGB): string {
  let best = NAMED_COLORS[0];
  let bestDist = Infinity;
  for (const candidate of NAMED_COLORS) {
    const d =
      (rgb[0] - candidate.rgb[0]) ** 2 +
      (rgb[1] - candidate.rgb[1]) ** 2 +
      (rgb[2] - candidate.rgb[2]) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = candidate;
    }
  }
  return best.name;
}
