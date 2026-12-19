import { getAuthoredLesson } from "./authored-lessons.ts";
import { buildLessonBlueprintWithLookup } from "./lesson-blueprint.ts";

export * from "./lesson-blueprint.ts";

export function buildLessonBlueprint(
  course: Parameters<typeof buildLessonBlueprintWithLookup>[0] = {},
  language = "en",
) {
  return buildLessonBlueprintWithLookup(course, language, getAuthoredLesson);
}
