interface MonogramMarkProps {
  size?: "sm" | "md" | "lg";
}

export default function MonogramMark({ size = "md" }: MonogramMarkProps) {
  const dimensions =
    size === "sm"
      ? "h-8 w-8 text-xs"
      : size === "lg"
      ? "h-16 w-16 text-xl"
      : "h-10 w-10 text-sm";

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-md bg-ink font-serif font-medium tracking-tight text-paper ${dimensions}`}
      aria-hidden="true"
    >
      AA
    </div>
  );
}
