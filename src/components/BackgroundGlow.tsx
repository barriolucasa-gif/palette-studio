export function BackgroundGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--color-bg)]">
      <div
        className="bg-blob animate-drift-a absolute -left-[10%] -top-[15%] h-[55vw] w-[55vw] rounded-full opacity-40 mix-blend-screen blur-[120px]"
        style={{ backgroundColor: "var(--dna-1)" }}
      />
      <div
        className="bg-blob animate-drift-b absolute -right-[15%] top-[10%] h-[45vw] w-[45vw] rounded-full opacity-30 mix-blend-screen blur-[130px]"
        style={{ backgroundColor: "var(--dna-4)" }}
      />
      <div
        className="bg-blob animate-drift-c absolute bottom-[-20%] left-[20%] h-[50vw] w-[50vw] rounded-full opacity-25 mix-blend-screen blur-[140px]"
        style={{ backgroundColor: "var(--dna-2)" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-bg)_78%)]" />
    </div>
  );
}
