import type { LucideIcon, LucideProps } from "lucide-react";
import type { SVGProps } from "react";

export type IconVariant = "outline" | "filled";

type IconProps = Omit<LucideProps, "ref"> & {
  icon: LucideIcon;
  variant?: IconVariant;
};

/**
 * Renders a Lucide icon on the 24px grid with a 2px stroke and round caps.
 * `filled` fills the icon's shapes with the current color. Use it only for
 * closed-shape icons (Bell, Bookmark, User); icons whose inner detail would
 * disappear, or open paths like chevrons, use the dedicated glyphs below.
 */
export function Icon({
  icon: LucideComponent,
  variant = "outline",
  size = 24,
  ...props
}: IconProps) {
  return (
    <LucideComponent
      aria-hidden
      size={size}
      strokeWidth={2}
      fill={variant === "filled" ? "currentColor" : "none"}
      {...props}
    />
  );
}

type GlyphProps = SVGProps<SVGSVGElement> & { size?: number };

function Glyph({ size = 24, children, ...props }: GlyphProps) {
  return (
    <svg
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Solid play button: filled circle with a knocked-out triangle. */
export function PlayCircleFilled(props: GlyphProps) {
  return (
    <Glyph {...props} stroke="none">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm-1.6 6.2a.75.75 0 0 0-1.15.63v7.34a.75.75 0 0 0 1.15.63l5.6-3.67a.75.75 0 0 0 0-1.26l-5.6-3.67Z"
      />
    </Glyph>
  );
}

/** Solid clock: filled circle with knocked-out hands. */
export function ClockFilled(props: GlyphProps) {
  return (
    <Glyph {...props} stroke="none">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm1 5a1 1 0 1 0-2 0V12c0 .27.1.52.3.7l3.5 3.5a1 1 0 0 0 1.4-1.4L13 11.58V6.5Z"
      />
    </Glyph>
  );
}

/** Bold search glyph used in the filled set. */
export function SearchFilled(props: GlyphProps) {
  return (
    <Glyph {...props} strokeWidth={3}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.5-4.5" />
    </Glyph>
  );
}

/** Solid document with knocked-out text lines. */
export function FileTextFilled(props: GlyphProps) {
  return (
    <Glyph {...props} stroke="none">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.4a2 2 0 0 0-.59-1.41l-4.4-4.4A2 2 0 0 0 13.6 2H6Zm2 9a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8Zm0 4a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2H8Zm0-6a1 1 0 0 0 0 2h2a1 1 0 1 0 0-2H8Z"
      />
    </Glyph>
  );
}

/** Solid bar chart with three rising bars. */
export function BarChartFilled(props: GlyphProps) {
  return (
    <Glyph {...props} stroke="none" fill="currentColor">
      <rect x="4" y="13" width="4" height="8" rx="1" />
      <rect x="10" y="9" width="4" height="12" rx="1" />
      <rect x="16" y="4" width="4" height="17" rx="1" />
    </Glyph>
  );
}

/** Partial orange ring used by the "In Progress" status. */
export function ProgressRing(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 3a9 9 0 1 1-6.36 2.64" />
    </Glyph>
  );
}
