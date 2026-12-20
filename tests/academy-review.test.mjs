import test from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../lib/academy/review.ts", import.meta.url), "utf8");
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const review = await import(`data:text/javascript;base64,${Buffer.from(javascript).toString("base64")}`);

const lifecycleSource = readFileSync(new URL("../lib/academy/lifecycle.ts", import.meta.url), "utf8");
const lifecycleJavascript = ts.transpileModule(lifecycleSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const lifecycle = await import(`data:text/javascript;base64,${Buffer.from(lifecycleJavascript).toString("base64")}`);

function memoryStorage() {
  const data = new Map();
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(key, String(value)); },
    removeItem(key) { data.delete(key); },
  };
}

test("lesson lifecycle distinguishes drafting from verified publication", () => {
  assert.equal(lifecycle.lessonLifecycleStatus("draft"), "DRAFT");
  assert.equal(lifecycle.lessonLifecycleStatus("research_completed"), "IN_PROGRESS");
  assert.equal(lifecycle.lessonLifecycleStatus("academic_review_pending"), "ACADEMIC_REVIEW");
  assert.equal(lifecycle.lessonLifecycleStatus("academically_reviewed"), "VERIFIED");
  assert.equal(lifecycle.lessonLifecycleStatus("published"), "PUBLISHED");
  assert.equal(lifecycle.publicationRequiresAllReviews("PUBLISHED"), true);
  assert.equal(lifecycle.publicationRequiresAllReviews("VERIFIED"), false);
});

test("review workflow blocks publication until academic and five translation reviews pass", () => {
  const record = review.createReviewRecord("household-budget");
  assert.equal(review.publicationGate(record, false).eligible, false);

  record.academicStatus = "approved";
  for (const language of ["ht", "en", "fr", "es", "pt-BR"]) {
    record.languages[language].status = "approved";
  }
  assert.equal(review.publicationGate(record, false).eligible, false);
  assert.ok(review.publicationGate(record, false).missing.includes("100-point-quality-score"));
  for (const category of Object.keys(record.qualityScores)) {
    record.qualityScores[category] = review.ACADEMY_QUALITY_STANDARD[category];
  }
  assert.equal(review.academyQualityScore(record), 100);
  assert.equal(review.publicationGate(record, false).eligible, false);
  assert.equal(review.publicationGate(record, true).eligible, true);
  assert.deepEqual(review.publicationGate(record, true).missing, []);
});

test("review records persist in local review storage without pretending to be server records", () => {
  const storage = memoryStorage();
  const record = review.createReviewRecord("course-1");
  record.academicReviewer = "Named subject reviewer";
  record.academicNotes = "Evidence and calculations reviewed.";
  review.saveReviewRecord(record, storage);

  const loaded = review.getReviewRecord("course-1", storage);
  assert.equal(loaded.academicReviewer, "Named subject reviewer");
  assert.equal(loaded.academicNotes, "Evidence and calculations reviewed.");
});
