interface MonogramMarkProps {
  size?: "sm" | "md" | "lg";
}

export default function MonogramMark({ size = "md" }: MonogramMarkProps) {
  const dimensions =
    size === "sm"
      ? "h-9 w-9 text-xs rounded-xl"
      : size === "lg"
      ? "h-20 w-20 text-2xl rounded-2xl"
      : "h-11 w-11 text-sm rounded-xl";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center border border-emerald-500/35 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/50 font-display font-extrabold tracking-tight text-slate-50 shadow-[0_0_24px_-6px_rgba(16,185,129,0.45)] ${dimensions}`}
      aria-hidden="true"
    >
      <span>AA</span>
      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-obsidian-950 bg-emerald-400" />
    </div>
  );
}
