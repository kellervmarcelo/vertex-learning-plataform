export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

/** A course as listed in the catalog. Mirrors the shape the Sanity query will return. */
export type CourseSummary = {
  title: string;
  slug: string;
  summary: string;
  level: CourseLevel;
  /** Total running time, already formatted ("18h 24m"). */
  duration: string;
  moduleCount: number;
  icon: { src: string; alt: string };
};

/**
 * Static stand-in until the Sanity content model lands.
 * When it does, only the body of this function changes.
 */
export async function getCourses(): Promise<CourseSummary[]> {
  return [
    {
      title: "Next.js for Production",
      slug: "nextjs-for-production",
      summary: "Build scalable, high-performance web applications with Next.js.",
      level: "Intermediate",
      duration: "18h 24m",
      moduleCount: 12,
      icon: { src: "/courses/nextjs.svg", alt: "" },
    },
    {
      title: "Docker Essentials",
      slug: "docker-essentials",
      summary: "Containerize applications and streamline your development workflow.",
      level: "Beginner",
      duration: "10h 12m",
      moduleCount: 8,
      icon: { src: "/courses/docker.svg", alt: "" },
    },
    {
      title: "TypeScript Deep Dive",
      slug: "typescript-deep-dive",
      summary: "Go beyond the basics and write safer, more expressive code.",
      level: "Intermediate",
      duration: "14h 36m",
      moduleCount: 10,
      icon: { src: "/courses/typescript.svg", alt: "" },
    },
  ];
}
