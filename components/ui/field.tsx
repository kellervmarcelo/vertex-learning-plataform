import { ChevronDown, Search } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

/** Shared field box: 44px tall, 12px radius, 1px neutral-200 border, 16px padding. */
const field =
  "h-11 w-full rounded-md border border-neutral-200 bg-white text-body text-neutral-900 transition-colors " +
  "placeholder:text-neutral-500 outline-none focus:border-primary-400 " +
  "disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-300";

type SearchInputProps = Omit<ComponentProps<"input">, "type"> & {
  /** Keyboard hint shown on the right, e.g. "⌘ K". */
  shortcut?: string;
};

export function SearchInput({
  shortcut,
  className,
  placeholder = "Search anything...",
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Icon
        icon={Search}
        size={18}
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-500"
      />
      <input
        type="search"
        placeholder={placeholder}
        className={cn(field, "pl-11", shortcut ? "pr-16" : "pr-4", "[&::-webkit-search-cancel-button]:hidden")}
        {...props}
      />
      {shortcut ? (
        <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 font-sans text-small font-semibold text-neutral-900">
          {shortcut}
        </kbd>
      ) : null}
    </div>
  );
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className={cn("relative w-full", className)}>
      <select className={cn(field, "cursor-pointer appearance-none pr-11 pl-4")} {...props}>
        {children}
      </select>
      <Icon
        icon={ChevronDown}
        size={18}
        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-neutral-900"
      />
    </div>
  );
}
