import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400";

export type NavItem = { label: string; href: string; active?: boolean };

export function NavLinks({
  items,
  label = "Main",
  className,
  linkClassName = "text-body",
}: {
  items: NavItem[];
  label?: string;
  className?: string;
  /** Type size of the links; the design system uses body, the site header 15px. */
  linkClassName?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-10">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "rounded-xs font-medium transition-colors",
                linkClassName,
                item.active ? "text-primary-500" : "text-neutral-900 hover:text-primary-500",
                focusRing,
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body text-neutral-500">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={`${index}-${item.label}`} className="flex items-center gap-3">
              {index > 0 ? (
                <Icon icon={ChevronRight} size={14} className="text-neutral-500" />
              ) : null}
              {isCurrent || !item.href ? (
                <span aria-current={isCurrent ? "page" : undefined}>{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className={cn("rounded-xs transition-colors hover:text-neutral-900", focusRing)}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Page numbers to render, with "ellipsis" marking skipped ranges. */
export function paginationRange(page: number, totalPages: number): Array<number | "ellipsis"> {
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  if (page <= 3) [2, 3].forEach((p) => pages.add(p));
  if (page >= totalPages - 2) [totalPages - 1, totalPages - 2].forEach((p) => pages.add(p));

  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const range: Array<number | "ellipsis"> = [];
  sorted.forEach((p, index) => {
    if (index > 0 && p - sorted[index - 1] > 1) range.push("ellipsis");
    range.push(p);
  });
  return range;
}

const pageBox =
  "inline-flex size-8 items-center justify-center rounded-sm text-body transition-colors";

export function Pagination({
  page,
  totalPages,
  hrefFor,
  className,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  className?: string;
}) {
  const arrow = (target: number, label: string, icon: typeof ChevronLeft) => {
    const disabled = target < 1 || target > totalPages;
    const content = <Icon icon={icon} size={18} />;
    return disabled ? (
      <span aria-hidden className={cn(pageBox, "text-neutral-300")}>
        {content}
      </span>
    ) : (
      <Link
        href={hrefFor(target)}
        aria-label={label}
        className={cn(pageBox, "text-neutral-900 hover:bg-neutral-100", focusRing)}
      >
        {content}
      </Link>
    );
  };

  return (
    <nav aria-label="Pagination" className={className}>
      <ul className="flex items-center gap-3">
        <li>{arrow(page - 1, "Previous page", ChevronLeft)}</li>
        {paginationRange(page, totalPages).map((item, index) => (
          <li key={item === "ellipsis" ? `ellipsis-${index}` : item}>
            {item === "ellipsis" ? (
              <span aria-hidden className={cn(pageBox, "text-neutral-500")}>
                …
              </span>
            ) : (
              <Link
                href={hrefFor(item)}
                aria-current={item === page ? "page" : undefined}
                aria-label={`Page ${item}`}
                className={cn(
                  pageBox,
                  item === page
                    ? "border border-primary-400 bg-primary-100 font-medium text-primary-500"
                    : "text-neutral-900 hover:bg-neutral-100",
                  focusRing,
                )}
              >
                {item}
              </Link>
            )}
          </li>
        ))}
        <li>{arrow(page + 1, "Next page", ChevronRight)}</li>
      </ul>
    </nav>
  );
}
