import { useMemo } from "react";
import { motion } from "framer-motion";

type ShapeKind = "circle" | "square" | "triangle";

type Shape = {
  kind: ShapeKind;
  top: number;
  left: number;
  size: number;
  colorVar: string;
  opacity: number;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
  rotate: number;
};

const COLOR_VARS = [
  "--dna-1",
  "--dna-2",
  "--dna-3",
  "--dna-4",
  "--dna-5",
  "--dna-6",
  "--dna-accent",
];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function generateShapes(count: number): Shape[] {
  const rand = seededRandom(42);
  const kinds: ShapeKind[] = ["circle", "square", "triangle"];
  return Array.from({ length: count }, (_, i) => ({
    kind: kinds[Math.floor(rand() * kinds.length)],
    top: rand() * 92,
    left: rand() * 96,
    size: 14 + rand() * 26,
    colorVar: COLOR_VARS[i % COLOR_VARS.length],
    opacity: 0.1 + rand() * 0.14,
    duration: 18 + rand() * 16,
    delay: rand() * 6,
    driftX: (rand() - 0.5) * 60,
    driftY: (rand() - 0.5) * 60,
    rotate: (rand() - 0.5) * 90,
  }));
}

export function FloatingShapes() {
  const shapes = useMemo(() => generateShapes(11), []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: `${shape.top}%`, left: `${shape.left}%` }}
          animate={{
            x: [0, shape.driftX, 0],
            y: [0, shape.driftY, 0],
            rotate: [0, shape.rotate, 0],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ShapeGlyph shape={shape} />
        </motion.div>
      ))}
    </div>
  );
}

function ShapeGlyph({ shape }: { shape: Shape }) {
  const { kind, size, colorVar, opacity } = shape;
  const color = `var(${colorVar})`;

  if (kind === "circle") {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          border: `1.5px solid ${color}`,
          opacity,
        }}
      />
    );
  }

  if (kind === "square") {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.18,
          border: `1.5px solid ${color}`,
          opacity,
          transform: "rotate(20deg)",
        }}
      />
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity }}>
      <polygon points="50,6 94,90 6,90" fill="none" stroke={color} strokeWidth={3.5} />
    </svg>
  );
}
