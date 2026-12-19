import * as priceAction from "./authored-trading-price-action.ts";
import * as psychology from "./authored-trading-psychology.ts";
import * as forex from "./authored-trading-forex.ts";
import * as indicesCommodities from "./authored-trading-indices-commodities.ts";
import * as fundamentalAnalysis from "./authored-trading-fundamental-analysis.ts";
import * as backtesting from "./authored-trading-backtesting.ts";
import * as professionalJournal from "./authored-trading-professional-journal.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([
  priceAction,
  psychology,
  forex,
  indicesCommodities,
  fundamentalAnalysis,
  backtesting,
  professionalJournal,
]);
