import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FooterBars } from "@/components/site/footer-bars";
import { SearchBar } from "@/components/site/search-bar";
import { ButtonLink, CourseCard, Icon } from "@/components/ui";
import { formatDuration } from "@/lib/format-duration";
import { getFeaturedCourses } from "@/lib/sanity/content";
import { urlFor } from "@/lib/sanity/image";

const LEVEL_LABELS = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export default async function Home() {
  const courses = await getFeaturedCourses();

  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-col items-center border-b border-neutral-200 px-4 pt-12 pb-12 text-center sm:px-6 md:pt-17 md:pb-13.5">
        <p className="inline-flex h-9.5 items-center rounded-sm border border-primary-200 bg-primary-100/60 px-3.5 text-xs font-semibold tracking-[0.2em] text-primary-600 uppercase">
          Intelligent Learning
        </p>
        <h1 className="mt-7 font-display text-[2.125rem] leading-11 tracking-tight text-neutral-900 md:text-[4rem] md:leading-18">
          Search your learning
          <br />
          in plain English.
        </h1>
        <p className="mt-6 max-w-[27.5rem] text-body-lg text-neutral-700 md:text-[1.1875rem] md:leading-[2.0625rem]">
          Vertex understands what you want to learn and finds the exact lessons across all your
          courses.
        </p>
        <ButtonLink
          href="/courses"
          size="xl"
          className="mt-9 shadow-[0_10px_24px_-8px_rgb(249_115_22/0.55)]"
          trailingIcon={<Icon icon={ArrowRight} size={22} strokeWidth={1.75} />}
        >
          Explore Courses
        </ButtonLink>
        <SearchBar className="mt-11 max-w-[46.625rem]" />
      </section>

      <section aria-labelledby="all-courses" className="px-4 pt-12 pb-8 sm:px-6 md:pt-13">
        <div className="mx-auto w-full max-w-[53.5rem]">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="all-courses"
              className="font-display text-[1.75rem] leading-9 tracking-tight text-neutral-900"
            >
              All Courses
            </h2>
            <Link
              href="/courses"
              className="inline-flex items-center gap-3 rounded-xs text-[0.9375rem] text-primary-500 transition-colors hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
            >
              View all courses
              <Icon icon={ArrowRight} size={18} strokeWidth={1.75} />
            </Link>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.slug} className="flex">
                <CourseCard
                  layout="stacked"
                  href={`/courses/${course.slug}`}
                  className="w-full"
                  icon={
                    <Image
                      src={urlFor(course.coverImage).width(144).height(144).url()}
                      alt=""
                      width={72}
                      height={72}
                      className="size-18 rounded-md"
                    />
                  }
                  title={course.title}
                  description={course.summary}
                  level={LEVEL_LABELS[course.level]}
                  duration={formatDuration(course.durationSeconds)}
                  modules={course.moduleCount}
                />
              </li>
            ))}
          </ul>

          <p className="mt-16 flex items-center gap-4 text-center text-body-lg text-neutral-700 md:gap-6 md:text-[1.0625rem]">
            <span aria-hidden className="h-px flex-1 bg-neutral-200" />
            <Icon icon={Star} size={22} strokeWidth={1.5} className="shrink-0 text-primary-500" />
            New courses and lessons added every week.
            <span aria-hidden className="h-px flex-1 bg-neutral-200" />
          </p>
        </div>
      </section>

      <FooterBars className="mt-auto" />
    </main>
  );
}
