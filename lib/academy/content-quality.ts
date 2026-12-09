import type { Course, CourseTranslationStatus } from "../../courses";
import { buildLessonBlueprint } from "./lessons.ts";

export const ACADEMY_LANGUAGES: CourseTranslationStatus[] = ["ht", "en", "es", "fr", "pt-BR"];
export const MINIMUM_SUBSTANTIVE_LESSON_WORDS = 800;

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
  repeatedParagraphs: number;
  untranslatedParagraphs: number;
  generatedTemplateParagraphs: number;
  translationListed: boolean;
  professionallyReviewed: boolean;
};

export type CourseContentAudit = {
  courseId: string;
  lessonCount: number;
  curriculumComplete: boolean;
  lessonRelationshipsComplete: boolean;
  assessmentExplanationsComplete: boolean;
  referencesComplete: boolean;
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

function isReferenceComplete(course: Course) {
  const lessonIds = new Set(course.lessonOutlines.map((lesson) => lesson.id));
  if (course.academicReferences.length === 0) return false;

  const coveredLessons = new Set<string>();
  for (const reference of course.academicReferences) {
    if (
      !reference.id.trim() ||
      !reference.title.trim() ||
      !reference.publisher.trim() ||
      !/^https:\/\//i.test(reference.url) ||
      !hasValidAccessDate(reference.accessedAt) ||
      reference.lessonIds.length === 0 ||
      reference.lessonIds.some((lessonId) => !lessonIds.has(lessonId))
    ) {
      return false;
    }

    reference.lessonIds.forEach((lessonId) => coveredLessons.add(lessonId));
  }

  return [...lessonIds].every((lessonId) => coveredLessons.has(lessonId));
}

function hasCompleteCurriculum(course: Course) {
  if (course.curriculum.length !== 12 || course.lessonOutlines.length !== 60) return false;
  const outlineById = new Map(course.lessonOutlines.map((lesson) => [lesson.id, lesson]));
  const outlineIds = new Set(outlineById.keys());
  if (outlineIds.size !== course.lessonOutlines.length) return false;
  const courseSlug = course.title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return course.curriculum.every((chapter) =>
    chapter.lessonIds.length === 5 &&
    chapter.objectives.length > 0 &&
    chapter.lessonIds.every((lessonId) => {
      const lesson = outlineById.get(lessonId);
      return !!lesson && lesson.chapterId === `${courseSlug}-chapter-${chapter.number}`;
    }),
  );
}

function countUntranslatedParagraphs(
  localized: ReturnType<typeof buildLessonBlueprint>,
  english: ReturnType<typeof buildLessonBlueprint>,
) {
  let count = 0;
  localized.stages.forEach((stage, stageIndex) => {
    const englishStage = english.stages[stageIndex];
    stage.pages?.forEach((page, pageIndex) => {
      const englishPage = englishStage?.pages?.[pageIndex];
      page.paragraphs.forEach((paragraph, paragraphIndex) => {
        const englishParagraph = englishPage?.paragraphs[paragraphIndex];
        if (
          paragraph.length > 80 &&
          !paragraph.includes("https://") &&
          englishParagraph &&
          normalizedParagraph(paragraph) === normalizedParagraph(englishParagraph)
        ) {
          count++;
        }
      });
    });
  });
  return count;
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

  const referencesComplete = isReferenceComplete(course);
  if (!referencesComplete) issues.add("references-incomplete");

  const languages = {} as Record<CourseTranslationStatus, CourseLanguageAudit>;

  for (const language of ACADEMY_LANGUAGES) {
    const blueprint = language === "en" ? english : buildLessonBlueprint(course, language);
    const lessonRelationshipsComplete = blueprint.stages.length === course.lessonOutlines.length &&
      blueprint.stages.every((stage, index) => stage.id === course.lessonOutlines[index]?.id);
    let lessonsBelowMinimum = 0;
    let generatedTemplateParagraphs = 0;
    const paragraphCounts = new Map<string, number>();

    for (const stage of blueprint.stages) {
      const substantiveText = (stage.pages ?? [])
        .flatMap((page) => page.paragraphs)
        .join(" ");
      if (wordCount(substantiveText) < MINIMUM_SUBSTANTIVE_LESSON_WORDS) {
        lessonsBelowMinimum++;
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
      : countUntranslatedParagraphs(blueprint, english);
    const translationListed = course.translations.includes(language);
    const professionallyReviewed = course.professionallyReviewedLanguages.includes(language);

    languages[language] = {
      lessonCount: blueprint.stages.length,
      lessonRelationshipsComplete,
      lessonsBelowMinimum,
      repeatedParagraphs,
      untranslatedParagraphs,
      generatedTemplateParagraphs,
      translationListed,
      professionallyReviewed,
    };

    if (blueprint.stages.length !== course.lessonOutlines.length) issues.add("lesson-count-mismatch");
    if (!lessonRelationshipsComplete) issues.add("lesson-id-relationship-mismatch");
    if (lessonsBelowMinimum > 0) issues.add("lessons-below-word-target");
    if (repeatedParagraphs > 0) issues.add("repeated-paragraphs");
    if (generatedTemplateParagraphs > 0) issues.add("generated-template-content");
    if (language !== "en" && untranslatedParagraphs > 0) issues.add("untranslated-content");
    if (!translationListed) issues.add(`translation-missing-${language}`);
    if (!professionallyReviewed) issues.add(`translation-review-missing-${language}`);
  }

  return {
    courseId: course.id,
    lessonCount: course.lessonOutlines.length,
    curriculumComplete,
    lessonRelationshipsComplete,
    assessmentExplanationsComplete,
    referencesComplete,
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
      untranslatedParagraphs: audits.reduce((total, audit) => total + audit.untranslatedParagraphs, 0),
    }];
  })) as Record<CourseTranslationStatus, {
    coursesWithCompleteTranslation: number;
    coursesProfessionallyReviewed: number;
    lessonsInspected: number;
    lessonsBelowMinimum: number;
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
