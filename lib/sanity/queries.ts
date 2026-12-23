import { defineQuery } from "next-sanity";

// After changing a query, run `npm run typegen` in studio/ to refresh sanity.types.ts.

const courseCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  summary,
  coverImage,
  level,
  price,
  "popular": coalesce(popular, false),
  studentCount,
  "moduleCount": count(modules),
  "durationSeconds": math::sum(modules[].lessons[]->durationSeconds)
`;

const moduleFields = /* groq */ `
  _key,
  title,
  summary,
  "durationSeconds": math::sum(lessons[]->durationSeconds),
  "lessons": lessons[]->{
    _id,
    title,
    "slug": slug.current,
    durationSeconds,
    "freePreview": coalesce(freePreview, false)
  }
`;

export const FEATURED_COURSES_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && defined(slug.current)]
    | order(coalesce(popular, false) desc, title asc)[0...3] {
      ${courseCardFields}
    }
`);

export const COURSES_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && defined(slug.current)] | order(title asc) {
    ${courseCardFields},
    instructor->{ name, "slug": slug.current },
    category->{ title, "slug": slug.current }
  }
`);

export const COURSE_QUERY = defineQuery(/* groq */ `
  *[_type == "course" && slug.current == $slug][0] {
    ${courseCardFields},
    learningOutcomes[]{ _key, icon, title, description },
    instructor->{ name, "slug": slug.current, photo, expertise, bio },
    category->{ title, "slug": slug.current },
    modules[]{ ${moduleFields} }
  }
`);

/**
 * A lesson is always read through a course: it can belong to several, and its
 * number and neighbours depend on the one being viewed.
 */
export const LESSON_QUERY = defineQuery(/* groq */ `
  *[
    _type == "course" &&
    slug.current == $courseSlug &&
    $lessonSlug in modules[].lessons[]->slug.current
  ][0] {
    ${courseCardFields},
    instructor->{ name, "slug": slug.current, photo },
    modules[]{ ${moduleFields} },
    "lesson": *[_type == "lesson" && slug.current == $lessonSlug][0] {
      _id,
      title,
      "slug": slug.current,
      summary,
      videoUrl,
      poster,
      durationSeconds,
      "freePreview": coalesce(freePreview, false),
      studentCount,
      notes,
      keyPoints,
      proTip,
      resources[]{ _key, type, title, description, url }
    }
  }
`);

export const INSTRUCTOR_QUERY = defineQuery(/* groq */ `
  *[_type == "instructor" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    photo,
    expertise,
    bio,
    "courses": *[_type == "course" && defined(slug.current) && instructor._ref == ^._id]
      | order(title asc) {
        ${courseCardFields}
      }
  }
`);
