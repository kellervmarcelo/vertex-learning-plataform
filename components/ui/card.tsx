import { CirclePlay, Clock, ExternalLink, FileText, Folder } from "lucide-react";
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

export function CourseCard({
  icon,
  title,
  description,
  level,
  duration,
  modules,
  className,
}: {
  /** Course mark shown in the dark tile, e.g. a letter or logo. */
  icon: ReactNode;
  title: string;
  description: string;
  level: string;
  duration: string;
  modules: number;
  className?: string;
}) {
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
          <dd>{modules} modules</dd>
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
