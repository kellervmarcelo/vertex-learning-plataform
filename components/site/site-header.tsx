import { Bell, UserRound } from "lucide-react";
import Link from "next/link";
import { Icon, Logo, NavLinks, type NavItem } from "@/components/ui";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400";

const navItems: NavItem[] = [
  { label: "Courses", href: "/courses" },
  { label: "My Learning", href: "/my-learning" },
];

export function SiteHeader() {
  return (
    <header className="flex flex-wrap items-center border-b border-neutral-200 px-4 sm:px-6 md:h-24 md:flex-nowrap lg:pr-8 lg:pl-10">
      <Link href="/" aria-label="Vertex home" className={`flex h-18 items-center rounded-xs md:h-auto ${focusRing}`}>
        <Logo size="header" />
      </Link>

      <NavLinks
        items={navItems}
        linkClassName="text-[0.9375rem]"
        className="order-last w-full pb-4 md:order-none md:ml-15.5 md:w-auto md:pb-0"
      />

      <div className="ml-auto flex items-center gap-5">
        {/* Presentational: notifications have no backend yet. */}
        <button
          type="button"
          aria-label="Notifications"
          className={`rounded-xs text-neutral-900 transition-colors hover:text-primary-500 ${focusRing}`}
        >
          <Icon icon={Bell} size={24} strokeWidth={1.5} />
        </button>
        {/* Placeholder until Clerk provides the signed-in user's photo. */}
        <span
          role="img"
          aria-label="Your account"
          className="flex size-10 items-center justify-center rounded-full border-[3px] border-white bg-neutral-100 text-neutral-500 shadow-md md:size-13"
        >
          <Icon icon={UserRound} size={22} strokeWidth={1.75} />
        </span>
      </div>
    </header>
  );
}
