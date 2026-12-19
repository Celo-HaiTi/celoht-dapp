import * as marginCall from "./authored-trading-margin-call.ts";
import * as marginCallTranslations from "./authored-trading-margin-call-translations.ts";
import * as riskTranslations from "./authored-trading-risk-translations.ts";
import * as riskCompletion from "./authored-trading-risk-completion.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([
  marginCall,
  marginCallTranslations,
  riskTranslations,
  riskCompletion,
]);
