import { cn } from "@/lib/cn";

export function ProgressBar({
  value,
  label,
  showLabel = true,
  className,
}: {
  /** Percentage from 0 to 100. */
  value: number;
  /** Accessible name; the visible text is "<value>% complete". */
  label?: string;
  showLabel?: boolean;
  className?: string;
}) {
  const percent = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <div
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-100"
      >
        <div className="h-full rounded-full bg-primary-500" style={{ width: `${percent}%` }} />
      </div>
      {showLabel ? (
        <span className="shrink-0 text-small text-neutral-700">
          <span className="font-semibold text-neutral-900">{percent}%</span> complete
        </span>
      ) : null}
    </div>
  );
}
