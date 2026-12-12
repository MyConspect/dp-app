import { DevPrimerMark } from "@/components/brand/devprimer-mark";

export function DevPrimerLogo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span
      className={["inline-flex items-center gap-1.5 text-foreground", className]
        .filter(Boolean)
        .join(" ")}
    >
      <DevPrimerMark
        className={["shrink-0", markClassName ?? "size-5"]
          .filter(Boolean)
          .join(" ")}
      />
      <span className="hidden text-[15px] font-semibold leading-none tracking-tight md:inline">
        DevPrimer
      </span>
    </span>
  );
}