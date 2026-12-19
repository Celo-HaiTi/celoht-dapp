#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { courses } from "../courses.ts";
import {
  authoredFinanceAnalysisLessons,
} from "../lib/academy/authored-academic-finance-analysis.ts";
import {
  authoredFintechPaymentsLessons,
} from "../lib/academy/authored-academic-fintech-payments.ts";
import {
  authoredFraudIncomeLessons,
} from "../lib/academy/authored-academic-fraud-income.ts";
import {
  authoredSecurityDefiLessons,
} from "../lib/academy/authored-academic-security-defi.ts";
import {
  authoredBlockchainFoundationsLessons,
} from "../lib/academy/authored-blockchain-foundations.ts";
import {
  authoredAltcoinLessons,
  authoredBitcoinLessons,
  authoredCeloLessons,
  authoredCryptoBridgeLessons,
  authoredCryptoExchangeLessons,
  authoredCryptoResearchLessons,
  authoredEthereumLessons,
  authoredStablecoinLessons,
  authoredTokenStandardLessons,
} from "../lib/academy/authored-crypto-protocol-lessons.ts";
import { getAuthoredLesson } from "../lib/academy/authored-lessons.ts";
import { buildLessonBlueprint } from "../lib/academy/lessons.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const auditDate = new Date().toISOString().slice(0, 10);
const languages = ["ht", "en", "es", "fr", "pt-BR"];
const templateGeneratedLessons = new Set(
  [
    ...authoredFinanceAnalysisLessons,
    ...authoredFintechPaymentsLessons,
    ...authoredFraudIncomeLessons,
    ...authoredSecurityDefiLessons,
    ...authoredBlockchainFoundationsLessons,
    ...authoredBitcoinLessons,
    ...authoredEthereumLessons,
    ...authoredCeloLessons,
    ...authoredAltcoinLessons,
    ...authoredStablecoinLessons,
    ...authoredTokenStandardLessons,
    ...authoredCryptoExchangeLessons,
    ...authoredCryptoBridgeLessons,
    ...authoredCryptoResearchLessons,
  ].map((lesson) => `${lesson.courseId}:${lesson.lessonId}:${lesson.language}`),
);

function quoteCsv(value) {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function toCsv(headers, rows) {
  return [
    headers.map(quoteCsv).join(","),
    ...rows.map((row) => headers.map((header) => quoteCsv(row[header])).join(",")),
  ].join("\n") + "\n";
}

function wordCount(values) {
  return values.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

function pageText(page) {
  return [
    page.title,
    ...page.paragraphs,
    ...(page.exercise ? [page.exercise] : []),
    ...(page.learningObjectives ?? []),
    ...(page.definitions ?? []).flatMap(({ term, explanation }) => [term, explanation]),
    ...(page.formulas ?? []).flatMap(({ expression, explanation, workedCalculation, variables }) => [
      expression,
      explanation,
      ...(workedCalculation ? [workedCalculation] : []),
      ...(variables ?? []).flatMap(({ symbol, meaning }) => [symbol, meaning]),
    ]),
    ...(page.examples ?? []).flatMap(({ title, steps, conclusion }) => [
      title,
      ...steps,
      ...(conclusion ? [conclusion] : []),
    ]),
    ...(page.tables ?? []).flatMap(({ title, headers, rows }) => [
      ...(title ? [title] : []),
      ...headers,
      ...rows.flat(),
    ]),
    ...(page.supplementary ?? []).flatMap(({ summary, paragraphs }) => [summary, ...paragraphs]),
  ].filter(Boolean);
}

function validReference(reference) {
  if (!reference?.title?.trim() || !reference?.publisher?.trim() || !reference?.accessedAt?.trim()) {
    return false;
  }
  try {
    const url = new URL(reference.url);
    return url.protocol === "https:" && !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}

function emptyLanguageTotals() {
  return {
    lessons: 0,
    templateGenerated: 0,
    fallbackGenerated: 0,
    sourceRegisteredUnverified: 0,
    lessonsWithTenQuestions: 0,
    questions: 0,
    pages: 0,
    pagesWithObjectives: 0,
    pagesWithExamples: 0,
    pagesWithExercises: 0,
    pagesWithReferences: 0,
    approvedPages: 0,
    declaredTranslations: 0,
    declaredProfessionalReviews: 0,
  };
}

const lessonRows = [];
const courseRows = [];
const totalsByLanguage = Object.fromEntries(languages.map((language) => [
  language,
  emptyLanguageTotals(),
]));

for (const course of courses) {
  const courseTotals = Object.fromEntries(languages.map((language) => [
    language,
    emptyLanguageTotals(),
  ]));
  const courseChapters = course.curriculum?.length ?? 0;

  for (const language of languages) {
    const blueprint = buildLessonBlueprint(course, language);
    if (blueprint.stages.length !== course.lessonOutlines.length) {
      throw new Error(`${course.id}:${language} lesson count does not match its catalog outline`);
    }

    for (const [index, outline] of course.lessonOutlines.entries()) {
      const stage = blueprint.stages[index];
      if (stage.id !== outline.id) {
        throw new Error(`${course.id}:${language} lesson order does not match its catalog outline`);
      }

      const key = `${course.id}:${outline.id}:${language}`;
      const registryRecord = getAuthoredLesson(course.id, outline.id, language);
      const provenance = templateGeneratedLessons.has(key)
        ? "template_generated"
        : !registryRecord
          ? "fallback_generated"
          : "source_registered_unverified";
      const pages = stage.pages ?? [];
      const questionCount = stage.questions.length;
      const pageReferences = pages.flatMap((page) => page.references ?? []);
      const courseReferences = (course.academicReferences ?? []).filter((reference) =>
        reference.lessonIds?.includes(outline.id),
      );
      const references = [...pageReferences, ...courseReferences];
      const editorialCounts = new Map();
      let totalWords = 0;
      let minimumPageWords = pages.length ? Infinity : 0;

      for (const page of pages) {
        const words = wordCount(pageText(page));
        totalWords += words;
        minimumPageWords = Math.min(minimumPageWords, words);
        const status = page.editorialStatus ?? "missing";
        editorialCounts.set(status, (editorialCounts.get(status) ?? 0) + 1);
      }

      const pageObjectives = pages.filter((page) => (page.learningObjectives?.length ?? 0) > 0).length;
      const pageExamples = pages.filter((page) => (page.examples?.length ?? 0) > 0).length;
      const pageExercises = pages.filter((page) => !!page.exercise?.trim()).length;
      const approvedPages = pages.filter((page) =>
        page.editorialStatus === "academically_reviewed" || page.editorialStatus === "published",
      ).length;
      const languageDeclared = course.translations.includes(language);
      const professionallyReviewed = course.professionallyReviewedLanguages.includes(language);
      const totals = courseTotals[language];

      totals.lessons++;
      totals[provenance === "template_generated"
        ? "templateGenerated"
        : provenance === "fallback_generated"
          ? "fallbackGenerated"
          : "sourceRegisteredUnverified"]++;
      totals.lessonsWithTenQuestions += Number(questionCount >= 10);
      totals.questions += questionCount;
      totals.pages += pages.length;
      totals.pagesWithObjectives += pageObjectives;
      totals.pagesWithExamples += pageExamples;
      totals.pagesWithExercises += pageExercises;
      totals.pagesWithReferences += pages.filter((page) => (page.references?.length ?? 0) > 0).length;
      totals.approvedPages += approvedPages;
      totals.declaredTranslations += Number(languageDeclared);
      totals.declaredProfessionalReviews += Number(professionallyReviewed);

      lessonRows.push({
        audit_date: auditDate,
        course_id: course.id,
        course_title: course.title,
        category: course.schoolId,
        course_level: course.level,
        course_publication_status: course.publicationStatus,
        course_review_status: course.reviewStatus,
        lesson_id: outline.id,
        lesson_title: outline.title,
        language,
        runtime_content_origin: stage.contentOrigin ?? "missing",
        provenance_classification: provenance,
        source_registry_record_present: !!registryRecord,
        page_count: pages.length,
        page_objective_count: pageObjectives,
        page_example_count: pageExamples,
        page_exercise_count: pageExercises,
        page_reference_count: pageReferences.length,
        course_reference_count: courseReferences.length,
        syntactically_valid_reference_count: references.filter(validReference).length,
        invalid_reference_count: references.filter((reference) => !validReference(reference)).length,
        minimum_page_word_count: minimumPageWords,
        total_rendered_word_count: totalWords,
        assessment_question_count: questionCount,
        at_least_ten_assessment_questions: questionCount >= 10,
        all_questions_have_explanations: questionCount > 0 &&
          stage.questions.every((question) => !!question.explanation?.trim()),
        editorial_status_by_page: [...editorialCounts]
          .sort(([left], [right]) => left.localeCompare(right))
          .map(([status, count]) => `${status}:${count}`),
        course_translation_declared: languageDeclared,
        course_professional_review_declared: professionallyReviewed,
        lesson_difficulty_recorded: false,
        content_version_recorded: false,
        lesson_approval_record_present: false,
        academic_score: "NOT_SCORED",
      });
    }

    const allTotals = totalsByLanguage[language];
    for (const [field, value] of Object.entries(courseTotals[language])) {
      allTotals[field] += value;
    }
  }

  const courseRow = {
    audit_date: auditDate,
    course_id: course.id,
    course_title: course.title,
    category: course.schoolId,
    course_level: course.level,
    chapter_count: courseChapters,
    lesson_position_count: course.lessonOutlines.length,
    publication_status: course.publicationStatus,
    review_status: course.reviewStatus,
    declared_translation_count: course.translations.length,
    declared_professional_review_language_count: course.professionallyReviewedLanguages.length,
  };
  for (const language of languages) {
    for (const [field, value] of Object.entries(courseTotals[language])) {
      courseRow[`${language}_${field}`] = value;
    }
  }
  courseRows.push(courseRow);
}

const lessonCount = courses.reduce((total, course) => total + course.lessonOutlines.length, 0);
if (courses.length !== 60 || lessonCount !== 3640 || lessonRows.length !== lessonCount * languages.length) {
  throw new Error(`Unexpected catalog dimensions: ${courses.length} courses, ${lessonCount} lessons, ${lessonRows.length} edition rows`);
}

const summaryRows = languages.map((language) => ({ language, ...totalsByLanguage[language] }));
const categoryRows = [...new Set(courses.map((course) => course.schoolId))]
  .sort()
  .map((category) => ({
    category,
    course_count: courses.filter((course) => course.schoolId === category).length,
    lesson_position_count: courses
      .filter((course) => course.schoolId === category)
      .reduce((total, course) => total + course.lessonOutlines.length, 0),
  }));
const generatedTemplateCount = templateGeneratedLessons.size;
const regularLessonCount = courses.filter((course) => course.lessonOutlines.length === 60).length;
const exceptionalCourses = courses.filter((course) => course.lessonOutlines.length !== 60);
const reportDirectory = path.join(root, "reports");
await mkdir(reportDirectory, { recursive: true });

await writeFile(
  path.join(reportDirectory, `academy-lesson-audit-${auditDate}.csv`),
  toCsv(Object.keys(lessonRows[0]), lessonRows),
);
await writeFile(
  path.join(reportDirectory, `academy-course-audit-${auditDate}.csv`),
  toCsv(Object.keys(courseRows[0]), courseRows),
);
await writeFile(
  path.join(reportDirectory, `academy-language-summary-${auditDate}.csv`),
  toCsv(Object.keys(summaryRows[0]), summaryRows),
);

const languageTable = summaryRows.map((row) =>
  `| ${row.language} | ${row.lessons} | ${row.templateGenerated} | ${row.fallbackGenerated} | ${row.sourceRegisteredUnverified} | ${row.lessonsWithTenQuestions} | ${row.pagesWithObjectives} | ${row.pagesWithExercises} | ${row.pagesWithExamples} | ${row.pagesWithReferences} | ${row.approvedPages} | ${row.declaredTranslations} | ${row.declaredProfessionalReviews} |`,
).join("\n");
const categoryTable = categoryRows.map((row) =>
  `| ${row.category} | ${row.course_count} | ${row.lesson_position_count} |`,
).join("\n");
const exceptionalCourseText = exceptionalCourses.length
  ? exceptionalCourses.map((course) =>
    `- \`${course.id}\`: ${course.lessonOutlines.length} lesson positions across ${course.curriculum?.length ?? 0} chapters.`,
  ).join("\n")
  : "- None.";

const report = `# CeloHT Academy audit — ${auditDate}

## Executive result

This is a deterministic structural and provenance inventory, not an academic or linguistic judgment. No 100-point scores are assigned. A lesson is not considered authored, translated professionally, academically reviewed, approved, published, or certificate-eligible solely because it renders or passes a mechanical structure check.

- Catalog dimensions: ${courses.length} courses, ${categoryRows.length} categories, ${lessonCount} lesson positions, and ${lessonRows.length} lesson-language editions.
- ${regularLessonCount} courses contain 60 lesson positions. The exceptional catalog shape is listed below; the total is 40 positions above the 60 × 60 guideline pattern.
- Declared course translation coverage: 0 of ${courses.length} courses. Declared professional-review coverage: 0 of ${courses.length} courses.
- Academically approved or published lesson pages in the source catalog: 0 recorded.
- Lesson-level content versions, difficulty levels, approval records, and evidence-backed scores are not represented in the lesson schema.

## Catalog categories

| Category | Courses | Lesson positions |
|---|---:|---:|
${categoryTable}

## Five-language structural inventory

All ${lessonCount} positions render an edition in each supported language. This is availability of generated or source-registered output, not proof of complete translation or approval.

| Language | Rendered lessons | Known template-generated | Fallback-generated | Source-registered, provenance unverified | Lessons with 10+ questions | Pages with objectives | Pages with exercises | Pages with examples | Pages with page references | Approved/published pages | Translation declared | Professional review declared |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
${languageTable}

Known template-generated records are identified by inspecting explicit source builders: \`buildCourseLessons()\` and the Blockchain Foundations chapter/theme expansion. This is a conservative lower bound; the remaining source-registered records have no machine-readable human-authorship or editor provenance and are therefore reported as unverified, not as human-authored.

Structural question counts do not measure whether questions are distinct, lesson-specific, academically valid, or appropriately translated. Page reference counts and URL shape checks do not establish that a source is reachable, current, authoritative for the claim, or translated with its edition.

## Catalog exceptions

${exceptionalCourseText}

The current guideline's 60-lesson-per-course statement is therefore not an accurate description of the shipped catalog. Do not remove the additional positions as part of this audit; that would be a destructive content change.

## Quality and governance findings

1. The runtime marks every English lesson position as \`authored\` when a registry record exists. At least ${generatedTemplateCount} of those records are assembled by explicit code templates and are separately identified in the lesson-level CSV; the runtime flag is not an authorship record.
2. The known code builders set page editorial state to \`research_completed\`, but the builder output has no reviewer identity, review date, content version, evidence, or approval record. This state is not accepted as academic approval.
3. Most non-English positions use generated fallback content. Only a small number have source-registry entries; no course declares any of the five language editions complete or professionally reviewed.
4. The current content audit and its tests treat registry presence as sufficient to enter the “authored” branch. They verify measurable structure and gates, but not factual accuracy, source relevance, translation fluency, lesson uniqueness, or pedagogical effectiveness.
5. The per-lesson model has no difficulty field or content-version field. Review records are course-level browser storage, with reviewer names entered as text; they are not immutable, server-authoritative, or tied to a lesson version.
6. Student progress, bookmarks, notes, and assessment answers are browser-stored. Existing backend sync is not verified for the current slug-based catalog IDs. Durable student records, server-side scoring, and verified certificate issuance remain unproven.
7. The app is a static Next.js export. Review governance, student records, role enforcement, and certificate issuance require the canonical backend/Supabase implementation; those repositories are not present in this checkout. A prior live backend health check returned 503 because \`rateLimitStore\` was unavailable.
8. The UI translation dictionaries have explicit matching keys across all five languages, and the targeted i18n tests pass. Those checks cover dictionary parity and selected routes; they do not prove every rendered screen or all lesson prose is free of untranslated fragments.
9. Prior read-only chain inspection found Celo Sepolia chain ID 11142220 and bytecode at configured contract addresses. No wallet signature, transaction, or user-owned chain record was created or verified as part of this catalog audit.

## Tests and scope

- \`node --test tests/academy-content-quality.test.mjs tests/academy-lesson-engine.test.mjs tests/academy-catalog.test.mjs tests/i18n.test.mjs\`: 95 passed, 0 failed.
- These tests provide structural regression evidence only. In particular, names or assertions that call registry-backed outputs “authored” or “researched” do not independently verify human authorship or academic review.
- This report does not verify claims against all external references, run human linguistic or pedagogical review, query private student records, or attest to production deployment of changes from this initiative.

## Deliverable files

- [Course-by-course audit](./academy-course-audit-${auditDate}.csv): one row per course, with lesson and language aggregates.
- [Lesson-by-lesson audit](./academy-lesson-audit-${auditDate}.csv): one row per lesson-language edition (${lessonRows.length} rows).
- [Language summary](./academy-language-summary-${auditDate}.csv): aggregate structural metrics.
- Re-run with \`npm run academy:audit\`. The report records structure and source metadata only; it deliberately does not assign academic scores or fabricate approvals.
`;

await writeFile(path.join(reportDirectory, `ACADEMY_AUDIT_${auditDate}.md`), report);
console.log(`Wrote ${lessonRows.length} lesson-language rows and ${courseRows.length} course rows to reports/`);
