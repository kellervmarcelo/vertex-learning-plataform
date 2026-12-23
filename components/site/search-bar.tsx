import { Search } from "lucide-react";
import Form from "next/form";
import { Icon } from "@/components/ui";
import { cn } from "@/lib/cn";
import { SearchShortcut } from "./search-shortcut";

/** The large search field of the home hero. Submits to /search?q=… */
export function SearchBar({ className }: { className?: string }) {
  const inputId = "site-search";
  return (
    <Form action="/search" role="search" className={cn("relative w-full", className)}>
      <Icon
        icon={Search}
        size={26}
        strokeWidth={1.75}
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-700 md:left-6"
      />
      <input
        id={inputId}
        type="search"
        name="q"
        required
        autoComplete="off"
        aria-label="Search your learning"
        placeholder="Ask anything about your learning..."
        className={cn(
          "h-15 w-full rounded-lg border border-neutral-200 bg-white pr-4 pl-13 text-body-lg text-neutral-900 shadow-sm outline-none transition-colors md:h-21 md:pr-24 md:pl-17 md:text-xl",
          "placeholder:text-neutral-500 focus:border-primary-400 [&::-webkit-search-cancel-button]:hidden",
        )}
      />
      <kbd
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-5.5 hidden h-10.5 w-16 -translate-y-1/2 items-center justify-center rounded-sm border border-neutral-200 bg-white font-sans text-lg text-neutral-700 md:flex"
      >
        ⌘ K
      </kbd>
      <SearchShortcut targetId={inputId} />
    </Form>
  );
}
