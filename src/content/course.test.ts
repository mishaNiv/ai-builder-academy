import { describe, expect, it } from "vitest";
import { course, lessons } from "./course";

describe("Course 1 seed", () => {
  it("contains one complete six-lesson course", () => {
    expect(course.slug).toBe("foundations-of-ai-native-development");
    expect(lessons).toHaveLength(6);
    expect(new Set(lessons.map((lesson) => lesson.slug)).size).toBe(6);
  });

  it("provides stable section anchors", () => {
    for (const lesson of lessons) {
      expect(lesson.sections.length).toBeGreaterThan(0);
      expect(new Set(lesson.sections.map((section) => section.id)).size).toBe(lesson.sections.length);
    }
  });
});
