import {
  Bell,
  Bookmark,
  ChartNoAxesColumnIncreasing,
  ChevronRight,
  CirclePlay,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  LayoutGrid,
  PersonStanding,
  Search,
  Target,
  User,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Badge,
  BarChartFilled,
  Breadcrumbs,
  Button,
  ClockFilled,
  CourseCard,
  FileTextFilled,
  Icon,
  LessonCard,
  Logo,
  NavLinks,
  Pagination,
  PlayCircleFilled,
  ProgressBar,
  ResourceCard,
  SearchFilled,
  SearchInput,
  Select,
  StatusIndicator,
  type ButtonVariant,
} from "@/components/ui";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Design System · Vertex",
  description: "Vertex design tokens and components.",
};

/* ---------- Layout helpers ---------- */

function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section
      className={cn(
        // min-w-0 lets wide tables scroll inside the panel instead of widening the grid column.
        "min-w-0 rounded-md border border-neutral-100 bg-white/70 p-6 shadow-sm sm:p-8",
        className,
      )}
    >
      {children}
    </section>
  );
}

function SectionTitle({ number, children }: { number: string; children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-4 text-small font-semibold tracking-[0.12em] text-neutral-900 uppercase">
      <span className="text-primary-500">{number}</span>
      {children}
    </h2>
  );
}

function Label({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("text-body font-medium text-neutral-900", className)}>{children}</p>;
}

function SpecList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8">
      <Label className="text-small">{title}</Label>
      <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-5 text-small text-neutral-700 marker:text-neutral-500">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Dot({ className }: { className?: string }) {
  return <span aria-hidden className={cn("size-1 rounded-full bg-primary-500", className)} />;
}

/* ---------- Data from the reference ---------- */

const primarySwatches = [
  { name: "Primary 500", hex: "#F97316", className: "bg-primary-500" },
  { name: "Primary 400", hex: "#FB923C", className: "bg-primary-400" },
  { name: "Primary 300", hex: "#FDBA74", className: "bg-primary-300" },
  { name: "Primary 200", hex: "#FED7AA", className: "bg-primary-200" },
  { name: "Primary 100", hex: "#FFEEE5", className: "bg-primary-100" },
];

const neutralSwatches = [
  { name: "Neutral 900", hex: "#0F172A", className: "bg-neutral-900" },
  { name: "Neutral 700", hex: "#334155", className: "bg-neutral-700" },
  { name: "Neutral 500", hex: "#64748B", className: "bg-neutral-500" },
  { name: "Neutral 300", hex: "#CBD5E1", className: "bg-neutral-300" },
  { name: "Neutral 200", hex: "#E2E8F0", className: "bg-neutral-200" },
  { name: "Neutral 100", hex: "#F1F5F9", className: "bg-neutral-100" },
  { name: "Neutral 50", hex: "#FAFAFC", className: "bg-neutral-50 border border-neutral-200" },
  { name: "White", hex: "#FFFFFF", className: "bg-white border border-neutral-200" },
];

const typeScale = [
  { style: "Display 1", font: "Playfair Display", size: "48 / 56", weight: "Bold", use: "Page titles", display: true },
  { style: "Display 2", font: "Playfair Display", size: "36 / 44", weight: "Bold", use: "Section titles", display: true },
  { style: "Heading 1", font: "Inter", size: "28 / 36", weight: "Semi Bold", use: "Card titles" },
  { style: "Heading 2", font: "Inter", size: "22 / 30", weight: "Semi Bold", use: "Sub section" },
  { style: "Heading 3", font: "Inter", size: "18 / 26", weight: "Medium", use: "Small titles" },
  { style: "Body Large", font: "Inter", size: "16 / 24", weight: "Regular", use: "Body copy" },
  { style: "Body", font: "Inter", size: "14 / 20", weight: "Regular", use: "Supporting text" },
  { style: "Small", font: "Inter", size: "12 / 16", weight: "Regular", use: "Captions, meta" },
];

const spacing = [
  { px: 4, rem: "0.25rem" },
  { px: 8, rem: "0.5rem" },
  { px: 12, rem: "0.75rem" },
  { px: 16, rem: "1rem" },
  { px: 24, rem: "1.5rem" },
  { px: 32, rem: "2rem" },
  { px: 40, rem: "2.5rem" },
  { px: 48, rem: "3rem" },
  { px: 64, rem: "4rem" },
];

const radii = [
  { value: "4px", name: "xs", className: "rounded-xs" },
  { value: "8px", name: "sm", className: "rounded-sm" },
  { value: "12px", name: "md", className: "rounded-md" },
  { value: "16px", name: "lg", className: "rounded-lg" },
  { value: "24px", name: "xl", className: "rounded-xl" },
  { value: "Full", name: "circle", className: "rounded-full" },
];

const shadows = [
  { name: "Sm", spec: ["0 1px 2px 0", "rgba(15, 23, 42, 0.05)"], className: "shadow-sm" },
  { name: "Md", spec: ["0 4px 12px -2px", "rgba(15, 23, 42, 0.08)"], className: "shadow-md" },
  { name: "Lg", spec: ["0 12px 24px -4px", "rgba(15, 23, 42, 0.10)"], className: "shadow-lg" },
  { name: "Xl", spec: ["0 20px 40px -8px", "rgba(15, 23, 42, 0.12)"], className: "shadow-xl" },
];

const outlineIcons: Array<{ name: string; icon: LucideIcon }> = [
  { name: "Notifications", icon: Bell },
  { name: "Search", icon: Search },
  { name: "Play", icon: CirclePlay },
  { name: "Document", icon: FileText },
  { name: "Bookmark", icon: Bookmark },
  { name: "Level", icon: ChartNoAxesColumnIncreasing },
  { name: "Duration", icon: Clock },
  { name: "Profile", icon: User },
  { name: "Next", icon: ChevronRight },
];

const filledIcons: Array<{ name: string; node: ReactNode }> = [
  { name: "Notifications", node: <Icon icon={Bell} variant="filled" /> },
  { name: "Search", node: <SearchFilled /> },
  { name: "Play", node: <PlayCircleFilled /> },
  { name: "Document", node: <FileTextFilled /> },
  { name: "Bookmark", node: <Icon icon={Bookmark} variant="filled" /> },
  { name: "Level", node: <BarChartFilled /> },
  { name: "Duration", node: <ClockFilled /> },
  { name: "Profile", node: <Icon icon={User} variant="filled" /> },
  { name: "Next", node: <Icon icon={ChevronRight} strokeWidth={3} /> },
];

const buttonColumns: Array<{ variant: ButtonVariant; title: string; label: string; icon?: ReactNode }> = [
  { variant: "primary", title: "Primary", label: "Get Started" },
  { variant: "secondary", title: "Secondary", label: "Explore Courses" },
  { variant: "tertiary", title: "Tertiary", label: "View Lesson", icon: <Icon icon={ExternalLink} size={16} /> },
  { variant: "text", title: "Text", label: "Watch Video", icon: <Icon icon={CirclePlay} size={16} /> },
];

const buttonRows = [
  { title: "Default", forceHover: false, disabled: false },
  { title: "Hover", forceHover: true, disabled: false },
  { title: "Disabled", forceHover: false, disabled: true },
];

const principles: Array<{ title: string; description: string; icon: LucideIcon; tinted?: boolean }> = [
  { title: "Clarity First", description: "Every element should communicate clearly.", icon: Eye },
  { title: "Consistency", description: "Use components and patterns consistently across the platform.", icon: LayoutGrid },
  { title: "Focus & Calm", description: "Remove noise and help learners focus on what matters.", icon: Target },
  { title: "Accessible", description: "Design with accessibility and inclusivity in mind.", icon: PersonStanding, tinted: true },
];

/* ---------- Page ---------- */

export default function DesignSystemPage() {
  return (
    <main className="flex-1 bg-canvas px-4 py-6 sm:px-6 lg:py-8">
      <div className="mx-auto flex max-w-[1536px] flex-col gap-4">
        {/* Intro + 01 Colors */}
        <Panel className="grid gap-10 lg:grid-cols-[31fr_69fr] lg:gap-0 lg:p-0">
          <div className="flex flex-col lg:border-r lg:border-neutral-100 lg:p-10">
            <Logo size="lg" />
            <h1 className="mt-10 font-display text-display-1 font-normal text-neutral-900 lg:text-[3.5rem] lg:leading-[4rem]">
              Design System
            </h1>
            <p className="mt-6 max-w-md text-body-lg leading-8 text-neutral-700">
              A unified design language for Vertex learning platform. Clean, modern and focused on
              clarity, consistency and intuitive learning experiences.
            </p>
            <p className="mt-auto flex items-center gap-3 pt-10 text-small tracking-[0.08em] text-neutral-700 uppercase">
              Version 1.0
              <span aria-hidden className="size-0.5 rounded-full bg-neutral-500" />
              May 2025
            </p>
          </div>

          <div className="lg:p-10">
            <SectionTitle number="01">Colors</SectionTitle>
            <Label className="mt-6">Primary</Label>
            <ul className="mt-3 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:max-w-[75%]">
              {primarySwatches.map((swatch) => (
                <Swatch key={swatch.hex} {...swatch} />
              ))}
            </ul>
            <Label className="mt-8">Neutral</Label>
            <ul className="mt-3 grid grid-cols-4 gap-4 sm:grid-cols-8">
              {neutralSwatches.map((swatch) => (
                <Swatch key={swatch.hex} {...swatch} />
              ))}
            </ul>
          </div>
        </Panel>

        {/* 02 Typography + 03 Type scale */}
        <div className="grid gap-4 lg:grid-cols-[42fr_58fr]">
          <Panel>
            <SectionTitle number="02">Typography</SectionTitle>
            <div className="mt-8 flex flex-col gap-10">
              <FontSpecimen
                fontClass="font-display"
                name="Playfair Display"
                traits={["Elegant", "Readable", "Timeless"]}
              />
              <FontSpecimen
                fontClass="font-sans font-medium"
                name="Inter"
                traits={["Clean", "Modern", "Highly legible"]}
              />
            </div>
          </Panel>

          <Panel>
            <SectionTitle number="03">Type Scale</SectionTitle>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead className="text-small text-neutral-700">
                  <tr>
                    <th scope="col" className="pb-4 font-normal">Style</th>
                    <th scope="col" className="pb-4 font-normal">Font</th>
                    <th scope="col" className="pb-4 font-normal">Size / Line Height</th>
                    <th scope="col" className="pb-4 font-normal">Weight</th>
                    <th scope="col" className="pb-4 font-normal">Use</th>
                  </tr>
                </thead>
                <tbody className="text-small text-neutral-500">
                  {typeScale.map((row) => (
                    <tr key={row.style}>
                      <th
                        scope="row"
                        className={cn(
                          "py-1.5 pr-4 text-left text-body-lg font-normal text-neutral-900",
                          row.display ? "font-display" : "font-sans",
                        )}
                      >
                        {row.style}
                      </th>
                      <td className="py-1.5 pr-4">{row.font}</td>
                      <td className="py-1.5 pr-4">{row.size}</td>
                      <td className="py-1.5 pr-4">{row.weight}</td>
                      <td className="py-1.5">{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        {/* 04 Spacing + 05 Radius & shadows */}
        <div className="grid gap-4 lg:grid-cols-[53fr_47fr]">
          <Panel>
            <SectionTitle number="04">Spacing System</SectionTitle>
            <Label className="mt-4">Base unit: 4px</Label>
            <ul className="mt-10 flex items-end justify-between gap-3 overflow-x-auto pb-1">
              {spacing.map((step) => (
                <li key={step.px} className="flex min-w-12 flex-col items-center gap-3">
                  <span
                    aria-hidden
                    className="rounded-xs bg-primary-200/70"
                    style={{ width: step.px, height: step.px }}
                  />
                  <span className="text-center text-small text-neutral-700">
                    <span className="block font-medium text-neutral-900">{step.px}</span>(
                    {step.rem})
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel>
            <SectionTitle number="05">Radius &amp; Shadows</SectionTitle>
            <Label className="mt-4">Radius</Label>
            <ul className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-6">
              {radii.map((radius) => (
                <li key={radius.name} className="flex flex-col items-center gap-3">
                  <span
                    aria-hidden
                    className={cn("size-14 border border-neutral-200 bg-white", radius.className)}
                  />
                  <span className="text-center text-small text-neutral-700">
                    {radius.value}
                    <span className="block">({radius.name})</span>
                  </span>
                </li>
              ))}
            </ul>
            <Label className="mt-8">Shadows</Label>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {shadows.map((shadow) => (
                <li
                  key={shadow.name}
                  className={cn("rounded-sm bg-white p-4", shadow.className)}
                >
                  <p className="text-body font-medium text-neutral-900">{shadow.name}</p>
                  <p className="mt-3 text-[0.6875rem] leading-4 text-neutral-700">
                    {shadow.spec[0]}
                    <span className="block">{shadow.spec[1]}</span>
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        {/* 06 Icons + 07 Buttons + 08 Inputs */}
        <div className="grid gap-4 lg:grid-cols-[30fr_46fr_24fr]">
          <Panel>
            <SectionTitle number="06">Icons</SectionTitle>
            <Label className="mt-6 text-small">Outline Style</Label>
            <ul className="mt-4 flex flex-wrap justify-between gap-3 text-neutral-900">
              {outlineIcons.map(({ name, icon }) => (
                <li key={name} title={name}>
                  <Icon icon={icon} size={22} />
                </li>
              ))}
            </ul>
            <Label className="mt-8 text-small">Filled Style</Label>
            <ul className="mt-4 flex flex-wrap justify-between gap-3 text-neutral-900 [&_svg]:size-[22px]">
              {filledIcons.map(({ name, node }) => (
                <li key={name} title={name}>
                  {node}
                </li>
              ))}
            </ul>
            <SpecList
              title="Icon Specs"
              items={[
                "24x24px grid",
                "2px stroke width (outline)",
                "Rounded line caps",
                "Consistent optical balance",
              ]}
            />
          </Panel>

          <Panel>
            <SectionTitle number="07">Buttons</SectionTitle>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[520px] border-separate border-spacing-x-2 border-spacing-y-3 text-left">
                <thead>
                  <tr className="text-small font-normal text-neutral-700">
                    <td />
                    {buttonColumns.map((column) => (
                      <th key={column.variant} scope="col" className="font-normal">
                        {column.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buttonRows.map((row) => (
                    <tr key={row.title}>
                      <th scope="row" className="pr-2 text-small font-normal text-neutral-900">
                        {row.title}
                      </th>
                      {buttonColumns.map((column) => (
                        <td key={column.variant}>
                          <Button
                            variant={column.variant}
                            forceHover={row.forceHover}
                            disabled={row.disabled}
                            trailingIcon={column.icon}
                          >
                            {column.label}
                          </Button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <SpecList
              title="Button Specs"
              items={[
                "Height: 44px (default)",
                "Padding: 0 16px (lg), 0 12px (md)",
                "Radius: 12px",
                "Font: Inter Medium (14–16px)",
              ]}
            />
          </Panel>

          <Panel>
            <SectionTitle number="08">Inputs</SectionTitle>
            <Label className="mt-6 text-small">Search / Text Input</Label>
            <SearchInput aria-label="Search" shortcut="⌘ K" className="mt-3" />
            <Label className="mt-6 text-small">Select</Label>
            <Select aria-label="Sort by" defaultValue="relevant" className="mt-3">
              <option value="relevant">Most Relevant</option>
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
            </Select>
            <SpecList
              title="Field Specs"
              items={[
                "Height: 44px",
                "Radius: 12px",
                "Border: 1px solid #E2E8F0",
                "Padding: 0 16px",
                "Focus: Border color #FB923C",
              ]}
            />
          </Panel>
        </div>

        {/* 09 Badges + 10 Status + 11 Progress */}
        <div className="grid gap-4 lg:grid-cols-[31fr_33fr_35fr]">
          <Panel>
            <SectionTitle number="09">Badges / Tags</SectionTitle>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {(
                [
                  ["Video", "video"],
                  ["Lesson", "lesson"],
                  ["Popular", "popular"],
                ] as const
              ).map(([title, tone]) => (
                <div key={tone} className="flex flex-col items-start gap-3">
                  <Label className="text-small">{title}</Label>
                  <Badge tone={tone}>{title}</Badge>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle number="10">Status / Indicators</SectionTitle>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <StatusIndicator status="in-progress" />
              <StatusIndicator status="completed" />
              <StatusIndicator status="now-playing" />
              <StatusIndicator status="locked" />
            </div>
          </Panel>

          <Panel>
            <SectionTitle number="11">Progress Bar</SectionTitle>
            <ProgressBar value={35} label="Course progress" className="mt-8" />
          </Panel>
        </div>

        {/* 12 Cards */}
        <Panel>
          <SectionTitle number="12">Cards</SectionTitle>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <CardSlot title="Course Card">
              <CourseCard
                icon="N"
                title="Next.js for Production"
                description="Build scalable, high-performance web applications with Next.js."
                level="Intermediate"
                duration="18h 24m"
                modules={12}
              />
            </CardSlot>
            <CardSlot title="Lesson Card (Video)">
              <LessonCard
                kind="video"
                title="Data Fetching in Server Components"
                description="Learn how to fetch data on the server using async/await and Next.js best practices."
                meta={["Lesson 5.1", "12:45"]}
                action={{ label: "Watch from 12:45", href: "#cards" }}
              />
            </CardSlot>
            <CardSlot title="Lesson Card (Lesson)">
              <LessonCard
                kind="lesson"
                title="Data Fetching & Caching"
                description="Explore different data fetching methods in Next.js and how to cache and revalidate data for optimal performance."
                meta={["Module 5"]}
                action={{ label: "View lesson", href: "#cards" }}
              />
            </CardSlot>
            <CardSlot title="Resource Card">
              <ResourceCard
                title="Caching and Revalidation Guide"
                description="Deep dive into Next.js caching strategies."
                fileType="PDF"
                fileSize="1.2 MB"
                href="#cards"
              />
            </CardSlot>
          </div>
        </Panel>

        {/* 13 Navigation */}
        <Panel className="grid gap-8 lg:grid-cols-[31fr_37fr_32fr] lg:gap-0 lg:p-0">
          <div className="flex flex-col gap-6 lg:border-r lg:border-neutral-100 lg:p-8">
            <SectionTitle number="13">Navigation</SectionTitle>
            <div className="flex flex-wrap items-center gap-x-14 gap-y-4">
              <Logo />
              <NavLinks
                label="Example navigation"
                items={[
                  { label: "Courses", href: "#navigation", active: true },
                  { label: "My Learning", href: "#my-learning" },
                ]}
              />
            </div>
          </div>
          <div className="flex flex-col gap-5 lg:border-r lg:border-neutral-100 lg:p-8">
            <Label className="text-small">Breadcrumbs</Label>
            <Breadcrumbs
              items={[
                { label: "All Courses", href: "#courses" },
                { label: "Next.js for Production", href: "#course" },
                { label: "Data Fetching & Caching" },
              ]}
            />
          </div>
          <div className="flex flex-col gap-4 lg:p-8">
            <Label className="text-small">Pagination</Label>
            <Pagination page={1} totalPages={8} hrefFor={(page) => `?page=${page}`} />
          </div>
        </Panel>

        {/* 14 Principles */}
        <Panel className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
          <div className="lg:w-32 lg:shrink-0 lg:pt-2">
            <SectionTitle number="14">Principles</SectionTitle>
          </div>
          <ul className="grid flex-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {principles.map((principle) => (
              <li key={principle.title} className="flex items-start gap-4">
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full text-neutral-700",
                    principle.tinted && "bg-primary-100/60",
                  )}
                >
                  <Icon icon={principle.icon} size={28} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-small font-medium text-neutral-900">{principle.title}</p>
                  <p className="mt-1 max-w-56 text-small text-neutral-700">
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </main>
  );
}

/* ---------- Section pieces ---------- */

function Swatch({ name, hex, className }: { name: string; hex: string; className: string }) {
  return (
    <li>
      <span aria-hidden className={cn("block h-16 w-full rounded-sm", className)} />
      <p className="mt-3 text-small text-neutral-700">{name}</p>
      <p className="text-small text-neutral-700">{hex}</p>
    </li>
  );
}

function FontSpecimen({
  fontClass,
  name,
  traits,
}: {
  fontClass: string;
  name: string;
  traits: string[];
}) {
  return (
    <div className="flex items-center gap-6 sm:gap-20">
      <span
        aria-hidden
        className={cn("w-20 shrink-0 text-[4rem] leading-none text-neutral-900 sm:w-24 sm:text-[4.5rem]", fontClass)}
      >
        Ag
      </span>
      <div className="min-w-0">
        <p className={cn("text-heading-2 font-normal text-neutral-900", fontClass)}>{name}</p>
        <p className="mt-3 flex flex-wrap items-center gap-2.5 text-body text-neutral-500">
          {traits.map((trait, index) => (
            <span key={trait} className="flex items-center gap-2.5">
              {index > 0 ? <Dot /> : null}
              {trait}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

function CardSlot({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 [&>article]:flex-1">
      <p className="text-small text-neutral-700">{title}</p>
      {children}
    </div>
  );
}
