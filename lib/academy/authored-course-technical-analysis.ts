import * as foundations from "./authored-technical-analysis-foundations.ts";
import * as completion from "./authored-technical-analysis-completion.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([
  foundations,
  completion,
]);
