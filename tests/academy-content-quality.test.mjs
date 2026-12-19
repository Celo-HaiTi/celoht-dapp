import test from "node:test";
import assert from "node:assert/strict";
import { courses } from "../courses.ts";
import { auditAcademyContent, auditCourseContent } from "../lib/academy/content-quality.ts";
import { buildLessonBlueprint } from "../lib/academy/lessons.ts";

const report = auditAcademyContent(courses);

test("content audit checks all catalog courses and blocks incomplete publication", () => {
  assert.equal(report.coursesInspected, 60);
  assert.equal(report.coursesPublishable, 0);
  assert.equal(report.coursesIncomplete, 60);
  assert.equal(report.lessonsPerLanguage, 3640);

  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    const authoredLessons = language === "en" ? 3640 : language === "ht" ? 9 : language === "es" ? 7 : 6;
    const lessonsWithExamples = authoredLessons;
    assert.equal(report.languages[language].lessonsInspected, 3640);
    assert.equal(report.languages[language].lessonsBelowMinimum, 3640 - authoredLessons);
    assert.equal(
      report.languages[language].pagesBelowMinimum,
      language === "en" ? 0 : 18200 - authoredLessons * 5,
    );
    assert.equal(report.languages[language].lessonsMissingExamples, 3640 - lessonsWithExamples);
    assert.equal(report.languages[language].lessonsBelowAssessmentMinimum, 3640 - authoredLessons);
    assert.equal(
      report.languages[language].lessonsMissingReferences,
      language === "en" ? 0 : 3640 - authoredLessons,
    );
    assert.equal(report.languages[language].pagesWithoutEditorialApproval, 18200);
    assert.equal(report.languages[language].coursesWithCompleteTranslation, 0);
    assert.equal(report.languages[language].coursesProfessionallyReviewed, 0);
  }
  assert.equal(report.languages.en.pagesMissingExercises, 0);
  assert.equal(report.languages.en.lessonsMissingExamples, 0);
  assert.equal(report.languages.en.lessonsBelowAssessmentMinimum, 0);
  assert.equal(report.languages.en.lessonsBelowMinimum, 0);
  assert.equal(report.courseAudits.reduce((total, audit) =>
    total + audit.languages.en.repeatedParagraphs,
  0), 0);
  const blockchainFoundationsAudit = report.courseAudits.find((audit) =>
    audit.courseId === "crypto-blockchain-foundations",
  );
  assert.ok(blockchainFoundationsAudit);
  assert.equal(blockchainFoundationsAudit.lessonCount, 100);
  assert.equal(blockchainFoundationsAudit.curriculumComplete, true);
  assert.equal(blockchainFoundationsAudit.languages.en.lessonsBelowMinimum, 0);
  assert.equal(blockchainFoundationsAudit.languages.en.pagesBelowMinimum, 0);
  assert.equal(blockchainFoundationsAudit.languages.en.lessonsMissingExamples, 0);
  assert.equal(blockchainFoundationsAudit.languages.en.lessonsBelowAssessmentMinimum, 0);
  assert.equal(blockchainFoundationsAudit.languages.en.lessonsMissingReferences, 0);
  assert.equal(blockchainFoundationsAudit.languages.en.repeatedParagraphs, 0);
  for (const language of ["ht", "es", "fr", "pt-BR"]) {
    assert.equal(report.languages[language].coursesProfessionallyReviewed, 0);
  }

  for (const audit of report.courseAudits) {
    assert.equal(audit.curriculumComplete, true, audit.courseId);
    assert.equal(audit.lessonRelationshipsComplete, true, audit.courseId);
    assert.equal(typeof audit.assessmentExplanationsComplete, "boolean", audit.courseId);
    assert.equal(typeof audit.assessmentQuestionCountComplete, "boolean", audit.courseId);
    assert.equal(typeof audit.editorialReviewComplete, "boolean", audit.courseId);
    assert.equal(typeof audit.referencesComplete, "boolean", audit.courseId);
    assert.equal(audit.invalidReferences, 0, audit.courseId);
    assert.equal(audit.publishable, false, audit.courseId);
    assert.ok(Object.values(audit.languages).every((language) =>
      language.lessonRelationshipsComplete,
    ), audit.courseId);
    for (const [language, result] of Object.entries(audit.languages)) {
      assert.equal(typeof result.translationStructureComplete, "boolean", `${audit.courseId}:${language}`);
    }
  }
  const tradingRiskAudit = report.courseAudits.find((audit) => audit.courseId === "trading-risk-management");
  assert.ok(tradingRiskAudit);
  assert.equal(tradingRiskAudit.languages.en.lessonCount, 60);
  assert.equal(tradingRiskAudit.languages.en.lessonsBelowMinimum, 0);
  assert.equal(tradingRiskAudit.languages.en.pagesBelowMinimum, 0);
  assert.equal(tradingRiskAudit.languages.en.lessonsMissingExamples, 0);
  assert.equal(tradingRiskAudit.languages.en.lessonsBelowAssessmentMinimum, 0);
  assert.equal(tradingRiskAudit.languages.en.lessonsMissingReferences, 0);
  assert.equal(tradingRiskAudit.languages.en.repeatedParagraphs, 0);
  const technicalAnalysisAudit = report.courseAudits.find((audit) => audit.courseId === "trading-technical-analysis");
  assert.ok(technicalAnalysisAudit);
  assert.equal(technicalAnalysisAudit.languages.en.lessonCount, 60);
  assert.equal(technicalAnalysisAudit.languages.en.lessonsBelowMinimum, 0);
  assert.equal(technicalAnalysisAudit.languages.en.pagesBelowMinimum, 0);
  assert.equal(technicalAnalysisAudit.languages.en.lessonsMissingExamples, 0);
  assert.equal(technicalAnalysisAudit.languages.en.lessonsBelowAssessmentMinimum, 0);
  assert.equal(technicalAnalysisAudit.languages.en.repeatedParagraphs, 0);
  const marketFoundationsAudit = report.courseAudits.find((audit) => audit.courseId === "trading-market-foundations");
  assert.ok(marketFoundationsAudit);
  assert.equal(marketFoundationsAudit.languages.en.lessonCount, 60);
  assert.equal(marketFoundationsAudit.languages.en.lessonsBelowMinimum, 0);
  assert.equal(marketFoundationsAudit.languages.en.pagesBelowMinimum, 0);
  assert.equal(marketFoundationsAudit.languages.en.lessonsMissingExamples, 0);
  for (const courseId of [
    "trading-price-action",
    "trading-psychology",
    "trading-forex",
    "trading-indices-commodities",
    "trading-fundamental-analysis",
    "trading-backtesting",
    "trading-professional-journal",
    "crypto-bitcoin",
    "crypto-ethereum",
    "crypto-celo",
    "crypto-altcoins",
    "crypto-stablecoins",
    "crypto-token-standards",
    "crypto-exchanges",
    "crypto-bridges",
    "crypto-research",
    "security-private-key",
    "security-wallets",
    "security-smart-contract",
    "security-incident-response",
    "defi-foundations",
    "defi-lending",
    "defi-governance",
    "defi-risk",
    "fintech-digital-banking",
    "fintech-mobile-payments",
    "fintech-processors",
    "fintech-api-security",
    "fintech-regulatory-tech",
    "fintech-product-architecture",
    "payments-card-fundamentals",
    "payments-virtual-cards",
    "payments-transaction-security",
    "payments-reconciliation",
    "fraud-ponzi-basics",
    "fraud-platform-verification",
    "fraud-rug-pulls",
    "fraud-phishing-social-engineering",
    "fraud-investigation",
    "income-freelancing",
    "income-ecommerce",
    "income-affiliate",
    "income-digital-products",
    "income-business-planning",
    "investment-stock-markets",
    "investment-etfs",
    "investment-bonds",
    "investment-valuation",
    "investment-portfolio",
    "literacy-debt",
    "literacy-resilience",
    "compliance-financial-regulation",
    "compliance-risk-program",
    "analysis-financial-statements",
    "analysis-capital-markets",
  ]) {
    const courseAudit = report.courseAudits.find((audit) => audit.courseId === courseId);
    assert.ok(courseAudit, courseId);
    assert.equal(courseAudit.languages.en.lessonCount, 60);
    assert.equal(courseAudit.languages.en.lessonsBelowMinimum, 0);
    assert.equal(courseAudit.languages.en.pagesBelowMinimum, 0);
    assert.equal(courseAudit.languages.en.lessonsMissingExamples, 0);
    assert.equal(courseAudit.languages.en.lessonsBelowAssessmentMinimum, 0);
    assert.equal(courseAudit.languages.en.lessonsMissingReferences, 0);
    assert.equal(courseAudit.languages.en.pagesMissingExercises, 0);
    assert.equal(courseAudit.languages.en.repeatedParagraphs, 0);
  }
  const virtualCardAudit = report.courseAudits.find((audit) => audit.courseId === "payments-virtual-cards");
  assert.ok(virtualCardAudit);
  assert.equal(virtualCardAudit.publishable, false);
  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    const incompleteLessons = language === "en" ? 0 : 59;
    assert.equal(virtualCardAudit.languages[language].lessonsBelowMinimum, incompleteLessons, language);
    assert.equal(virtualCardAudit.languages[language].pagesBelowMinimum, incompleteLessons * 5, language);
    assert.equal(virtualCardAudit.languages[language].lessonsMissingExamples, incompleteLessons, language);
    assert.equal(virtualCardAudit.languages[language].lessonsBelowAssessmentMinimum, incompleteLessons, language);
    assert.equal(virtualCardAudit.languages[language].lessonsMissingReferences, incompleteLessons, language);
    assert.equal(typeof virtualCardAudit.languages[language].translationStructureComplete, "boolean", language);
  }
  const householdBudgetAudit = report.courseAudits.find((audit) =>
    audit.courseId === "financial-literacy-household-budget-design",
  );
  assert.ok(householdBudgetAudit);
  assert.equal(householdBudgetAudit.publishable, false);
  for (const language of ["ht", "en", "es", "fr", "pt-BR"]) {
    const authoredHouseholdLessons = language === "en" ? 60 : language === "ht" ? 6 : language === "es" ? 4 : 3;
    assert.equal(householdBudgetAudit.languages[language].lessonsBelowMinimum, 60 - authoredHouseholdLessons, language);
    assert.equal(
      householdBudgetAudit.languages[language].pagesBelowMinimum,
      language === "en" ? 0 : 300 - authoredHouseholdLessons * 5,
      language,
    );
    assert.equal(householdBudgetAudit.languages[language].lessonsMissingExamples, 60 - authoredHouseholdLessons, language);
    assert.equal(householdBudgetAudit.languages[language].lessonsBelowAssessmentMinimum, 60 - authoredHouseholdLessons, language);
    assert.equal(householdBudgetAudit.languages[language].lessonsMissingReferences, 60 - authoredHouseholdLessons, language);
    assert.equal(typeof householdBudgetAudit.languages[language].translationStructureComplete, "boolean", language);
  }
  assert.equal(report.courseAudits.filter((audit) =>
    audit.issues.includes("generated-template-content"),
  ).length, 0);
});

test("repeated English lesson paragraphs receive page-specific context", () => {
  const course = courses.find((entry) => entry.id === "trading-price-action");
  assert.ok(course);
  const blueprint = buildLessonBlueprint(course, "en");
  const paragraphs = blueprint.stages.flatMap((stage) =>
    (stage.pages ?? []).flatMap((page) => page.paragraphs),
  );
  assert.equal(new Set(paragraphs.map((paragraph) =>
    paragraph.toLocaleLowerCase().replace(/\s+/g, " ").trim(),
  )).size, paragraphs.length);
  assert.ok(paragraphs.some((paragraph) =>
    paragraph.includes("Apply this repeated principle specifically to"),
  ));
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
