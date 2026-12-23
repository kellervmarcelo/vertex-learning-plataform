import { Bell } from "lucide-react";
import Link from "next/link";
import { AccountControls } from "@/components/site/account-controls";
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

      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        {/* Presentational: notifications have no backend yet. */}
        <button
          type="button"
          aria-label="Notifications"
          className={`rounded-xs text-neutral-900 transition-colors hover:text-primary-500 ${focusRing}`}
        >
          <Icon icon={Bell} size={24} strokeWidth={1.5} />
        </button>
        <AccountControls />
      </div>
    </header>
  );
}
