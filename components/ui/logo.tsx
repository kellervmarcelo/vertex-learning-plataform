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

const logoSizes = {
  /** Compact navigation, as in the design system. */
  md: { mark: 28, text: "gap-2 text-heading-3" },
  /** Site header. */
  header: { mark: 34, text: "gap-2.5 text-2xl" },
  /** Design system cover. */
  lg: { mark: 44, text: "gap-3 text-[2rem]" },
};

export function Logo({
  size = "md",
  className,
}: {
  size?: keyof typeof logoSizes;
  className?: string;
}) {
  const { mark, text } = logoSizes[size];
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold tracking-tight text-neutral-900",
        text,
        className,
      )}
    >
      <LogoMark size={mark} />
      Vertex
    </span>
  );
}
