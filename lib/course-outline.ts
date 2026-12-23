type OutlineLesson = { slug: string; title: string };
type OutlineModule<Lesson extends OutlineLesson> = {
  title: string;
  lessons: Lesson[];
};

/**
 * Finds a lesson in a course and derives what depends on its position:
 * its number ("5.1") and the lessons before and after it, across modules.
 */
export function locateLesson<Lesson extends OutlineLesson>(
  modules: OutlineModule<Lesson>[],
  lessonSlug: string,
) {
  const entries = modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson, lessonIndex) => ({
      lesson,
      moduleTitle: module.title,
      moduleNumber: moduleIndex + 1,
      number: `${moduleIndex + 1}.${lessonIndex + 1}`,
    })),
  );

  const index = entries.findIndex((entry) => entry.lesson.slug === lessonSlug);
  if (index === -1) return null;

  return {
    ...entries[index],
    previous: entries[index - 1] ?? null,
    next: entries[index + 1] ?? null,
  };
}
