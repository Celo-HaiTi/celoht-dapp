"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, Award, BookOpenCheck, CheckCircle2, Clock3, Leaf, LockKeyhole, Users, WalletCards } from "lucide-react";
import { academySchools, courses } from "@/lib/data/courses";
import { getAcademyState } from "@/lib/academy/state";
import { localizedCourseSummary, localizedCourseTitle, localizedLevel } from "@/lib/academy/catalog-i18n";
import { useI18n } from "@/lib/i18n/context";

const levels = ["Beginner", "Intermediate", "Advanced", "Professional"] as const;
type LearnProgress = {
  completedCourseIds: string[];
  completedLessonIds: Record<string, string[]>;
};
const emptyProgress: LearnProgress = { completedCourseIds: [], completedLessonIds: {} };
const progressCache = new Map<string, { raw: string; value: LearnProgress }>();

export default function LearnPage() {
  const { language, t } = useI18n();
  const progress = useSyncExternalStore(subscribeProgress, readProgress, () => emptyProgress);
  const catalogCourses = courses.filter((course) => course.publicationStatus !== "archived");
  const completedCourses = catalogCourses.filter((course) => progress.completedCourseIds.includes(course.id));
  const currentCourse = catalogCourses.find((course) => !progress.completedCourseIds.includes(course.id));
  const totalLessons = catalogCourses.reduce((sum, course) => sum + course.lessonOutlines.length, 0);
  const completedLessons = catalogCourses.reduce((sum, course) => {
    if (progress.completedCourseIds.includes(course.id)) return sum + course.lessonOutlines.length;
    const completedIds = new Set(progress.completedLessonIds[course.id] ?? []);
    return sum + course.lessonOutlines.filter((lesson) => completedIds.has(lesson.id)).length;
  }, 0);
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("all");

  const localizedCourses = catalogCourses.map((course) => {
    return {
      course,
      title: localizedCourseTitle(course, language),
      summary: localizedCourseSummary(course, language),
    };
  });

  const filteredCourses = localizedCourses.filter(({ course, title, summary }) => {
    const matchesSearch = `${title} ${summary}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (level === "all" || course.level.toLowerCase() === level);
  });

  return (
    <div className="learn-shell min-h-[calc(100dvh-64px)] px-4 py-6 pb-28 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-7xl">
        <header className="learn-header">
          <div>
            <p className="section-kicker">CeloHT Academy · {t("common.learn")}</p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{t("learn.title")}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-parchment-100/62">{t("learn.description")}</p>
          </div>
          <Link href="/certificates" className="learn-header-link">
            <Award size={16} aria-hidden="true" /> {t("learn.certificates")}
          </Link>
        </header>

        <section className="mt-5 grid gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:grid-cols-[1fr_auto]" aria-label={t("learn.searchPlaceholder")}>
          <label className="sr-only" htmlFor="course-search">{t("learn.searchPlaceholder")}</label>
          <input id="course-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("learn.searchPlaceholder")} className="min-h-11 w-full rounded-lg border border-white/10 bg-navy-950 px-4 text-sm text-white placeholder:text-parchment-100/35" />
          <label className="sr-only" htmlFor="course-level">{t("learn.allLevels")}</label>
          <select id="course-level" value={level} onChange={(event) => setLevel(event.target.value)} className="min-h-11 rounded-lg border border-white/10 bg-navy-950 px-4 text-sm text-white">
            <option value="all">{t("learn.allLevels")}</option>
            {levels.map((levelOption) => (
              <option key={levelOption} value={levelOption.toLowerCase()}>
                {localizedLevel(levelOption, language)}
              </option>
            ))}
          </select>
        </section>

        <section className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3" aria-label={t("learn.academicSchools")}>
          {academySchools.map((school) => (
            <div key={school.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="section-kicker">{t("learn.school")}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-white">{localizedSchoolTitle(school.id, language)}</h2>
              <p className="mt-2 text-sm leading-6 text-parchment-100/60">{localizedSchoolDescription(school.id, language)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {school.focus.map((focus) => (
                  <span key={`${school.id}-${focus}`} className="rounded-full border border-gold-400/30 bg-gold-400/8 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-gold-200">
                    {focus}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-parchment-100/55">
                <span>{school.courses.length} {school.courses.length === 1 ? t("learn.course") : t("learn.courses")}</span>
                <span>{school.focus[0]}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="learning-progress mt-7" aria-labelledby="progress-heading">
          <div className="progress-orbit"><BookOpenCheck size={23} aria-hidden="true" /></div>
          <div className="min-w-0 flex-1">
            <p className="section-kicker">{t("learn.progress")}</p>
            <h2 id="progress-heading" className="mt-1 font-display text-xl font-semibold text-white">{percent}% {t("learn.complete")}</h2>
            <p className="mt-1 text-sm text-parchment-100/55">{completedLessons} {t("learn.of")} {totalLessons} {t("learn.lessons")} {t("learn.completed").toLowerCase()}</p>
            <div className="learning-progress-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${t("learn.progress")}: ${percent}%`}>
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
          {currentCourse ? (
            <Link href={`/learn/${currentCourse.id}`} className="learn-primary-action">
              {completedLessons ? t("learn.continue") : t("learn.start")}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <span className="completion-badge">
              <CheckCircle2 size={16} aria-hidden="true" /> {t("learn.pathComplete")}
            </span>
          )}
        </section>

        <div className="learn-layout mt-7">
          <main>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="section-kicker">{t("learn.courseCatalog")}</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-white">{t("learn.chooseYourNextLesson")}</h2>
              </div>
              <span className="hidden text-xs text-parchment-100/42 sm:block">{filteredCourses.length} {t("learn.courses")} · {totalLessons} {t("learn.lessons")}</span>
            </div>

            <div className="mt-5 space-y-8">
              {levels.map((levelTitle) => {
                const levelCourses = filteredCourses.filter((item) => item.course.level === levelTitle);
                if (!levelCourses.length) return null;

                return (
                  <section key={levelTitle} aria-labelledby={`level-${levelTitle}`}>
                    <div className="flex items-center gap-3">
                      <span className="level-marker">{levelTitle === "Beginner" ? "01" : levelTitle === "Intermediate" ? "02" : levelTitle === "Advanced" ? "03" : "04"}</span>
                      <h3 id={`level-${levelTitle}`} className="font-display text-lg font-semibold text-white">{localizedLevel(levelTitle, language)}</h3>
                      <span className="text-xs text-parchment-100/42">{levelCourses.length} {levelCourses.length === 1 ? t("learn.course") : t("learn.courses")}</span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {levelCourses.map(({ course, title, summary }) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          localizedTitle={title}
                          localizedSummary={summary}
                          complete={progress.completedCourseIds.includes(course.id)}
                          reviewLabel={t("learn.reviewCourse")}
                          openLabel={t("learn.openCourse")}
                          levelLabel={localizedLevel(course.level, language)}
                          lessonsLabel={t("learn.lessons")}
                          minutesLabel={t("learn.minutes")}
                          reviewStatusLabel={
                            course.publicationStatus === "published" &&
                            course.reviewStatus === "approved" &&
                            course.translations.length === 5 &&
                            course.professionallyReviewedLanguages.length === 5
                              ? t("learn.reviewedEdition")
                              : t("learn.reviewPending")
                          }
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </main>

          <aside className="learn-aside">
            <p className="section-kicker">{t("learn.ecosystemPath")}</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">{t("learn.learnAndAct")}</h2>
            <p className="mt-3 text-sm leading-6 text-parchment-100/58">{t("learn.ecosystemPathDescription")}</p>

            <div className="mt-5 space-y-3">
              <PathLink href="/wallet" icon={<WalletCards size={17} />} label={t("common.finance")} detail={t("learn.financeDetail")} />
              <PathLink href="/agents" icon={<Users size={17} />} label={t("common.agents")} detail={t("learn.agentsDetail")} />
              <PathLink href="/reforestation" icon={<Leaf size={17} />} label={t("common.reforest")} detail={t("learn.reforestDetail")} />
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-start gap-3">
                <LockKeyhole size={17} className="mt-0.5 text-gold-300" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-parchment-100/75">{t("learn.localFirst")}</p>
                  <p className="mt-1 text-xs leading-5 text-parchment-100/45">{t("learn.localProgressNote")}</p>
                </div>
              </div>
            </div>

            {completedCourses.length > 0 && (
              <section className="completed-strip mt-6" aria-labelledby="completed-heading">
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
          </aside>
        </div>
      </div>
    </div>
  );
}

function CourseCard({
  course,
  localizedTitle,
  localizedSummary,
  complete,
  reviewLabel,
  openLabel,
  levelLabel,
  lessonsLabel,
  minutesLabel,
  reviewStatusLabel,
}: {
  course: (typeof courses)[number];
  localizedTitle: string;
  localizedSummary: string;
  complete: boolean;
  reviewLabel: string;
  openLabel: string;
  levelLabel: string;
  lessonsLabel: string;
  minutesLabel: string;
  reviewStatusLabel: string;
}) {
  const actionLabel = complete ? reviewLabel : openLabel;

  return (
    <Link href={`/learn/${course.id}`} className={`course-card ${complete ? "course-card-complete" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="course-level">{levelLabel}</span>
        {complete ? <CheckCircle2 size={18} className="text-emerald-300" aria-label="Completed" /> : <ArrowRight size={17} className="text-parchment-100/35" aria-hidden="true" />}
      </div>
      <h4 className="mt-6 font-display text-lg font-semibold text-white">{localizedTitle}</h4>
      <p className="mt-2 min-h-10 text-sm leading-5 text-parchment-100/58">{localizedSummary}</p>
      <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-gold-200/70">{reviewStatusLabel}</p>
      <div className="mt-5 flex items-center gap-4 text-xs text-parchment-100/45">
        <span className="inline-flex items-center gap-1"><BookOpenCheck size={14} aria-hidden="true" />{course.lessonOutlines.length} {lessonsLabel}</span>
        <span className="inline-flex items-center gap-1"><Clock3 size={14} aria-hidden="true" />{course.durationMinutes} {minutesLabel}</span>
      </div>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
        {actionLabel}
        <ArrowRight size={15} aria-hidden="true" />
      </span>
    </Link>
  );
}

function PathLink({ href, icon, label, detail }: { href: string; icon: React.ReactNode; label: string; detail: string }) {
  return (
    <Link href={href} className="path-link">
      <span>{icon}</span>
      <span>
        <strong>{label}</strong>
        <small>{detail}</small>
      </span>
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  );
}

function localizedSchoolTitle(id: string, language: string) {
  if (id !== "financial-literacy") return "CeloHT Academy";
  const titles: Record<string, string> = {
    ht: "Lekòl Alfabetizasyon Finansye",
    en: "School of Financial Literacy",
    fr: "École de littératie financière",
    es: "Escuela de educación financiera",
    "pt-BR": "Escola de Educação Financeira",
  };
  return titles[language] ?? titles.en;
}

function localizedSchoolDescription(id: string, language: string) {
  if (id !== "financial-literacy") return "";
  const descriptions: Record<string, string> = {
    ht: "Jesyon lajan pèsonèl, bidjè kay, abitid ekonomize, konpreyansyon dèt ak pran desizyon finansye.",
    en: "Personal money management, household budgeting, savings habits, debt literacy, and financial decision-making.",
    fr: "Gestion personnelle de l’argent, budget familial, habitudes d’épargne, compréhension des dettes et décisions financières.",
    es: "Gestión del dinero personal, presupuestos familiares, hábitos de ahorro, educación sobre deudas y decisiones financieras.",
    "pt-BR": "Gestão financeira pessoal, orçamento doméstico, hábitos de poupança, educação sobre dívidas e tomada de decisões financeiras.",
  };
  return descriptions[language] ?? descriptions.en;
}

function readProgress() {
  const state = getAcademyState(undefined, "guest");
  const value = {
    completedCourseIds: state.completedCourseIds,
    completedLessonIds: state.completedLessonIds,
  };
  const raw = JSON.stringify(value);
  const cached = progressCache.get("guest");
  if (cached?.raw === raw) return cached.value;
  progressCache.set("guest", { raw, value });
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
