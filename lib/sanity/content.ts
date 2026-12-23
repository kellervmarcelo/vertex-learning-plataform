import "server-only";

import { sanityFetch } from "./fetch";
import {
  COURSE_QUERY,
  COURSES_QUERY,
  FEATURED_COURSES_QUERY,
  INSTRUCTOR_QUERY,
  LESSON_QUERY,
} from "./queries";

/** Up to three courses for the home page, popular ones first. */
export function getFeaturedCourses() {
  return sanityFetch(FEATURED_COURSES_QUERY);
}

/** Every published course, for the catalog. */
export function getCourses() {
  return sanityFetch(COURSES_QUERY);
}

/** A full course, or `null` when the slug does not exist. */
export function getCourse(slug: string) {
  return sanityFetch(COURSE_QUERY, { slug });
}

/** A lesson inside its course, or `null` when the course does not contain it. */
export function getLesson(courseSlug: string, lessonSlug: string) {
  return sanityFetch(LESSON_QUERY, { courseSlug, lessonSlug });
}

/** An instructor and their courses, or `null` when the slug does not exist. */
export function getInstructor(slug: string) {
  return sanityFetch(INSTRUCTOR_QUERY, { slug });
}
