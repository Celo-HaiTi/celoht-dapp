import type { Course, CourseTranslationStatus } from "../../courses";
import { buildLessonBlueprint, type LessonPage, type LessonReference } from "./lessons.ts";

export const ACADEMY_LANGUAGES: CourseTranslationStatus[] = ["ht", "en", "es", "fr", "pt-BR"];
export const MINIMUM_SUBSTANTIVE_LESSON_WORDS = 800;
export const MINIMUM_SUBSTANTIVE_PAGE_WORDS = 400;
export const MINIMUM_LESSON_ASSESSMENT_QUESTIONS = 10;

const generatedCopyPatterns = [
  /this lesson focuses on .+ and its relationship to/i,
  /application prompt: identify the relevant .+ evidence/i,
  /worked case: a learner assessing/i,
  /evidence check: compare the case with official primary-source guidance/i,
];

export type CourseLanguageAudit = {
  lessonCount: number;
  lessonRelationshipsComplete: boolean;
  lessonsBelowMinimum: number;
  pagesBelowMinimum: number;
  lessonsMissingExamples: number;
  pagesMissingExercises: number;
  lessonsBelowAssessmentMinimum: number;
  lessonsMissingReferences: number;
  pagesWithoutEditorialApproval: number;
  repeatedParagraphs: number;
  untranslatedParagraphs: number;
  generatedTemplateParagraphs: number;
  translationStructureComplete: boolean;
  translationListed: boolean;
  professionallyReviewed: boolean;
};

export type CourseContentAudit = {
  courseId: string;
  lessonCount: number;
  curriculumComplete: boolean;
  lessonRelationshipsComplete: boolean;
  assessmentExplanationsComplete: boolean;
  assessmentQuestionCountComplete: boolean;
  editorialReviewComplete: boolean;
  referencesComplete: boolean;
  invalidReferences: number;
  languages: Record<CourseTranslationStatus, CourseLanguageAudit>;
  issues: string[];
  publishable: boolean;
};

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

function normalizedParagraph(value: string) {
  return value.toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

function hasValidAccessDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isValidReference(reference: LessonReference) {
  let validUrl = false;
  try {
    const url = new URL(reference.url);
    validUrl = url.protocol === "https:" && !!url.hostname && !url.username && !url.password;
  } catch {
    validUrl = false;
  }
  return !!reference.id.trim() &&
    !!reference.title.trim() &&
    !!reference.publisher.trim() &&
    validUrl &&
    hasValidAccessDate(reference.accessedAt);
}

function isReferenceComplete(
  course: Course,
  blueprint: ReturnType<typeof buildLessonBlueprint>,
) {
  const lessonIds = new Set(course.lessonOutlines.map((lesson) => lesson.id));
  const pageReferences = blueprint.stages.flatMap((stage) =>
    (stage.pages ?? []).flatMap((page) => page.references ?? []),
  );
  const courseReferences = course.academicReferences;
  if (courseReferences.length === 0 && pageReferences.length === 0) return false;

  const coveredLessons = new Set<string>();
  for (const reference of courseReferences) {
    if (!isValidReference(reference) ||
      reference.lessonIds.length === 0 ||
      reference.lessonIds.some((lessonId) => !lessonIds.has(lessonId))) {
      return false;
    }

    reference.lessonIds.forEach((lessonId) => coveredLessons.add(lessonId));
  }

  if (pageReferences.some((reference) => !isValidReference(reference))) return false;
  blueprint.stages.forEach((stage) => {
    if ((stage.pages ?? []).some((page) => (page.references ?? []).some(isValidReference))) {
      coveredLessons.add(stage.id);
    }
  });
  return [...lessonIds].every((lessonId) => coveredLessons.has(lessonId));
}

function countInvalidReferences(
  course: Course,
  blueprint: ReturnType<typeof buildLessonBlueprint>,
) {
  const courseReferences = course.academicReferences;
  const pageReferences = blueprint.stages.flatMap((stage) =>
    (stage.pages ?? []).flatMap((page) => page.references ?? []),
  );
  return courseReferences.filter((reference) =>
    !isValidReference(reference) ||
    reference.lessonIds.length === 0 ||
    reference.lessonIds.some((lessonId) =>
      !course.lessonOutlines.some((lesson) => lesson.id === lessonId),
    ),
  ).length + pageReferences.filter((reference) => !isValidReference(reference)).length;
}

function hasCompleteCurriculum(course: Course) {
  if (course.curriculum.length === 0 || course.lessonOutlines.length === 0) return false;
  const outlineById = new Map(course.lessonOutlines.map((lesson) => [lesson.id, lesson]));
  const outlineIds = new Set(outlineById.keys());
  if (outlineIds.size !== course.lessonOutlines.length ||
    course.curriculum.reduce((total, chapter) => total + chapter.lessonIds.length, 0) !== course.lessonOutlines.length) {
    return false;
  }
  const courseSlug = course.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return course.curriculum.every((chapter, index) =>
    chapter.number === index + 1 &&
    chapter.lessonIds.length > 0 &&
    chapter.objectives.length > 0 &&
    chapter.lessonIds.every((lessonId) => {
      const lesson = outlineById.get(lessonId);
      return !!lesson && lesson.chapterId === `${courseSlug}-chapter-${chapter.number}`;
    }),
  );
}

function getTranslatablePageText(page: LessonPage) {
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
  ];
}

function hasTranslationStructureParity(
  localized: ReturnType<typeof buildLessonBlueprint>,
  english: ReturnType<typeof buildLessonBlueprint>,
) {
  return localized.stages.length === english.stages.length &&
    localized.stages.every((stage, stageIndex) => {
      const englishStage = english.stages[stageIndex];
      return stage.questions.length === englishStage.questions.length &&
        (stage.pages?.length ?? 0) === (englishStage.pages?.length ?? 0) &&
        stage.questions.every((question, questionIndex) => {
          const englishQuestion = englishStage.questions[questionIndex];
          return !!question.prompt.trim() &&
            !!question.explanation.trim() &&
            question.type === englishQuestion.type &&
            (question.options?.length ?? 0) === (englishQuestion.options?.length ?? 0);
        }) &&
        (stage.pages ?? []).every((page, pageIndex) => {
          const englishPage = englishStage.pages?.[pageIndex];
          return !!englishPage &&
            page.paragraphs.length === englishPage.paragraphs.length &&
            (page.learningObjectives?.length ?? 0) === (englishPage.learningObjectives?.length ?? 0) &&
            (page.definitions?.length ?? 0) === (englishPage.definitions?.length ?? 0) &&
            (page.formulas?.length ?? 0) === (englishPage.formulas?.length ?? 0) &&
            (page.examples?.length ?? 0) === (englishPage.examples?.length ?? 0) &&
            (page.tables?.length ?? 0) === (englishPage.tables?.length ?? 0) &&
            (page.supplementary?.length ?? 0) === (englishPage.supplementary?.length ?? 0) &&
            (!!page.exercise?.trim() === !!englishPage.exercise?.trim());
        });
    });
}

function countUntranslatedContent(
  localized: ReturnType<typeof buildLessonBlueprint>,
  english: ReturnType<typeof buildLessonBlueprint>,
) {
  let count = 0;
  localized.stages.forEach((stage, stageIndex) => {
    const englishStage = english.stages[stageIndex];
    stage.pages?.forEach((page, pageIndex) => {
      const englishPage = englishStage?.pages?.[pageIndex];
      getTranslatablePageText(page).forEach((text, textIndex) => {
        const englishText = englishPage && getTranslatablePageText(englishPage)[textIndex];
        if (
          text.length > 80 &&
          !text.includes("https://") &&
          englishText &&
          normalizedParagraph(text) === normalizedParagraph(englishText)
        ) {
          count++;
        }
      });
    });
  });
  return count;
}

function getSubstantivePageText(page: LessonPage) {
  return [
    ...page.paragraphs,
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
    ...(page.exercise ? [page.exercise] : []),
  ].join(" ");
}

export function auditCourseContent(course: Course): CourseContentAudit {
  const issues = new Set<string>();
  const curriculumComplete = hasCompleteCurriculum(course);
  if (!curriculumComplete) issues.add("curriculum-incomplete");

  const english = buildLessonBlueprint(course, "en");
  const lessonRelationshipsComplete = english.stages.length === course.lessonOutlines.length &&
    english.stages.every((stage, index) => stage.id === course.lessonOutlines[index]?.id);
  if (!lessonRelationshipsComplete) issues.add("lesson-id-relationship-mismatch");
  const assessmentExplanationsComplete = course.lessonOutlines.every((outline) => {
    const stage = english.stages.find((item) => item.id === outline.id);
    return !!stage && stage.questions.length > 0 &&
      stage.questions.every((question) => question.explanation.trim().length > 0);
  });
  if (!assessmentExplanationsComplete) issues.add("assessment-explanations-incomplete");

  const assessmentQuestionCountComplete = course.lessonOutlines.every((outline) => {
    const stage = english.stages.find((item) => item.id === outline.id);
    return !!stage && stage.questions.length >= MINIMUM_LESSON_ASSESSMENT_QUESTIONS;
  });
  if (!assessmentQuestionCountComplete) issues.add("assessment-question-count-incomplete");

  const editorialReviewComplete = english.stages.every((stage) =>
    stage.pages?.length === 5 &&
    stage.pages.every((page) =>
      page.editorialStatus === "academically_reviewed" || page.editorialStatus === "published",
    ),
  );
  if (!editorialReviewComplete) issues.add("editorial-review-incomplete");

  const referencesComplete = isReferenceComplete(course, english);
  if (!referencesComplete) issues.add("references-incomplete");
  const invalidReferences = countInvalidReferences(course, english);
  if (invalidReferences > 0) issues.add("invalid-references");

  const languages = {} as Record<CourseTranslationStatus, CourseLanguageAudit>;

  for (const language of ACADEMY_LANGUAGES) {
    const blueprint = language === "en" ? english : buildLessonBlueprint(course, language);
    const lessonRelationshipsComplete = blueprint.stages.length === course.lessonOutlines.length &&
      blueprint.stages.every((stage, index) => stage.id === course.lessonOutlines[index]?.id);
    let lessonsBelowMinimum = 0;
    let pagesBelowMinimum = 0;
    let lessonsMissingExamples = 0;
    let pagesMissingExercises = 0;
    let lessonsBelowAssessmentMinimum = 0;
    let lessonsMissingReferences = 0;
    let pagesWithoutEditorialApproval = 0;
    let generatedTemplateParagraphs = 0;
    const paragraphCounts = new Map<string, number>();

    for (const stage of blueprint.stages) {
      const pages = stage.pages ?? [];
      if (stage.contentOrigin !== "authored") {
        lessonsBelowMinimum++;
        lessonsMissingExamples++;
        lessonsBelowAssessmentMinimum++;
        lessonsMissingReferences++;
        pagesBelowMinimum += pages.length;
        pagesMissingExercises += pages.length;
        pagesWithoutEditorialApproval += pages.filter((page) =>
          page.editorialStatus !== "academically_reviewed" && page.editorialStatus !== "published",
        ).length;
        continue;
      }

      const substantiveText = (stage.pages ?? [])
        .map(getSubstantivePageText)
        .join(" ");
      if (wordCount(substantiveText) < MINIMUM_SUBSTANTIVE_LESSON_WORDS) {
        lessonsBelowMinimum++;
      }

      if (!pages.some((page) => page.examples?.some((example) =>
        example.title.trim() && example.steps.some((step) => step.trim()),
      ))) {
        lessonsMissingExamples++;
      }
      if (stage.questions.length < MINIMUM_LESSON_ASSESSMENT_QUESTIONS) {
        lessonsBelowAssessmentMinimum++;
      }
      const hasLessonReference = pages.some((page) =>
        page.references?.some(isValidReference),
      ) || course.academicReferences.some((reference) =>
        reference.lessonIds.includes(stage.id) && isValidReference(reference),
      );
      if (!hasLessonReference) lessonsMissingReferences++;

      for (const page of pages) {
        if (wordCount(getSubstantivePageText(page)) < MINIMUM_SUBSTANTIVE_PAGE_WORDS) {
          pagesBelowMinimum++;
        }
        if (!page.exercise?.trim()) pagesMissingExercises++;
        if (page.editorialStatus !== "academically_reviewed" && page.editorialStatus !== "published") {
          pagesWithoutEditorialApproval++;
        }
      }

      for (const page of stage.pages ?? []) {
        for (const paragraph of page.paragraphs) {
          const normalized = normalizedParagraph(paragraph);
          paragraphCounts.set(normalized, (paragraphCounts.get(normalized) ?? 0) + 1);
          if (generatedCopyPatterns.some((pattern) => pattern.test(paragraph))) {
            generatedTemplateParagraphs++;
          }
        }
      }
    }

    const repeatedParagraphs = [...paragraphCounts.values()]
      .reduce((total, count) => total + Math.max(0, count - 1), 0);
    const untranslatedParagraphs = language === "en"
      ? 0
      : countUntranslatedContent(blueprint, english);
    const translationStructureComplete = language === "en" ||
      hasTranslationStructureParity(blueprint, english);
    const translationListed = course.translations.includes(language);
    const professionallyReviewed = course.professionallyReviewedLanguages.includes(language);

    languages[language] = {
      lessonCount: blueprint.stages.length,
      lessonRelationshipsComplete,
      lessonsBelowMinimum,
      pagesBelowMinimum,
      lessonsMissingExamples,
      pagesMissingExercises,
      lessonsBelowAssessmentMinimum,
      lessonsMissingReferences,
      pagesWithoutEditorialApproval,
      repeatedParagraphs,
      untranslatedParagraphs,
      generatedTemplateParagraphs,
      translationStructureComplete,
      translationListed,
      professionallyReviewed,
    };

    if (blueprint.stages.length !== course.lessonOutlines.length) issues.add("lesson-count-mismatch");
    if (!lessonRelationshipsComplete) issues.add("lesson-id-relationship-mismatch");
    if (lessonsBelowMinimum > 0) issues.add("lessons-below-word-target");
    if (pagesBelowMinimum > 0) issues.add("pages-below-word-target");
    if (lessonsMissingExamples > 0) issues.add("lesson-examples-missing");
    if (pagesMissingExercises > 0) issues.add("page-exercises-missing");
    if (lessonsBelowAssessmentMinimum > 0) issues.add("assessment-question-count-incomplete");
    if (lessonsMissingReferences > 0) issues.add("lesson-references-incomplete");
    if (pagesWithoutEditorialApproval > 0) issues.add("editorial-review-incomplete");
    if (repeatedParagraphs > 0) issues.add("repeated-paragraphs");
    if (generatedTemplateParagraphs > 0) issues.add("generated-template-content");
    if (language !== "en" && untranslatedParagraphs > 0) issues.add("untranslated-content");
    if (!translationStructureComplete) issues.add("translation-structure-incomplete");
    if (!translationListed) issues.add(`translation-missing-${language}`);
    if (!professionallyReviewed) issues.add(`translation-review-missing-${language}`);
  }

  return {
    courseId: course.id,
    lessonCount: course.lessonOutlines.length,
    curriculumComplete,
    lessonRelationshipsComplete,
    assessmentExplanationsComplete,
    assessmentQuestionCountComplete,
    editorialReviewComplete,
    referencesComplete,
    invalidReferences,
    languages,
    issues: [...issues],
    publishable: issues.size === 0,
  };
}

export function auditAcademyContent(courses: Course[]) {
  const courseAudits = courses.map(auditCourseContent);
  const languages = Object.fromEntries(ACADEMY_LANGUAGES.map((language) => {
    const audits = courseAudits.map((audit) => audit.languages[language]);
    return [language, {
      coursesWithCompleteTranslation: audits.filter((audit) => audit.translationListed).length,
      coursesProfessionallyReviewed: audits.filter((audit) => audit.professionallyReviewed).length,
      lessonsInspected: audits.reduce((total, audit) => total + audit.lessonCount, 0),
      lessonsBelowMinimum: audits.reduce((total, audit) => total + audit.lessonsBelowMinimum, 0),
      pagesBelowMinimum: audits.reduce((total, audit) => total + audit.pagesBelowMinimum, 0),
      lessonsMissingExamples: audits.reduce((total, audit) => total + audit.lessonsMissingExamples, 0),
      pagesMissingExercises: audits.reduce((total, audit) => total + audit.pagesMissingExercises, 0),
      lessonsBelowAssessmentMinimum: audits.reduce((total, audit) => total + audit.lessonsBelowAssessmentMinimum, 0),
      lessonsMissingReferences: audits.reduce((total, audit) => total + audit.lessonsMissingReferences, 0),
      pagesWithoutEditorialApproval: audits.reduce((total, audit) => total + audit.pagesWithoutEditorialApproval, 0),
      untranslatedParagraphs: audits.reduce((total, audit) => total + audit.untranslatedParagraphs, 0),
    }];
  })) as Record<CourseTranslationStatus, {
    coursesWithCompleteTranslation: number;
    coursesProfessionallyReviewed: number;
    lessonsInspected: number;
    lessonsBelowMinimum: number;
    pagesBelowMinimum: number;
    lessonsMissingExamples: number;
    pagesMissingExercises: number;
    lessonsBelowAssessmentMinimum: number;
    lessonsMissingReferences: number;
    pagesWithoutEditorialApproval: number;
    untranslatedParagraphs: number;
  }>;

  return {
    coursesInspected: courses.length,
    coursesPublishable: courseAudits.filter((audit) => audit.publishable).length,
    coursesIncomplete: courseAudits.filter((audit) => !audit.publishable).length,
    lessonsPerLanguage: courseAudits.reduce((total, audit) => total + audit.lessonCount, 0),
    languages,
    courseAudits,
  };
}
