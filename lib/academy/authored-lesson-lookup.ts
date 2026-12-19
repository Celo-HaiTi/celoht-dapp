import type { CourseTranslationStatus } from "../../courses";
import type { AuthoredLessonLookup, LessonPage, LessonQuestion } from "./lesson-blueprint.ts";

type AuthoredLessonRecord = {
  courseId: string;
  lessonId: string;
  language: CourseTranslationStatus;
  pages: LessonPage[];
  questions: LessonQuestion[];
};

function isAuthoredLessonRecord(value: unknown): value is AuthoredLessonRecord {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return typeof record.courseId === "string" &&
    typeof record.lessonId === "string" &&
    (record.language === "ht" || record.language === "en" || record.language === "es" ||
      record.language === "fr" || record.language === "pt-BR") &&
    Array.isArray(record.pages) &&
    Array.isArray(record.questions);
}

export function createAuthoredLessonLookup(sourceModules: readonly object[]): AuthoredLessonLookup {
  const lessons = new Map<string, AuthoredLessonRecord>();
  for (const sourceModule of sourceModules) {
    for (const value of Object.values(sourceModule)) {
      const candidates = Array.isArray(value) ? value : [value];
      for (const candidate of candidates) {
        if (!isAuthoredLessonRecord(candidate)) continue;
        const key = `${candidate.courseId}:${candidate.lessonId}:${candidate.language}`;
        lessons.set(key, candidate);
      }
    }
  }

  return (courseId, lessonId, language) =>
    lessons.get(`${courseId}:${lessonId}:${language}`);
}
