import { cn } from "@/lib/cn";

/** Vertex mark: a faceted orange "V". */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path d="M2 4h10l4 8.5L20 4h10L16 29Z" className="fill-primary-500" />
      <path d="M2 4h10l4 8.5V29Z" className="fill-primary-600" />
    </svg>
  );
}

export function Logo({
  size = "md",
  className,
}: {
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold tracking-tight text-neutral-900",
        size === "lg" ? "gap-3 text-[2rem]" : "gap-2 text-heading-3 font-semibold",
        className,
      )}
    >
      <LogoMark size={size === "lg" ? 44 : 28} />
      Vertex
    </span>
  );
}
