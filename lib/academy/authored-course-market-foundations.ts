import * as foundations from "./authored-market-foundations.ts";
import * as mechanism from "./authored-market-foundations-mechanism.ts";
import * as workedCase from "./authored-market-foundations-worked-case.ts";
import * as exercise from "./authored-market-foundations-exercise.ts";
import * as knowledgeCheck from "./authored-market-foundations-knowledge-check.ts";
import * as participants from "./authored-market-participants.ts";
import * as participantCases from "./authored-market-participant-cases.ts";
import * as venues from "./authored-market-venues.ts";
import * as venueCases from "./authored-market-venue-cases.ts";
import * as instruments from "./authored-market-instruments.ts";
import * as instrumentPractice from "./authored-market-instrument-practice.ts";
import * as orderTypes from "./authored-market-order-types.ts";
import * as orderFollowup from "./authored-market-order-followup.ts";
import * as transactionCosts from "./authored-market-transaction-costs.ts";
import * as liquidity from "./authored-market-liquidity.ts";
import * as liquidityCompletion from "./authored-market-liquidity-completion.ts";
import * as priceDiscovery from "./authored-market-price-discovery.ts";
import * as settlement from "./authored-market-settlement.ts";
import * as sessions from "./authored-market-sessions.ts";
import * as integrity from "./authored-market-integrity.ts";
import * as caseAnalysis from "./authored-market-case-analysis.ts";
import { createAuthoredLessonLookup } from "./authored-lesson-lookup.ts";

export const getAuthoredLesson = createAuthoredLessonLookup([
  foundations,
  mechanism,
  workedCase,
  exercise,
  knowledgeCheck,
  participants,
  participantCases,
  venues,
  venueCases,
  instruments,
  instrumentPractice,
  orderTypes,
  orderFollowup,
  transactionCosts,
  liquidity,
  liquidityCompletion,
  priceDiscovery,
  settlement,
  sessions,
  integrity,
  caseAnalysis,
]);
