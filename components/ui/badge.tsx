import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "video" | "lesson" | "popular";

const tones: Record<BadgeTone, string> = {
  video: "border-primary-200 bg-primary-100 text-primary-600",
  lesson: "border-info-200 bg-info-50 text-info-600",
  popular: "border-primary-200 bg-primary-100 text-primary-500",
};

export function Badge({
  tone,
  className,
  ...props
}: ComponentProps<"span"> & { tone: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center rounded-xs border px-1.5 text-[0.6875rem] leading-none font-semibold tracking-[0.08em] uppercase",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
