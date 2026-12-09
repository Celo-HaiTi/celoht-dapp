import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../courses.ts";
import { auditAcademyContent, auditCourseContent } from "../lib/academy/content-quality.ts";

const report = auditAcademyContent(courses);

test("content audit checks all catalog courses and blocks incomplete publication", () => {
  assert.equal(report.coursesInspected, 60);
  assert.equal(report.coursesPublishable, 0);
  assert.equal(report.coursesIncomplete, 60);
  assert.equal(report.lessonsPerLanguage, 3600);

  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    assert.equal(report.languages[language].lessonsInspected, 3600);
    const authoredEnglishLesson = language === "en" ? 1 : 0;
    assert.equal(report.languages[language].lessonsBelowMinimum, 3600 - authoredEnglishLesson);
    assert.equal(report.languages[language].pagesBelowMinimum, 18000 - (language === "en" ? 5 : 0));
    assert.equal(report.languages[language].lessonsMissingExamples, 3600 - authoredEnglishLesson);
    assert.equal(report.languages[language].lessonsBelowAssessmentMinimum, 3600 - authoredEnglishLesson);
    assert.equal(report.languages[language].lessonsMissingReferences, 3600 - authoredEnglishLesson);
    assert.equal(report.languages[language].pagesWithoutEditorialApproval, 18000);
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
    assert.equal(audit.assessmentQuestionCountComplete, false, audit.courseId);
    assert.equal(audit.editorialReviewComplete, false, audit.courseId);
    assert.equal(audit.referencesComplete, false, audit.courseId);
    assert.equal(audit.invalidReferences, 0, audit.courseId);
    assert.equal(audit.publishable, false, audit.courseId);
    assert.ok(Object.values(audit.languages).every((language) =>
      language.lessonRelationshipsComplete,
    ), audit.courseId);
    for (const [language, result] of Object.entries(audit.languages)) {
      const authoredLessonHasLanguageParity =
        audit.courseId !== "trading-risk-management" || language === "en";
      assert.equal(result.translationStructureComplete, authoredLessonHasLanguageParity, audit.courseId);
    }
    assert.ok(audit.issues.includes("lessons-below-word-target"), audit.courseId);
    assert.ok(audit.issues.includes("pages-below-word-target"), audit.courseId);
    assert.ok(audit.issues.includes("lesson-examples-missing"), audit.courseId);
    assert.ok(audit.issues.includes("assessment-question-count-incomplete"), audit.courseId);
    assert.ok(audit.issues.includes("lesson-references-incomplete"), audit.courseId);
    assert.ok(audit.issues.includes("editorial-review-incomplete"), audit.courseId);
    assert.ok(audit.issues.includes("references-incomplete"), audit.courseId);
  }
  const tradingRiskAudit = report.courseAudits.find((audit) => audit.courseId === "trading-risk-management");
  assert.ok(tradingRiskAudit);
  assert.equal(tradingRiskAudit.languages.en.lessonsBelowMinimum, 59);
  assert.equal(tradingRiskAudit.languages.en.lessonsMissingExamples, 59);
  assert.equal(tradingRiskAudit.languages.en.lessonsBelowAssessmentMinimum, 59);
  assert.equal(tradingRiskAudit.languages.en.lessonsMissingReferences, 59);
  assert.ok(report.courseAudits.filter((audit) =>
    audit.issues.includes("generated-template-content"),
  ).length >= 58);
});

test("content audit rejects unsafe and malformed source URLs", () => {
  const course = courses[0];
  const invalidCourse = {
    ...course,
    academicReferences: [{
      id: "unsafe-reference",
      title: "Unverified source",
      publisher: "Unknown",
      url: "javascript:alert(1)",
      accessedAt: "2026-01-01",
      lessonIds: [course.lessonOutlines[0].id],
    }],
  };
  const audit = auditCourseContent(invalidCourse);
  assert.equal(audit.invalidReferences, 1);
  assert.equal(audit.referencesComplete, false);
  assert.ok(audit.issues.includes("invalid-references"));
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
