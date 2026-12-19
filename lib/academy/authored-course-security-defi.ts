import * as lessons from "./authored-academic-security-defi.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([lessons]);
