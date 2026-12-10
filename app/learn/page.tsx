"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Award,
  Bitcoin,
  BookOpenCheck,
  Briefcase,
  ChartCandlestick,
  ChartPie,
  CheckCircle2,
  Clock3,
  CreditCard,
  Landmark,
  Leaf,
  LockKeyhole,
  Network,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { useAccount } from "wagmi";
import { academySchools, courses } from "@/lib/data/courses";
import { getAcademyState } from "@/lib/academy/state";
import {
  localizedCategoryTitle,
  localizedCourseSummary,
  localizedCourseTitle,
  localizedLevel,
} from "@/lib/academy/catalog-i18n";
import { useI18n } from "@/lib/i18n/context";
import AcademyLanguageSelector from "@/components/AcademyLanguageSelector";

const levels = ["Beginner", "Intermediate", "Advanced", "Professional"] as const;
const categoryIcons: Record<string, LucideIcon> = {
  trading: ChartCandlestick,
  cryptocurrency: Bitcoin,
  fintech: Landmark,
  payments: CreditCard,
  fraud: ShieldAlert,
  income: Briefcase,
  investment: ChartPie,
  security: ShieldCheck,
  "financial-literacy": WalletCards,
  defi: Network,
  compliance: LockKeyhole,
  analysis: ChartCandlestick,
};

type LearnProgress = {
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  activeLessonIds: Record<string, string>;
  completedLessonIds: Record<string, string[]>;
};

const emptyProgress: LearnProgress = {
  enrolledCourseIds: [],
  completedCourseIds: [],
  activeLessonIds: {},
  completedLessonIds: {},
};
const progressCache = new Map<string, { raw: string; value: LearnProgress }>();

export default function LearnPage() {
  const { address } = useAccount();
  const studentId = address?.toLowerCase() ?? "guest";
  const { language, t } = useI18n();
  const progress = useSyncExternalStore(
    subscribeProgress,
    () => readProgress(studentId),
    () => emptyProgress,
  );
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [level, setLevel] = useState("all");

  const catalogCourses = courses.filter((course) => course.publicationStatus !== "archived");
  const completedCourses = catalogCourses.filter((course) => progress.completedCourseIds.includes(course.id));
  const totalLessons = catalogCourses.reduce((sum, course) => sum + course.lessonOutlines.length, 0);
  const completedLessons = catalogCourses.reduce((sum, course) => {
    if (progress.completedCourseIds.includes(course.id)) return sum + course.lessonOutlines.length;
    const completedIds = new Set(progress.completedLessonIds[course.id] ?? []);
    return sum + course.lessonOutlines.filter((lesson) => completedIds.has(lesson.id)).length;
  }, 0);
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const localizedCourses = catalogCourses.map((course) => ({
    course,
    title: localizedCourseTitle(course, language),
    summary: localizedCourseSummary(course, language),
    categoryTitle: localizedCategoryTitle(course.schoolId, language),
  }));
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filteredCourses = localizedCourses.filter(({ course, title, categoryTitle }) => {
    const searchText = [
      title,
      course.title,
      course.summary,
      categoryTitle,
      ...course.tags,
    ].join(" ").toLocaleLowerCase();
    const matchesSearch = !normalizedSearch || searchText.includes(normalizedSearch);
    const matchesCategory = selectedCategory === "all" || course.schoolId === selectedCategory;
    const matchesLevel = level === "all" || course.level.toLowerCase() === level;
    return matchesSearch && matchesCategory && matchesLevel;
  });
  const continueCourse = [...catalogCourses].reverse().find((course) =>
    !progress.completedCourseIds.includes(course.id) &&
    (progress.activeLessonIds[course.id] ||
      progress.completedLessonIds[course.id]?.length ||
      progress.enrolledCourseIds.includes(course.id)),
  );
  const continueCourseProgress = continueCourse
    ? getCourseProgress(continueCourse, progress)
    : 0;
  const categories = [
    { id: "all", title: t("learn.allCategories"), count: catalogCourses.length },
    ...academySchools.map((school) => ({
      id: school.id,
      title: localizedCategoryTitle(school.id, language),
      count: catalogCourses.filter((course) => course.schoolId === school.id).length,
    })),
  ];

  return (
    <div className="learn-shell min-h-[calc(100dvh-64px)] px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="academy-hero">
          <div className="academy-hero-copy">
            <p className="section-kicker">{t("learn.academyName")}</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t("learn.title")}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-parchment-100/70 sm:text-lg">
              {t("learn.description")}
            </p>
          </div>
          <div className="academy-hero-actions">
            <AcademyLanguageSelector />
            <Link href="/certificates" className="learn-header-link">
              <Award size={16} aria-hidden="true" /> {t("learn.certificates")}
            </Link>
          </div>
        </header>

        <section className="learning-progress mt-6" aria-labelledby="progress-heading">
          <div className="progress-orbit"><BookOpenCheck size={23} aria-hidden="true" /></div>
          <div className="min-w-0 flex-1">
            <p className="section-kicker">{t("learn.progress")}</p>
            <h2 id="progress-heading" className="mt-1 font-display text-xl font-semibold text-white">
              {percent}% {t("learn.complete")}
            </h2>
            <p className="mt-1 text-sm text-parchment-100/60">
              {completedLessons} {t("learn.of")} {totalLessons} {t("learn.lessons")} {t("learn.completed").toLowerCase()}
            </p>
            <div
              className="learning-progress-track"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${t("learn.progress")}: ${percent}%`}
            >
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
          <span className="academy-course-total">
            {catalogCourses.length} {t("learn.courses")}
          </span>
        </section>

        <section className="academy-continue mt-5" aria-labelledby="continue-heading">
          <div className="academy-continue-heading">
            <p className="section-kicker">{t("learn.continue")}</p>
            <h2 id="continue-heading" className="mt-1 font-display text-xl font-semibold text-white">
              {continueCourse ? localizedCourseTitle(continueCourse, language) : t("learn.chooseYourNextLesson")}
            </h2>
            {continueCourse ? (
              <p className="mt-2 text-sm text-parchment-100/58">
                {getCourseLessonCount(continueCourse, progress)} {t("learn.of")} {continueCourse.lessonOutlines.length} {t("learn.lessons")}
              </p>
            ) : (
              <p className="mt-2 text-sm text-parchment-100/58">{t("learn.nothingToContinue")}</p>
            )}
          </div>
          {continueCourse ? (
            <div className="academy-continue-action">
              <div
                className="academy-continue-progress"
                role="progressbar"
                aria-valuenow={continueCourseProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${localizedCourseTitle(continueCourse, language)}: ${continueCourseProgress}%`}
              >
                <span style={{ width: `${continueCourseProgress}%` }} />
              </div>
              <Link href={`/learn/${continueCourse.id}`} className="learn-primary-action">
                {t("learn.continue")} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <BookOpenCheck className="academy-continue-icon" size={30} aria-hidden="true" />
          )}
        </section>

        <main className="mt-10" id="course-catalog">
          <div className="academy-catalog-heading">
            <div>
              <p className="section-kicker">{t("learn.courseCatalog")}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {t("learn.chooseYourNextLesson")}
              </h2>
            </div>
            <span className="academy-result-count">
              {filteredCourses.length} {t("learn.courses")}
            </span>
          </div>

          <div className="academy-discovery mt-5">
            <label className="academy-search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">{t("learn.searchPlaceholder")}</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t("learn.searchPlaceholder")}
                type="search"
              />
            </label>
            <label className="academy-level-filter">
              <span>{t("learn.filterLevel")}</span>
              <select value={level} onChange={(event) => setLevel(event.target.value)}>
                <option value="all">{t("learn.allLevels")}</option>
                {levels.map((levelOption) => (
                  <option key={levelOption} value={levelOption.toLowerCase()}>
                    {localizedLevel(levelOption, language)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="academy-category-section mt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-parchment-100/55">
              {t("learn.filterCategory")}
            </p>
            <div className="academy-category-list" role="group" aria-label={t("learn.filterCategory")}>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  aria-pressed={selectedCategory === category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`academy-category-chip ${selectedCategory === category.id ? "is-active" : ""}`}
                >
                  {category.title}
                  <span>{category.count}</span>
                </button>
              ))}
            </div>
          </div>

          {filteredCourses.length ? (
            <div className="academy-course-grid mt-6">
              {filteredCourses.map(({ course, title, summary, categoryTitle }) => {
                const courseComplete = progress.completedCourseIds.includes(course.id);
                const courseProgress = getCourseProgress(course, progress);
                const languageEditionComplete =
                  course.translations.includes(language) &&
                  course.professionallyReviewedLanguages.includes(language);
                const isReviewed =
                  course.publicationStatus === "published" &&
                  course.reviewStatus === "approved" &&
                  languageEditionComplete;
                const localizedDescription = languageEditionComplete
                  ? summary
                  : language === "en"
                    ? course.summary
                    : t("learn.translationIncomplete");

                return (
                  <CourseCard
                    key={course.id}
                    course={course}
                    title={title}
                    summary={localizedDescription}
                    categoryTitle={categoryTitle}
                    complete={courseComplete}
                    progress={courseProgress}
                    levelLabel={localizedLevel(course.level, language)}
                    lessonsLabel={t("learn.lessons")}
                    minutesLabel={t("learn.minutes")}
                    actionLabel={courseComplete ? t("learn.reviewCourse") : t("learn.openCourse")}
                    completedLabel={t("learn.completed")}
                    progressLabel={t("learn.progress")}
                    reviewStatusLabel={isReviewed ? t("learn.reviewedEdition") : t("learn.reviewPending")}
                  />
                );
              })}
            </div>
          ) : (
            <p className="academy-empty-state mt-6" role="status">{t("learn.noCourses")}</p>
          )}
        </main>

        <footer className="learn-aside academy-footer mt-10">
          <div>
            <p className="section-kicker">{t("learn.ecosystemPath")}</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">{t("learn.learnAndAct")}</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-parchment-100/58">{t("learn.ecosystemPathDescription")}</p>
          </div>
          <div className="academy-footer-links">
            <PathLink href="/wallet" icon={<WalletCards size={17} />} label={t("common.finance")} detail={t("learn.financeDetail")} />
            <PathLink href="/agents" icon={<Users size={17} />} label={t("common.agents")} detail={t("learn.agentsDetail")} />
            <PathLink href="/reforestation" icon={<Leaf size={17} />} label={t("common.reforest")} detail={t("learn.reforestDetail")} />
          </div>
          {completedCourses.length > 0 && (
            <section className="completed-strip academy-completed-strip" aria-labelledby="completed-heading">
              <div>
                <p className="section-kicker">{t("learn.milestones")}</p>
                <h2 id="completed-heading" className="mt-1 font-display text-lg font-semibold text-white">{t("learn.completedCourses")}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {completedCourses.map((course) => (
                  <Link key={course.id} href={`/learn/${course.id}`} className="completed-course">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    {localizedCourseTitle(course, language)}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </footer>
      </div>
    </div>
  );
}

function CourseCard({
  course,
  title,
  summary,
  categoryTitle,
  complete,
  progress,
  levelLabel,
  lessonsLabel,
  minutesLabel,
  actionLabel,
  completedLabel,
  progressLabel,
  reviewStatusLabel,
}: {
  course: (typeof courses)[number];
  title: string;
  summary: string;
  categoryTitle: string;
  complete: boolean;
  progress: number;
  levelLabel: string;
  lessonsLabel: string;
  minutesLabel: string;
  actionLabel: string;
  completedLabel: string;
  progressLabel: string;
  reviewStatusLabel: string;
}) {
  const CategoryIcon = categoryIcons[course.schoolId] ?? BookOpenCheck;

  return (
    <Link href={`/learn/${course.id}`} className={`course-card academy-course-card ${complete ? "course-card-complete" : ""}`}>
      <div className="academy-course-art" aria-hidden="true">
        <CategoryIcon size={28} strokeWidth={1.5} />
        <span>{categoryTitle}</span>
      </div>
      <div className="academy-course-meta">
        <span className="course-level">{levelLabel}</span>
        {complete && <CheckCircle2 size={17} className="text-emerald-300" role="img" aria-label={completedLabel} />}
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-white">{title}</h3>
      <p className="academy-course-summary mt-2 text-sm leading-6 text-parchment-100/62">{summary}</p>
      <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-gold-200/75">{reviewStatusLabel}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-parchment-100/55">
        <span className="inline-flex items-center gap-1"><BookOpenCheck size={14} aria-hidden="true" />{course.lessonOutlines.length} {lessonsLabel}</span>
        <span className="inline-flex items-center gap-1"><Clock3 size={14} aria-hidden="true" />{course.durationMinutes} {minutesLabel}</span>
      </div>
      {progress > 0 && (
        <div
          className="academy-card-progress"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${progressLabel}: ${progress}%`}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      )}
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
        {actionLabel} <ArrowRight size={15} aria-hidden="true" />
      </span>
    </Link>
  );
}

function PathLink({ href, icon, label, detail }: { href: string; icon: React.ReactNode; label: string; detail: string }) {
  return (
    <Link href={href} className="path-link">
      <span>{icon}</span>
      <span><strong>{label}</strong><small>{detail}</small></span>
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

function getCourseLessonCount(course: (typeof courses)[number], progress: LearnProgress) {
  if (progress.completedCourseIds.includes(course.id)) return course.lessonOutlines.length;
  const completedIds = new Set(progress.completedLessonIds[course.id] ?? []);
  return course.lessonOutlines.filter((lesson) => completedIds.has(lesson.id)).length;
}

function getCourseProgress(course: (typeof courses)[number], progress: LearnProgress) {
  if (progress.completedCourseIds.includes(course.id)) return 100;
  const total = course.lessonOutlines.length;
  return total ? Math.round((getCourseLessonCount(course, progress) / total) * 100) : 0;
}

function readProgress(studentId: string): LearnProgress {
  const state = getAcademyState(undefined, studentId);
  const value = {
    enrolledCourseIds: state.enrolledCourseIds,
    completedCourseIds: state.completedCourseIds,
    activeLessonIds: state.activeLessonIds,
    completedLessonIds: state.completedLessonIds,
  };
  const raw = JSON.stringify(value);
  const cached = progressCache.get(studentId);
  if (cached?.raw === raw) return cached.value;
  progressCache.set(studentId, { raw, value });
  return value;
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
