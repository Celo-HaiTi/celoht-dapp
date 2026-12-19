import type { Course } from "../../courses";
import type { CourseTranslationStatus } from "../../courses";
import { loadAuthoredLessonLookup } from "./authored-course-loader.ts";
import {
  buildLessonBlueprintWithLookup,
  type LessonBlueprint,
} from "./lesson-blueprint.ts";

export async function buildClientLessonBlueprint(
  course: Course,
  language: CourseTranslationStatus,
  initialBlueprint: LessonBlueprint,
  initialLanguage: CourseTranslationStatus,
) {
  const registeredLessonLookup = await loadAuthoredLessonLookup(course.id);
  const initialStage = initialBlueprint.stages[0];
  const authoredLessonLookup = (courseId: string, lessonId: string, lessonLanguage: CourseTranslationStatus) =>
    registeredLessonLookup(courseId, lessonId, lessonLanguage) ??
    (courseId === course.id &&
      lessonId === initialStage?.id &&
      lessonLanguage === initialLanguage &&
      initialStage?.contentOrigin === "authored" &&
      initialStage.pages
      ? { pages: initialStage.pages, questions: initialStage.questions }
      : undefined);

  return buildLessonBlueprintWithLookup(course, language, authoredLessonLookup);
}
