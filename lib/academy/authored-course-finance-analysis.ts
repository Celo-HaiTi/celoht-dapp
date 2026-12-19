import * as lessons from "./authored-academic-finance-analysis.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([lessons]);
