"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ArrowRight, Award, BookOpenCheck, CheckCircle2, Clock3, Leaf, LockKeyhole, Users, WalletCards } from "lucide-react";
import { academySchools, courses } from "@/lib/data/courses";
import { getAcademyState } from "@/lib/academy/state";
import { useI18n } from "@/lib/i18n/context";

const levels = ["Beginner", "Intermediate", "Advanced", "Professional"] as const;
const progressCache = new Map<string, { raw: string; value: string[] }>();

export default function LearnPage() {
  const { t } = useI18n();
  const completed = useSyncExternalStore(subscribeProgress, readProgress, () => []);
  const publishedCourses = courses.filter((course) => course.publicationStatus === "published");
  const completedCourses = publishedCourses.filter((course) => completed.includes(course.id));
  const currentCourse = publishedCourses.find((course) => !completed.includes(course.id));
  const totalLessons = publishedCourses.reduce((sum, course) => sum + course.modules.length, 0);
  const completedLessons = completedCourses.reduce((sum, course) => sum + course.modules.length, 0);
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState(t("learn.allLevels"));

  const filteredCourses = useMemo(() => publishedCourses.filter((course) => {
    const matchesSearch = `${course.title} ${course.summary}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (level === t("learn.allLevels") || course.level === level);
  }), [level, search, t]);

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
            <option>{t("learn.allLevels")}</option>
            {levels.map((levelOption) => (
              <option key={levelOption} value={levelOption}>
                {levelOption}
              </option>
            ))}
          </select>
        </section>

        <section className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3" aria-label="Academic schools">
          {academySchools.map((school) => (
            <div key={school.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="section-kicker">{t("learn.school")}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-white">{school.title}</h2>
              <p className="mt-2 text-sm leading-6 text-parchment-100/60">{school.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {school.focus.map((focus) => (
                  <span key={`${school.id}-${focus}`} className="rounded-full border border-gold-400/30 bg-gold-400/8 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-gold-200">
                    {focus}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-parchment-100/55">
                <span>{school.courses.length} courses</span>
                <span>{school.focus[0]}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="learning-progress mt-7" aria-labelledby="progress-heading">
          <div className="progress-orbit"><BookOpenCheck size={23} aria-hidden="true" /></div>
          <div className="min-w-0 flex-1">
            <p className="section-kicker">{t("learn.progress")}</p>
            <h2 id="progress-heading" className="mt-1 font-display text-xl font-semibold text-white">{percent}% complete</h2>
            <p className="mt-1 text-sm text-parchment-100/55">{completedLessons} of {totalLessons} lessons completed</p>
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
              <span className="hidden text-xs text-parchment-100/42 sm:block">{filteredCourses.length} courses · {totalLessons} lessons</span>
            </div>

            <div className="mt-5 space-y-8">
              {levels.map((levelTitle) => {
                const levelCourses = filteredCourses.filter((course) => course.level === levelTitle);
                if (!levelCourses.length) return null;

                return (
                  <section key={levelTitle} aria-labelledby={`level-${levelTitle}`}>
                    <div className="flex items-center gap-3">
                      <span className="level-marker">{levelTitle === "Beginner" ? "01" : levelTitle === "Intermediate" ? "02" : levelTitle === "Advanced" ? "03" : "04"}</span>
                      <h3 id={`level-${levelTitle}`} className="font-display text-lg font-semibold text-white">{levelTitle}</h3>
                      <span className="text-xs text-parchment-100/42">{levelCourses.length} {levelCourses.length === 1 ? "course" : "courses"}</span>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {levelCourses.map((course) => (
                        <CourseCard
                          key={course.id}
                          course={course}
                          complete={completed.includes(course.id)}
                          reviewLabel={t("learn.reviewCourse")}
                          openLabel={t("learn.openCourse")}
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
                      {course.title}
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
  complete,
  reviewLabel,
  openLabel,
}: {
  course: (typeof courses)[number];
  complete: boolean;
  reviewLabel: string;
  openLabel: string;
}) {
  const actionLabel = complete ? reviewLabel : openLabel;

  return (
    <Link href={`/learn/${course.id}`} className={`course-card ${complete ? "course-card-complete" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="course-level">{course.level}</span>
        {complete ? <CheckCircle2 size={18} className="text-emerald-300" aria-label="Completed" /> : <ArrowRight size={17} className="text-parchment-100/35" aria-hidden="true" />}
      </div>
      <h4 className="mt-6 font-display text-lg font-semibold text-white">{course.title}</h4>
      <p className="mt-2 min-h-10 text-sm leading-5 text-parchment-100/58">{course.summary}</p>
      <div className="mt-5 flex items-center gap-4 text-xs text-parchment-100/45">
        <span className="inline-flex items-center gap-1"><BookOpenCheck size={14} aria-hidden="true" />{course.modules.length} lessons</span>
        <span className="inline-flex items-center gap-1"><Clock3 size={14} aria-hidden="true" />{course.durationMinutes} min</span>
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

function readProgress() {
  return getAcademyState(undefined, "guest").completedCourseIds;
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
