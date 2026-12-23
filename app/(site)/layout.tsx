import { SiteHeader } from "@/components/site/site-header";

/** Site frame shared by the learner-facing pages: hatched gutters, bordered column, header. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex flex-1 flex-col bg-canvas lg:bg-hatch lg:px-7.5">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col bg-canvas lg:border-x lg:border-neutral-200">
        <SiteHeader />
        {children}
      </div>
    </div>
  );
}
