import * as lessons from "./authored-academic-fraud-income.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([lessons]);
