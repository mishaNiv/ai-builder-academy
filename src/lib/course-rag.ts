import { lessons, course } from "@/content/course";

export type RetrievedChunk = {
  courseId: string;
  lessonId: string;
  lessonSlug: string;
  lessonTitle: string;
  sectionId: string;
  sectionTitle: string;
  chunkIndex: number;
  content: string;
};

export function buildCourseChunks(contentVersion = "draft-v1"): RetrievedChunk[] {
  return lessons.flatMap((lesson) =>
    lesson.sections.map((section, chunkIndex) => ({
      courseId: course.id,
      lessonId: lesson.slug,
      lessonSlug: lesson.slug,
      lessonTitle: lesson.title,
      sectionId: section.id,
      sectionTitle: section.title,
      chunkIndex,
      content: `${section.title}\n\n${section.body}`,
      contentVersion,
    })),
  );
}
