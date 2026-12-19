import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../courses.ts";
import { buildLessonBlueprint } from "../lib/academy/lessons.ts";
import { buildClientLessonBlueprint } from "../lib/academy/lesson-client.ts";

const courseIds = [
  "analysis-capital-markets",
  "fintech-digital-banking",
  "fraud-investigation",
  "defi-foundations",
  "crypto-blockchain-foundations",
  "crypto-bitcoin",
  "trading-market-foundations",
  "trading-technical-analysis",
  "trading-price-action",
  "trading-risk-management",
  "payments-card-fundamentals",
  "payments-virtual-cards",
  "financial-literacy-household-budget-design",
];
const languages = ["ht", "en", "es", "fr", "pt-BR"];

test("course-specific lesson loading preserves every registered edition", async () => {
  for (const courseId of courseIds) {
    const course = courses.find((item) => item.id === courseId);
    assert.ok(course, `Expected catalog course ${courseId}`);

    const fullInitialBlueprint = buildLessonBlueprint(course, "en");
    const initialBlueprint = {
      ...fullInitialBlueprint,
      stages: fullInitialBlueprint.stages.slice(0, 1),
    };
    for (const language of languages) {
      const expected = buildLessonBlueprint(course, language);
      const actual = await buildClientLessonBlueprint(course, language, initialBlueprint, "en");
      assert.deepEqual(actual, expected, `${courseId} (${language})`);
    }
  }
});
