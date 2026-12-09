import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../courses.ts";
import { auditAcademyContent } from "../lib/academy/content-quality.ts";

const report = auditAcademyContent(courses);

test("content audit checks all catalog courses and blocks incomplete publication", () => {
  assert.equal(report.coursesInspected, 60);
  assert.equal(report.coursesPublishable, 0);
  assert.equal(report.coursesIncomplete, 60);
  assert.equal(report.lessonsPerLanguage, 3600);

  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    assert.equal(report.languages[language].lessonsInspected, 3600);
    assert.equal(report.languages[language].lessonsBelowMinimum, 3600);
    assert.equal(report.languages[language].coursesWithCompleteTranslation, 0);
    assert.equal(report.languages[language].coursesProfessionallyReviewed, 0);
  }
  for (const language of ["ht", "es", "fr", "pt-BR"]) {
    assert.ok(report.languages[language].untranslatedParagraphs > 0);
  }

  for (const audit of report.courseAudits) {
    assert.equal(audit.curriculumComplete, true, audit.courseId);
    assert.equal(audit.lessonRelationshipsComplete, true, audit.courseId);
    assert.equal(audit.assessmentExplanationsComplete, true, audit.courseId);
    assert.equal(audit.referencesComplete, false, audit.courseId);
    assert.equal(audit.publishable, false, audit.courseId);
    assert.ok(Object.values(audit.languages).every((language) =>
      language.lessonRelationshipsComplete,
    ), audit.courseId);
    assert.ok(audit.issues.includes("lessons-below-word-target"), audit.courseId);
    assert.ok(audit.issues.includes("references-incomplete"), audit.courseId);
  }
  assert.ok(report.courseAudits.filter((audit) =>
    audit.issues.includes("generated-template-content"),
  ).length >= 58);
});

test("no catalog course marked published can bypass the content audit", () => {
  const auditById = new Map(report.courseAudits.map((audit) => [audit.courseId, audit]));

  for (const course of courses) {
    if (course.publicationStatus === "published") {
      assert.equal(course.reviewStatus, "approved", course.id);
      assert.equal(auditById.get(course.id)?.publishable, true, course.id);
    }
  }
});
