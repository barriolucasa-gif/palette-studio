# Palette Studio

Subí una foto de un objeto, mueble o espacio y extraé su ADN visual: paleta de colores, textura
dominante y estilo de diseño — todo procesado en el navegador, sin costo y sin backend obligatorio.

**[Ver demo en vivo →](https://barriolucasa-gif.github.io/palette-studio/)**

## Qué hace

- Extrae 6 colores dominantes de cualquier imagen (drag & drop o cámara) usando `colorthief`, 100%
  client-side — la imagen nunca sale del navegador.
- Muestra cada color como HEX / RGB / HSL con nombre y copiado con un click.
- Estima el estilo de diseño (Industrial, Escandinavo, Minimalista, etc.) con una heurística local
  basada en la saturación/luminosidad/tono de la paleta — gratis, sin API key, para siempre.
- Genera una mini vista previa de producto usando la paleta extraída.
- Dark mode / light mode con persistencia, fondo animado con mesh gradients y formas geométricas
  flotando sutilmente, coloreado dinámicamente según la imagen analizada.

## Stack

React + TypeScript + Vite · Tailwind CSS v4 · Framer Motion · `colorthief`

## Desarrollo local

```bash
npm install
npm run dev
```

## Integración opcional con Claude Vision (backend)

El repo incluye un backend Express (`server/`) que puede reemplazar la heurística local por una
clasificación de estilo real vía Claude Vision. Es completamente opcional — la app funciona por
completo sin él.

```bash
cd server
cp .env.example .env   # completá ANTHROPIC_API_KEY
npm install
npm run dev
```

Con el backend corriendo en `localhost:3001`, el frontend lo detecta automáticamente vía el proxy
de Vite (`/api/*`) en desarrollo. La key nunca se expone al navegador — el frontend solo consume el
endpoint propio.
