import { cn } from "@/lib/cn";

/*
 * Decorative orange skyline at the bottom of the page.
 * Each bar: left edge and width as a % of the frame, height as a % of the strip.
 * Measured from design/vertex-home.png (frame 30–995px, strip 186px).
 */
const bars: Array<{ left: number; width: number; height: number; strength: "soft" | "strong" }> = [
  { left: 0, width: 7.5, height: 48, strength: "soft" },
  { left: 7.5, width: 6.1, height: 66, strength: "soft" },
  { left: 13.6, width: 4.3, height: 82, strength: "strong" },
  { left: 17.9, width: 6, height: 100, strength: "strong" },
  { left: 23.9, width: 9.4, height: 72, strength: "soft" },
  { left: 33.3, width: 5.2, height: 52, strength: "soft" },
  { left: 49, width: 3, height: 30, strength: "soft" },
  { left: 52, width: 9, height: 46, strength: "soft" },
  { left: 61, width: 7, height: 62, strength: "strong" },
  { left: 68, width: 5.2, height: 82, strength: "strong" },
  { left: 73.2, width: 6.4, height: 100, strength: "strong" },
  { left: 79.6, width: 5.2, height: 50, strength: "soft" },
  { left: 84.8, width: 3.9, height: 70, strength: "soft" },
  { left: 88.7, width: 11.3, height: 88, strength: "strong" },
];

export function FooterBars({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none relative h-28 overflow-hidden md:h-46.5", className)}>
      {bars.map((bar) => (
        <span
          key={bar.left}
          className={cn(
            "absolute bottom-0 bg-linear-to-t to-transparent",
            bar.strength === "strong" ? "from-primary-400/80" : "from-primary-300/80",
          )}
          style={{ left: `${bar.left}%`, width: `${bar.width}%`, height: `${bar.height}%` }}
        />
      ))}
    </div>
  );
}
