import { useCallback, useRef } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";

type Props = {
  onImageSelected: (file: File) => void;
};

export function ImageUpload({ onImageSelected }: Props) {
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted[0]) onImageSelected(accepted[0]);
    },
    [onImageSelected],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
    noClick: false,
  });

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-14 py-10 text-center">
      <div className="flex flex-col items-center gap-5">
        <span className="text-label">Análisis visual con IA</span>
        <h1 className="text-hero text-[var(--text)]">
          El ADN visual de <span style={{ color: "var(--dna-accent)" }}>cualquier objeto</span>
        </h1>
        <p className="text-body-lg max-w-xl text-[var(--text-muted)]">
          Subí una foto de un mueble, objeto o espacio. Extraemos su paleta, textura y estilo de
          diseño al instante — todo en tu navegador.
        </p>
      </div>

      <div className="w-full">
        <div
          {...getRootProps()}
          className={[
            "glass group relative flex w-full cursor-pointer flex-col items-center justify-center gap-6",
            "rounded-[28px] px-8 py-20 transition-all duration-200 sm:py-28",
            isDragActive
              ? "scale-[1.01] border-[var(--hairline-20)]"
              : "hover:border-[var(--hairline-15)]",
          ].join(" ")}
        >
          <input {...getInputProps()} />

          <motion.div
            animate={isDragActive ? { scale: 1.08, opacity: 1 } : { scale: 1, opacity: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="flex h-20 w-20 items-center justify-center rounded-2xl"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, var(--dna-accent), transparent 70%)",
              boxShadow: "0 0 40px -4px var(--dna-accent)",
            }}
          >
            <UploadIcon />
          </motion.div>

          <div className="flex flex-col items-center gap-2">
            <p className="text-card-title text-[var(--text)]">
              {isDragActive ? "Soltá la imagen acá" : "Arrastrá una imagen"}
            </p>
            <p className="text-secondary">o tocá para elegir un archivo — JPG, PNG o WEBP</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-[var(--hairline-8)]" />
          <span className="text-mono-label">o</span>
          <span className="h-px flex-1 bg-[var(--hairline-8)]" />
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="text-button glass rounded-full px-6 py-3 text-[var(--text)] transition-all duration-200 hover:scale-[1.02] hover:border-[var(--hairline-20)] active:scale-[0.98]"
          >
            Usar la cámara
          </button>
        </div>
      </div>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onImageSelected(file);
        }}
      />
    </div>
  );
}

function UploadIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M14 18V6M14 6L9 11M14 6L19 11"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 20v1.5A2.5 2.5 0 0 0 8.5 24h11a2.5 2.5 0 0 0 2.5-2.5V20"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
