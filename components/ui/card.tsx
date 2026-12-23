import {
  ChartNoAxesColumnIncreasing,
  CirclePlay,
  Clock,
  ExternalLink,
  File,
  FileText,
  Folder,
} from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "./badge";
import { BarChartFilled, Icon } from "./icon";

export function Card({ className, ...props }: ComponentProps<"article">) {
  return (
    <article
      className={cn(
        "flex flex-col rounded-lg border border-neutral-200 bg-white p-5 shadow-sm",
        className,
      )}
      {...props}
    />
  );
}

function CardAction({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 rounded-xs text-small font-medium text-primary-500 transition-colors hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
    >
      {label}
      {icon}
    </Link>
  );
}

function MetaDot() {
  return <span aria-hidden className="size-0.5 rounded-full bg-neutral-500" />;
}

type CourseCardProps = {
  /**
   * Course mark. In the "row" layout it sits in a dark tile (a letter or glyph);
   * in the "stacked" layout it is rendered as is, 72px (a logo image).
   */
  icon: ReactNode;
  title: string;
  description: string;
  level: string;
  duration: string;
  modules: number;
  /** "row": icon beside the text (design system). "stacked": icon above, as in the catalog. */
  layout?: "row" | "stacked";
  /** Makes the whole card a link. */
  href?: string;
  className?: string;
};

export function CourseCard({ layout = "row", ...props }: CourseCardProps) {
  return layout === "stacked" ? <StackedCourseCard {...props} /> : <RowCourseCard {...props} />;
}

function StackedCourseCard({
  icon,
  title,
  description,
  level,
  duration,
  modules,
  href,
  className,
}: Omit<CourseCardProps, "layout">) {
  return (
    // Same surface as <Card>, with its own padding: the footer is inset less than the body.
    <article
      className={cn(
        "relative flex flex-col rounded-lg border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary-400",
        className,
      )}
    >
      <div className="flex flex-1 flex-col px-6.5 pt-8 pb-10">
        <div className="size-18 shrink-0">{icon}</div>
        <h3 className="mt-7 font-display text-[1.3125rem] leading-7 text-neutral-900">
          {href ? (
            // Stretched link: the whole card is clickable, the title names it.
            <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-lg">
              {title}
            </Link>
          ) : (
            title
          )}
        </h3>
        <p className="mt-4 text-body leading-6 text-neutral-700">{description}</p>
      </div>
      <dl className="mx-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-neutral-200 pt-6 pb-8 text-[0.625rem] leading-4 text-neutral-700">
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Level</dt>
          <Icon icon={ChartNoAxesColumnIncreasing} size={13} strokeWidth={1.75} />
          <dd>{level}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Duration</dt>
          <Icon icon={Clock} size={13} strokeWidth={1.75} />
          <dd>{duration}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Modules</dt>
          <Icon icon={File} size={13} strokeWidth={1.75} />
          <dd>
            {modules} {modules === 1 ? "module" : "modules"}
          </dd>
        </div>
      </dl>
    </article>
  );
}

function RowCourseCard({
  icon,
  title,
  description,
  level,
  duration,
  modules,
  className,
}: Omit<CourseCardProps, "layout" | "href">) {
  return (
    <Card className={cn("gap-6", className)}>
      <div className="flex gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-neutral-900 text-heading-2 text-white">
          {icon}
        </div>
        <div className="flex flex-col gap-1.5">
          <h3 className="text-body-lg font-medium text-neutral-900">{title}</h3>
          <p className="text-body text-neutral-500">{description}</p>
        </div>
      </div>
      <dl className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-small text-neutral-700">
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Level</dt>
          <BarChartFilled size={14} className="text-neutral-700" />
          <dd>{level}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Duration</dt>
          <Icon icon={Clock} size={16} />
          <dd>{duration}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt className="sr-only">Modules</dt>
          <Icon icon={Folder} size={16} />
          <dd>
            {modules} {modules === 1 ? "module" : "modules"}
          </dd>
        </div>
      </dl>
    </Card>
  );
}

export function LessonCard({
  kind,
  title,
  description,
  meta,
  action,
  className,
}: {
  kind: "video" | "lesson";
  title: string;
  description: string;
  /** Footer details, joined by dots: ["Lesson 5.1", "12:45"] or ["Module 5"]. */
  meta: string[];
  action: { label: string; href: string };
  className?: string;
}) {
  return (
    <Card className={cn("gap-3", className)}>
      <Badge tone={kind} className="self-start">
        {kind === "video" ? "Video" : "Lesson"}
      </Badge>
      <h3 className="text-body-lg font-medium text-neutral-900">{title}</h3>
      <p className="text-body text-neutral-500">{description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-3">
        <p className="flex items-center gap-2 text-small text-neutral-700">
          {meta.map((item, index) => (
            <span key={`${index}-${item}`} className="flex items-center gap-2">
              {index > 0 ? <MetaDot /> : null}
              {item}
            </span>
          ))}
        </p>
        <CardAction
          href={action.href}
          label={action.label}
          icon={
            kind === "video" ? (
              <Icon icon={CirclePlay} size={16} />
            ) : (
              <Icon icon={ExternalLink} size={16} />
            )
          }
        />
      </div>
    </Card>
  );
}

export function ResourceCard({
  title,
  description,
  fileType,
  fileSize,
  href,
  className,
}: {
  title: string;
  description: string;
  fileType: string;
  fileSize: string;
  href: string;
  className?: string;
}) {
  return (
    <Card className={cn("gap-6", className)}>
      <div className="flex gap-4">
        <Icon icon={FileText} size={24} className="shrink-0 text-neutral-900" />
        <div className="flex flex-col gap-1.5">
          <h3 className="text-body-lg font-medium text-neutral-900">{title}</h3>
          <p className="text-small text-neutral-500">{description}</p>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-small text-neutral-700">
          {fileType}
          <MetaDot />
          {fileSize}
        </p>
        <Link
          href={href}
          aria-label={`Open ${title}`}
          className="rounded-xs text-primary-500 transition-colors hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
        >
          <Icon icon={ExternalLink} size={16} />
        </Link>
      </div>
    </Card>
  );
}
