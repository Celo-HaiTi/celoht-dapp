"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2, ChevronLeft, ChevronRight, CircleHelp, Lightbulb } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useAccount } from "wagmi";
import type { Course } from "@/lib/data/courses";
import {
  getAssessmentProgress,
  getAcademyState,
  getActiveLesson,
  getReadPageIds,
  markCourseComplete,
  markLessonComplete,
  markLessonPageRead,
  saveAssessmentProgress,
  saveLessonNote,
  setActiveLesson,
  toggleLessonBookmark,
} from "@/lib/academy/state";
import {
  type LessonBlueprint,
  type LessonQuestion,
} from "@/lib/academy/lesson-blueprint";
import { buildClientLessonBlueprint } from "@/lib/academy/lesson-client";
import { evaluateLessonAnswer, lessonRequirementsMet } from "@/lib/academy/assessment";
import {
  BackendRequestError,
  enrollBackendCourse,
  isBackendConfigured,
  saveBackendProgress,
  submitBackendAssessment,
} from "@/lib/backend";
import { useI18n } from "@/lib/i18n/context";
import type { Language } from "@/lib/i18n/types";
import { localizedChapterTitle, localizedCourseTitle } from "@/lib/academy/catalog-i18n";
import AcademyLanguageSelector from "@/components/AcademyLanguageSelector";

const progressCache = new Map<string, { raw: string; value: string[] }>();

function logAcademyBackendFailure(operation: string, error: unknown) {
  if (error instanceof BackendRequestError) {
    console.error(`[academy] ${operation} failed`, {
      status: error.status,
      code: error.details.code,
      requestId: error.details.requestId,
    });
    return;
  }

  console.error(`[academy] ${operation} failed unexpectedly`, {
    errorType: error instanceof Error ? error.name : "unknown",
  });
}

export default function CoursePageClient({
  course,
  initialBlueprint,
  initialLanguage,
  contentPublishable,
}: {
  course: Course;
  initialBlueprint: LessonBlueprint;
  initialLanguage: Language;
  contentPublishable: boolean;
}) {
  const { address } = useAccount();
  const studentId = address?.toLowerCase() ?? "guest";
  return (
    <CoursePageContent
      key={`${course.id}:${studentId}`}
      course={course}
      initialBlueprint={initialBlueprint}
      initialLanguage={initialLanguage}
      contentPublishable={contentPublishable}
      address={address}
      studentId={studentId}
    />
  );
}

function CoursePageContent({
  course,
  initialBlueprint,
  initialLanguage,
  contentPublishable,
  address,
  studentId,
}: {
  course: Course;
  initialBlueprint: LessonBlueprint;
  initialLanguage: Language;
  contentPublishable: boolean;
  address?: string;
  studentId: string;
}) {
  const { language, t } = useI18n();
  const courseId = course.id;
  const progress = useSyncExternalStore(subscribeProgress, () => readProgress(address), () => []);
  const effectivelyPublished = course?.publicationStatus === "published" &&
    course.reviewStatus === "approved" &&
    contentPublishable;
  const underReview = course?.publicationStatus === "in_review" || (course?.publicationStatus === "published" && !effectivelyPublished);
  const [loadedLesson, setLoadedLesson] = useState({
    language: initialLanguage,
    blueprint: initialBlueprint,
    complete: false,
  });
  const [loadFailure, setLoadFailure] = useState<Language | null>(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const lesson = loadedLesson.language === language ? loadedLesson.blueprint : null;
  const [activeStage, setActiveStage] = useState(() => {
    const activeLessonId = getActiveLesson(course.id, undefined, address?.toLowerCase() ?? "guest");
    const index = initialBlueprint.stages.findIndex((item) => item.id === activeLessonId);
    return index >= 0 ? index : 0;
  });
  const [activePage, setActivePage] = useState(0);
  const [readPages, setReadPages] = useState<string[]>(() => getReadPageIds(courseId, undefined, studentId));
  const [readingProgress, setReadingProgress] = useState(0);
  const [bookmarkedLessonIds, setBookmarkedLessonIds] = useState(
    () => getAcademyState(undefined, studentId).bookmarkedLessonIds[courseId] ?? [],
  );
  const [statusMessage, setStatusMessage] = useState<string>("");

  useEffect(() => {
    if (loadedLesson.language === language && loadedLesson.complete) return;
    let active = true;
    void buildClientLessonBlueprint(course, language, initialBlueprint, initialLanguage)
      .then((blueprint) => {
        if (active) {
          setLoadedLesson({ language, blueprint, complete: true });
          setLoadFailure(null);
          const activeLessonId = getActiveLesson(courseId, undefined, studentId);
          const index = blueprint.stages.findIndex((stage) => stage.id === activeLessonId);
          setActiveStage(index >= 0 ? index : 0);
        }
      })
      .catch(() => {
        if (active) setLoadFailure(language);
      });

    return () => { active = false; };
  }, [course, courseId, initialBlueprint, initialLanguage, language, loadedLesson.language, loadedLesson.complete, loadAttempt, studentId]);

  useEffect(() => {
    function updateReadingProgress() {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollableHeight > 0
        ? Math.min(100, Math.round((window.scrollY / scrollableHeight) * 100))
        : 100;
      setReadingProgress((current) => current === nextProgress ? current : nextProgress);
    }

    updateReadingProgress();
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", updateReadingProgress);
    return () => {
      window.removeEventListener("scroll", updateReadingProgress);
      window.removeEventListener("resize", updateReadingProgress);
    };
  }, [activePage, activeStage, language]);

  useEffect(() => {
    if (!isBackendConfigured()) return;
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(course.id)) return;
    let active = true;
    void enrollBackendCourse(course.id).catch((error: unknown) => {
      logAcademyBackendFailure("enrollment sync", error);
      if (active) setStatusMessage(t("course.enrollmentUnconfirmed"));
    });
    return () => { active = false; };
  }, [course, t]);
  const [answers, setAnswers] = useState<Record<string, string | number | boolean>>(() =>
    getAssessmentProgress(courseId, undefined, studentId).answers,
  );
  const [results, setResults] = useState<Record<string, { correct: boolean; feedback: string }>>(() =>
    getAssessmentProgress(courseId, undefined, studentId).results,
  );

  if (course.publicationStatus !== "published" && course.publicationStatus !== "in_review") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="section-kicker">{t("course.contentUnavailable")}</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">{localizedCourseTitle(course, language)}</h1>
        <p className="mt-3 text-sm leading-6 text-parchment-100/65">
          {t("course.notApproved")}
        </p>
        <Link href="/learn" className="mt-5 inline-flex text-gold-300">
          {t("course.backToAcademy")}
        </Link>
      </div>
    );
  }

  if (!lesson) {
    const failed = loadFailure === language;
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/learn" className="inline-flex min-h-11 items-center gap-2 text-sm text-parchment-100/60 hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> {t("common.learn")}
        </Link>
        <h1 className="mt-8 font-display text-3xl font-semibold text-white">{localizedCourseTitle(course, language)}</h1>
        <p className="mt-4 text-sm leading-6 text-parchment-100/70" role="status" aria-live="polite">
          {failed ? t("course.lessonContentLoadFailed") : t("common.loading")}
        </p>
        {failed && (
          <button
            type="button"
            onClick={() => {
              setLoadFailure(null);
              setLoadAttempt((attempt) => attempt + 1);
            }}
            className="mt-5 rounded-lg border border-gold-400/30 bg-gold-400/12 px-4 py-2 text-sm font-medium text-gold-100"
          >
            {t("course.retryLessonContent")}
          </button>
        )}
      </div>
    );
  }

  const selectedCourse = course;
  const currentLesson = lesson;

  const allCourseLessonsAuthored = loadedLesson.complete &&
    currentLesson.stages.every((stage) => stage.contentOrigin === "authored");
  const allQuestions = currentLesson.stages
    .filter((stage) => stage.contentOrigin === "authored")
    .flatMap((stage) => stage.questions);
  const activeStageHasAuthoredContent = currentLesson.stages[activeStage]?.contentOrigin === "authored";
  const activeLessonId = currentLesson.stages[activeStage]?.id ?? `stage-${activeStage + 1}`;
  const isActiveLessonBookmarked = bookmarkedLessonIds.includes(activeLessonId);
  const lessonReferences = selectedCourse.academicReferences.filter((reference) =>
    reference.lessonIds.includes(activeLessonId),
  );
  const correctCount = allQuestions.filter((question) => results[question.id]?.correct).length;
  const score = allQuestions.length > 0 ? Math.round((correctCount / allQuestions.length) * 100) : 0;
  const answeredCount = allQuestions.filter((question) => question.id in answers).length;
  const isComplete = progress.includes(courseId);
  const activeStageQuestions = currentLesson.stages[activeStage]?.questions ?? [];
  const activeStagePages = currentLesson.stages[activeStage]?.pages ?? [];
  const stagePage = currentLesson.stages[activeStage]?.pages?.[activePage];
  const stageCompleted = activeStageHasAuthoredContent && lessonRequirementsMet(
    activeStagePages.map((page) => page.id),
    activeStageQuestions.map((question) => question.id),
    readPages,
    results,
  );
  const canSubmitFinal = allCourseLessonsAuthored &&
    allQuestions.length > 0 &&
    answeredCount === allQuestions.length &&
    score >= currentLesson.passingScore;

  function handleAnswer(question: LessonQuestion, value: string | number | boolean) {
    const nextAnswers = { ...answers, [question.id]: value };
    const nextResults = { ...results };
    delete nextResults[question.id];
    setAnswers(nextAnswers);
    setResults(nextResults);
    saveAssessmentProgress(courseId, nextAnswers, nextResults, undefined, studentId);
  }

  function submitAnswer(question: LessonQuestion) {
    const value = answers[question.id];
    if (value === undefined || value === "") {
      setStatusMessage(t("course.answerBeforeSubmit"));
      return;
    }

    const correct = evaluateLessonAnswer(question, value);
    const result = {
      correct,
      feedback: correct
        ? `${t("course.correct")}. ${question.explanation}`
        : `${t("course.needsReview")}. ${question.explanation}`,
    };
    const nextResults = { ...results, [question.id]: result };
    setResults(nextResults);
    saveAssessmentProgress(courseId, answers, nextResults, undefined, studentId);
    setStatusMessage(result.correct ? t("course.answerRecorded") : result.feedback);
    completeActiveLessonIfReady(readPages, nextResults);
  }

  function completeActiveLessonIfReady(
    completedPageIds: string[],
    completedQuestionResults: Record<string, { correct: boolean; feedback: string }>,
  ) {
    const activeLesson = currentLesson.stages[activeStage];
    if (
      activeLesson?.contentOrigin !== "authored" ||
      !activeLesson.pages?.length ||
      activeLesson.questions.length === 0
    ) return;
    if (!lessonRequirementsMet(
      activeLesson.pages.map((page) => page.id),
      activeLesson.questions.map((question) => question.id),
      completedPageIds,
      completedQuestionResults,
    )) return;

    const lessonId = activeLesson.id;
    const alreadyCompleted = getAcademyState(undefined, studentId).completedLessonIds[selectedCourse.id] ?? [];
    if (alreadyCompleted.includes(lessonId)) return;

    markLessonComplete(selectedCourse.id, lessonId, undefined, studentId);
    setActiveLesson(selectedCourse.id, lessonId, undefined, studentId);
    window.dispatchEvent(new Event("celoht-progress"));
    if (isBackendConfigured() && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(lessonId)) {
      void saveBackendProgress(lessonId, true).catch((error: unknown) => {
        logAcademyBackendFailure("lesson progress sync", error);
        setStatusMessage(t("course.progressSyncUnconfirmed"));
      });
    }
  }

  function openCurriculumLesson(chapterIndex: number, lessonIndex: number) {
    const chapter = selectedCourse.curriculum[chapterIndex];
    const lessonId = chapter?.lessonIds[lessonIndex];
    if (!lessonId) return;
    setActiveLesson(selectedCourse.id, lessonId, undefined, studentId);
    goToStage(chapterIndex * 5 + lessonIndex);
  }

  function goToStage(index: number) {
    const stageItem = currentLesson.stages[index];
    if (!stageItem) return;
    setActiveStage(index);
    setActivePage(0);
    setActiveLesson(selectedCourse.id, stageItem.id, undefined, studentId);
  }

  function markPageRead() {
    if (!stagePage) return;
    const nextReadPages = markLessonPageRead(selectedCourse.id, stagePage.id, undefined, studentId);
    setReadPages(nextReadPages);
    completeActiveLessonIfReady(nextReadPages, results);
  }

  function toggleBookmark(lessonId: string) {
    setBookmarkedLessonIds(toggleLessonBookmark(selectedCourse.id, lessonId, undefined, studentId));
  }

  function saveNote(lessonId: string, note: string) {
    saveLessonNote(selectedCourse.id, lessonId, note, undefined, studentId);
  }

  async function completeLesson() {
    if (!canSubmitFinal) {
      setStatusMessage(t("course.completeRequired"));
      return;
    }

    if (!isBackendConfigured()) {
      setStatusMessage(t("course.progressUnavailable"));
      return;
    }

    try {
      const attempt = await submitBackendAssessment(courseId, allQuestions.map((question) => ({
        questionId: question.id,
        answer: answers[question.id],
      })));
      saveAssessmentProgress(courseId, answers, results, undefined, studentId, attempt);
      if (!attempt.passed) {
        setStatusMessage(t("course.assessmentNotPassed", {
          score: attempt.score,
          passingScore: currentLesson.passingScore,
        }));
        return;
      }
      markCourseComplete(courseId, undefined, address?.toLowerCase() ?? "guest");
      window.dispatchEvent(new Event("celoht-progress"));
      setStatusMessage(t("course.assessmentSubmitted"));
    } catch (error) {
      logAcademyBackendFailure("assessment submission", error);
      setStatusMessage(t("course.assessmentUnconfirmed"));
    }
  }

  const stage = lesson.stages[activeStage];
  const pageStatusMessage = (() => {
    switch (stagePage?.editorialStatus ?? "draft") {
      case "research_completed":
        return t("course.pageStatusResearchCompleted");
      case "academic_review_pending":
        return t("course.pageStatusReviewPending");
      case "academically_reviewed":
        return t("course.pageStatusAcademicallyReviewed");
      case "published":
        return t("course.pageStatusPublished");
      case "draft":
        return t("course.pageStatusDraft");
    }
  })();

  return (
    <div className="app-shell min-h-[calc(100dvh-64px)] px-4 py-8 pb-28 sm:px-6 lg:px-8 lg:py-12">
      <article className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/learn" className="inline-flex min-h-11 items-center gap-2 text-sm text-parchment-100/60 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> {t("common.learn")}
          </Link>
          <AcademyLanguageSelector />
        </div>

        {underReview && (
          <div className="mt-6 rounded-xl border border-amber-300/25 bg-amber-300/[0.06] px-4 py-3 text-sm leading-6 text-amber-100" role="status">
            {t("course.inReviewNotice")}
          </div>
        )}
        {(!course.translations.includes(language) || !course.professionallyReviewedLanguages.includes(language)) && (
          <div className="mt-3 rounded-xl border border-gold-300/20 bg-gold-300/[0.04] px-4 py-3 text-sm leading-6 text-parchment-100/75" role="status">
            {t("course.translationIncompleteNotice")}
          </div>
        )}
        {!loadedLesson.complete && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-parchment-100/75" role="status" aria-live="polite">
            <span>{loadFailure === language ? t("course.lessonContentLoadFailed") : t("common.loading")}</span>
            {loadFailure === language && (
              <button
                type="button"
                onClick={() => {
                  setLoadFailure(null);
                  setLoadAttempt((attempt) => attempt + 1);
                }}
                className="rounded-lg border border-gold-400/30 bg-gold-400/12 px-3 py-1 text-sm font-medium text-gold-100"
              >
                {t("course.retryLessonContent")}
              </button>
            )}
          </div>
        )}

        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{t("course.lesson")}</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">{lesson.title}</h1>
        <p className="mt-4 text-base leading-7 text-parchment-100/65">{lesson.summary}</p>
        {activeStageHasAuthoredContent && (
          <div className="course-reading-progress mt-5">
            <div
              className="course-reading-progress-track"
              role="progressbar"
              aria-valuenow={readingProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${t("course.readingProgress")}: ${readingProgress}%`}
            >
              <span style={{ width: `${readingProgress}%` }} />
            </div>
            <span>{t("course.readingProgress")} · {readingProgress}%</span>
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {selectedCourse.academicLevels.map((level) => (
            <span
              key={level}
              className={`rounded-full border px-3 py-1 text-xs ${
                level === selectedCourse.level
                  ? "border-gold-400/50 bg-gold-400/12 text-gold-100"
                  : "border-white/10 bg-white/[0.03] text-parchment-100/55"
              }`}
            >
              {level === "Beginner" ? t("learn.beginner") : level === "Intermediate" ? t("learn.intermediate") : level === "Advanced" ? t("learn.advanced") : t("learn.professional")}
            </span>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold text-white">{t("course.lessonPath")}</h2>
            <span className="font-mono text-xs text-gold-300">
              {Math.min(activeStage + 1, lesson.stages.length)} / {lesson.stages.length}
            </span>
          </div>

          <ol className="mt-5 space-y-3">
            {lesson.stages
              .slice(Math.floor(activeStage / 5) * 5, Math.floor(activeStage / 5) * 5 + 5)
              .map((item, offset) => {
                const index = Math.floor(activeStage / 5) * 5 + offset;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goToStage(index)}
                      aria-current={index === activeStage ? "step" : undefined}
                      className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm ${
                        index === activeStage ? "border-gold-500/40 text-white" : "border-white/10 text-parchment-100/55"
                      }`}
                    >
                      <span className="font-mono text-xs text-gold-300">{index + 1}</span>
                      {item.title}
                      {index < activeStage && <CheckCircle2 size={16} className="ml-auto text-emerald-300" aria-label={t("course.stepComplete")} />}
                    </button>
                  </li>
                );
              })}
          </ol>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="font-display text-lg font-semibold text-white">{t("course.textbookChapters")}</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {selectedCourse.curriculum.map((chapter, chapterIndex) => (
              <button
                key={chapter.number}
                type="button"
                onClick={() => openCurriculumLesson(chapterIndex, 0)}
                aria-pressed={chapterIndex === Math.floor(activeStage / 5)}
                className={`rounded-lg border px-3 py-3 text-left text-sm ${
                  chapterIndex === Math.floor(activeStage / 5)
                    ? "border-gold-400/50 bg-gold-400/10 text-white"
                    : "border-white/10 bg-black/10 text-parchment-100/65"
                }`}
              >
                <span className="font-mono text-[11px] text-gold-300">{chapter.number.toString().padStart(2, "0")}</span>
                <span className="mt-1 block">{localizedChapterTitle(chapter.title, language)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-navy-950/60 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="section-kicker">{t("course.stage")} {activeStage + 1}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">{stage.title}</h2>
            </div>
            {allCourseLessonsAuthored && (
              <div className="rounded-full border border-gold-400/30 bg-gold-400/8 px-3 py-1 text-xs font-medium text-gold-100">
                {score}/100 {t("course.assessmentScore")}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-5 text-parchment-100/80">
            {stage.contentOrigin === "generated" && (
              <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.04] px-4 py-4 text-sm leading-6 text-amber-100/85" role="status">
                {t("course.lessonContentPending")}
              </div>
            )}
            {stage.pages ? (
              <section className="lesson-reading-card" aria-labelledby="lesson-page-heading">
                <div className="flex items-center justify-between gap-3">
                  <p className="section-kicker">{t("course.page")} {activePage + 1} {t("learn.of")} {stage.pages.length}</p>
                  <span className="font-mono text-xs text-gold-300">{readPages.filter((id) => stage.pages?.some((page) => page.id === id)).length}/{stage.pages.length}</span>
                </div>
                <div className="lesson-page-progress mt-4" aria-hidden="true">
                  <span style={{
                    width: `${(readPages.filter((id) => stage.pages?.some((page) => page.id === id)).length / stage.pages.length) * 100}%`,
                  }} />
                </div>
                <nav className="lesson-page-navigation mt-5" aria-label={t("course.pageNavigation")}>
                  {stage.pages.map((page, pageIndex) => (
                    <button
                      key={page.id}
                      type="button"
                      onClick={() => setActivePage(pageIndex)}
                      aria-current={pageIndex === activePage ? "step" : undefined}
                      aria-label={`${t("course.page")} ${pageIndex + 1}: ${page.title}`}
                      className={`lesson-page-step ${pageIndex === activePage ? "is-active" : ""} ${readPages.includes(page.id) ? "is-read" : ""}`}
                    >
                      <span>{String(pageIndex + 1).padStart(2, "0")}</span>
                      <i aria-hidden="true" />
                    </button>
                  ))}
                </nav>
                <h3 id="lesson-page-heading" className="lesson-page-title mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {stage.pages[activePage]?.title}
                </h3>
                <p className="lesson-draft-notice mt-4" role="status">{pageStatusMessage}</p>
                {stage.pages[activePage]?.learningObjectives && stage.pages[activePage].learningObjectives!.length > 0 && (
                  <section className="lesson-objectives mt-6" aria-labelledby="lesson-objectives-heading">
                    <h4 id="lesson-objectives-heading" className="lesson-block-label">{t("course.learningObjectives")}</h4>
                    <ul className="mt-3 space-y-2">
                      {stage.pages[activePage].learningObjectives!.map((objective, objectiveIndex) => (
                        <li key={`${stagePage?.id}-objective-${objectiveIndex}`} className="flex gap-3 text-sm leading-6 text-parchment-100/80">
                          <CheckCircle2 size={16} className="mt-1 shrink-0 text-emerald-300" aria-hidden="true" />
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                <div className="lesson-prose mt-5">
                  {stage.pages[activePage]?.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={`${stagePage?.id}-paragraph-${paragraphIndex}`}>{paragraph}</p>
                  ))}
                </div>
                {stage.pages[activePage]?.definitions?.map((definition, definitionIndex) => (
                  <dl key={`${stagePage?.id}-definition-${definitionIndex}`} className="lesson-definition mt-5">
                    <dt>{definition.term}</dt>
                    <dd>{definition.explanation}</dd>
                  </dl>
                ))}
                {stage.pages[activePage]?.formulas?.map((formula, formulaIndex) => (
                  <section key={`${stagePage?.id}-formula-${formulaIndex}`} className="lesson-formula mt-5" aria-label={t("course.formula")}>
                    <p className="lesson-block-label">{t("course.formula")}</p>
                    <code>{formula.expression}</code>
                    <p className="mt-3 text-sm leading-6 text-parchment-100/75">{formula.explanation}</p>
                    {formula.variables && formula.variables.length > 0 && (
                      <dl className="lesson-variable-list mt-3">
                        {formula.variables.map((variable) => (
                          <div key={`${formula.expression}-${variable.symbol}`}>
                            <dt>{variable.symbol}</dt>
                            <dd>{variable.meaning}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {formula.workedCalculation && <p className="mt-3 text-sm leading-6 text-white">{formula.workedCalculation}</p>}
                  </section>
                ))}
                {stage.pages[activePage]?.examples?.map((example, exampleIndex) => (
                  <section key={`${stagePage?.id}-example-${exampleIndex}`} className="lesson-worked-example mt-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-white">{example.title}</h4>
                      {example.illustrative && <span className="lesson-example-badge">{t("course.illustrativeExample")}</span>}
                    </div>
                    <ol className="mt-3 space-y-2">
                      {example.steps.map((step, stepIndex) => (
                        <li key={`${stagePage?.id}-example-${exampleIndex}-step-${stepIndex}`} className="flex gap-3 text-sm leading-6 text-parchment-100/75">
                          <span className="font-mono text-xs text-gold-300">{String(stepIndex + 1).padStart(2, "0")}</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    {example.conclusion && <p className="mt-4 border-t border-white/10 pt-3 text-sm leading-6 text-white">{example.conclusion}</p>}
                  </section>
                ))}
                {stage.pages[activePage]?.tables?.map((table, tableIndex) => (
                  <div key={`${stagePage?.id}-table-${tableIndex}`} className="lesson-table mt-5">
                    {table.title && <p className="lesson-block-label mb-2">{table.title}</p>}
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-left text-sm">
                        <thead>
                          <tr>{table.headers.map((header) => <th key={header}>{header}</th>)}</tr>
                        </thead>
                        <tbody>
                          {table.rows.map((row, rowIndex) => (
                            <tr key={`${stagePage?.id}-table-${tableIndex}-row-${rowIndex}`}>
                              {row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
                {stage.pages[activePage]?.supplementary?.map((section, sectionIndex) => (
                  <details key={`${stagePage?.id}-supplementary-${sectionIndex}`} className="lesson-supplementary mt-5">
                    <summary>{section.summary}</summary>
                    <div className="lesson-prose">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p key={`${stagePage?.id}-supplementary-${sectionIndex}-${paragraphIndex}`}>{paragraph}</p>
                      ))}
                    </div>
                  </details>
                ))}
                {stage.pages[activePage]?.exercise && (
                  <div className="lesson-exercise mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">{t("course.exercise")}</p>
                    <p className="mt-2 text-sm leading-6">{stage.pages[activePage]?.exercise}</p>
                  </div>
                )}
                <div className="mt-5 flex flex-wrap gap-3">
                  {activePage > 0 && (
                    <button type="button" onClick={() => setActivePage((value) => value - 1)} className="lesson-secondary-action">
                      <ChevronLeft size={16} aria-hidden="true" />
                      {t("course.previous")}
                    </button>
                  )}
                  {activePage < stage.pages.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        markPageRead();
                        setActivePage((value) => value + 1);
                      }}
                      className="lesson-primary-action"
                    >
                      {t("course.markReadAndContinue")}
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={markPageRead}
                      disabled={!!stagePage && readPages.includes(stagePage.id)}
                      className="lesson-primary-action"
                    >
                      {t("course.markPageRead")}
                    </button>
                  )}
                </div>
                {stage.pages[activePage]?.references && stage.pages[activePage].references!.length > 0 && (
                  <div className="lesson-inline-references mt-6">
                    <h4 className="lesson-block-label">{t("course.references")}</h4>
                    <ul className="mt-3 space-y-3">
                      {stage.pages[activePage].references!.map((reference) => {
                        const href = getSafeHttpsHref(reference.url);
                        return (
                          <li key={reference.id} className="text-sm leading-6 text-parchment-100/75">
                            <span className="font-medium text-white">{reference.title}</span>
                            <span> · {reference.publisher}</span>
                            {href && <a className="ml-2 text-gold-200 underline underline-offset-2" href={href} target="_blank" rel="noreferrer">{t("course.officialSource")}</a>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </section>
            ) : stage.contentOrigin === "authored" ? (
              stage.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7">{paragraph}</p>
              ))
            ) : null}

            {stage.contentOrigin === "authored" && stage.bullets && (
              <ul className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-parchment-100/75">
                {stage.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-gold-300" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {stage.contentOrigin === "authored" && stage.table && (
              <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.02]">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-white/[0.04] text-gold-200">
                    <tr>
                      {stage.table.headers.map((header) => (
                        <th key={header} className="px-4 py-3 font-medium">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {stage.table.rows.map((row, rowIndex) => (
                      <tr key={`${stage.id}-row-${rowIndex}`} className="border-t border-white/10">
                        {row.map((cell, cellIndex) => (
                          <td key={`${stage.id}-cell-${cellIndex}`} className="px-4 py-3 text-parchment-100/75">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {stage.contentOrigin === "authored" && stage.example && (
              <div className="rounded-xl border border-gold-400/20 bg-gold-400/6 p-4">
                <p className="font-display text-lg font-semibold text-white">{stage.example.title}</p>
                {stage.example.content.map((item) => (
                  <p key={item} className="mt-3 text-sm leading-6 text-parchment-100/75">
                    {item}
                  </p>
                ))}
              </div>
            )}
          </div>

          {activeStageQuestions.length > 0 && (
            <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
              {activeStageQuestions.map((question) => {
                const selectedValue = answers[question.id];
                const result = results[question.id];

                return (
                  <div key={question.id} className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-base font-medium text-white">{question.prompt}</p>
                      {result && (
                        <span className={`inline-flex items-center rounded-full px-2 py-1 text-[11px] font-semibold ${result.correct ? "bg-emerald-500/15 text-emerald-200" : "bg-red-500/15 text-red-200"}`}>
                          {result.correct ? t("course.correct") : t("course.needsReview")}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-3">
                      {question.type === "multiple-choice" && question.options?.map((option, optionIndex) => {
                        const optionId = `${question.id}-${optionIndex}`;
                        return (
                          <label key={optionId} className="flex min-w-0 cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-black/10 px-3 py-2 text-sm text-parchment-100/70">
                            <input
                              type="radio"
                              name={question.id}
                              checked={selectedValue === option}
                              onChange={() => handleAnswer(question, option)}
                              className="mt-0.5 h-4 w-4 shrink-0 accent-gold-300"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}

                      {question.type === "true-false" && (
                        <div className="flex flex-wrap gap-3">
                          {[true, false].map((option) => (
                            <label key={String(option)} className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-black/10 px-3 py-2 text-sm text-parchment-100/70">
                              <input
                                type="radio"
                                name={question.id}
                                checked={selectedValue === option}
                                onChange={() => handleAnswer(question, option)}
                                className="h-4 w-4 accent-gold-300"
                              />
                              <span>{option ? t("course.true") : t("course.false")}</span>
                            </label>
                          ))}
                        </div>
                      )}

                      {(question.type === "number" || question.type === "short-answer") && (
                        <input
                          type={question.type === "number" ? "number" : "text"}
                          value={typeof selectedValue === "number" || typeof selectedValue === "string" ? selectedValue : ""}
                          onChange={(event) => handleAnswer(question, question.type === "number"
                            ? event.target.value === "" ? "" : Number(event.target.value)
                            : event.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-parchment-100/35 focus:border-gold-400/70 focus:outline-none"
                          placeholder={question.type === "number" ? t("course.enterNumber") : t("course.typeAnswer")}
                        />
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => submitAnswer(question)}
                        className="inline-flex items-center gap-2 rounded-lg border border-gold-400/30 bg-gold-400/12 px-3 py-2 text-sm font-medium text-gold-100 hover:bg-gold-400/20"
                      >
                        <CircleHelp size={16} aria-hidden="true" /> {t("course.checkAnswer")}
                      </button>

                      {result && <p className="text-sm text-parchment-100/75">{result.feedback}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-parchment-100/60" role="status" aria-live="polite">
              {statusMessage || (activeStageHasAuthoredContent ? t("course.answerStageRequired") : "")}
            </div>

            <div className="flex gap-3">
              {activeStage > 0 && (
                <button type="button" onClick={() => goToStage(activeStage - 1)} className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white">
                  {t("course.previous")}
                </button>
              )}

              {activeStage < lesson.stages.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (activeStageHasAuthoredContent && !stageCompleted) {
                      setStatusMessage(t("course.answerStageRequired"));
                      return;
                    }
                    goToStage(activeStage + 1);
                  }}
                  disabled={activeStageHasAuthoredContent && !stageCompleted}
                  className="rounded-lg border border-gold-400/30 bg-gold-400/12 px-4 py-2 text-sm font-medium text-gold-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {t("learn.continue")}
                </button>
              ) : allCourseLessonsAuthored ? (
                <button
                  type="button"
                  onClick={completeLesson}
                  disabled={!canSubmitFinal}
                  className="rounded-lg border border-emerald-400/30 bg-emerald-500/12 px-4 py-2 text-sm font-medium text-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isComplete ? t("learn.completed") : t("course.submitAssessment")}
                </button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-gold-400/20 bg-gold-400/5 p-5">
          <p className="section-kicker">{t("course.references")}</p>
          {lessonReferences.length > 0 ? (
            <ul className="mt-3 space-y-3 text-sm leading-6 text-parchment-100/70">
              {lessonReferences.map((reference) => {
                const href = getSafeHttpsHref(reference.url);
                return (
                  <li key={reference.id} className="rounded-lg border border-white/10 bg-black/10 p-3">
                    <p className="font-medium text-white">{reference.title}</p>
                    <p className="mt-1">{reference.publisher}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                      {href && <a className="text-gold-200 underline underline-offset-2" href={href} target="_blank" rel="noreferrer">{t("course.officialSource")}</a>}
                      <span>{t("course.accessedAt")}: <time dateTime={reference.accessedAt}>{reference.accessedAt}</time></span>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <>
              <p className="mt-3 text-sm leading-6 text-amber-100/80">{t("course.generalReferencesNotice")}</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-parchment-100/70">
                {selectedCourse.references.map((reference) => (
                  <li key={reference} className="flex gap-2">
                    <span className="text-gold-300" aria-hidden="true">•</span>
                    <span>{reference}</span>
                  </li>
                ))}
              </ul>
              {selectedCourse.sourceLinks.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedCourse.sourceLinks.map((link) => {
                    const href = getSafeHttpsHref(link);
                    return href ? (
                      <a
                        key={link}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-gold-400/25 px-3 py-1.5 text-xs text-gold-200 hover:border-gold-300"
                      >
                        {t("course.officialSource")}
                      </a>
                    ) : null;
                  })}
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleBookmark(activeLessonId)}
              aria-pressed={isActiveLessonBookmarked}
              className="rounded-lg border border-gold-400/30 bg-gold-400/12 px-3 py-2 text-sm text-gold-100"
            >
              {isActiveLessonBookmarked
                ? <BookmarkCheck size={16} aria-hidden="true" />
                : <Bookmark size={16} aria-hidden="true" />}
              {isActiveLessonBookmarked ? t("course.removeBookmark") : t("course.bookmark")}
            </button>
          </div>
          <label className="mt-4 block text-sm text-parchment-100/70" htmlFor="lesson-note">{t("course.personalNote")}</label>
          <textarea
            key={lesson.stages[activeStage]?.id ?? `stage-${activeStage + 1}`}
            id="lesson-note"
            defaultValue={getAcademyState(undefined, studentId).lessonNotes[courseId]?.[lesson.stages[activeStage]?.id ?? `stage-${activeStage + 1}`] ?? ""}
            onBlur={(event) => saveNote(lesson.stages[activeStage]?.id ?? `stage-${activeStage + 1}`, event.target.value)}
            className="mt-2 min-h-24 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-3 text-sm text-white"
            placeholder={t("course.notePlaceholder")}
          />
        </div>

        <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-parchment-100/65">
          <div className="flex items-start gap-3">
            <Lightbulb size={17} className="mt-0.5 text-gold-300" aria-hidden="true" />
            <div>
              <p className="font-medium text-white">{t("course.progressPersistence")}</p>
              <p className="mt-1">
                {t("course.persistenceNote")}
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

function getSafeHttpsHref(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname && !url.username && !url.password
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

function readProgress(address?: string): string[] {
  const studentId = address?.toLowerCase() ?? "guest";
  return getAcademyState(undefined, studentId).completedCourseIds;
}

function subscribeProgress(onChange: () => void) {
  const notify = () => {
    progressCache.clear();
    onChange();
  };

  window.addEventListener("storage", notify);
  window.addEventListener("celoht-progress", notify);

  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("celoht-progress", notify);
  };
}
