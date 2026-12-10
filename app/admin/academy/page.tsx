"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { courses } from "@/lib/data/courses";
import { useI18n } from "@/lib/i18n/context";
import { languageLabels } from "@/lib/i18n/config";
import type { Language } from "@/lib/i18n/types";
import {
  getReviewRecord,
  publicationGate,
  saveReviewRecord,
  type AcademicReviewStatus,
  type CourseReviewRecord,
  type TranslationReviewStatus,
} from "@/lib/academy/review";
import { ACADEMY_LANGUAGES, auditCourseContent } from "@/lib/academy/content-quality";
import { getBackendProfile, isBackendConfigured, type BackendProfile } from "@/lib/backend";

const languages: Language[] = ["ht", "en", "fr", "es", "pt-BR"];

export default function AcademyReviewPage() {
  const { t } = useI18n();
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id ?? "");
  const [record, setRecord] = useState<CourseReviewRecord>(() =>
    getReviewRecord(courses[0]?.id ?? ""),
  );
  const contentAudit = useMemo(() => {
    const course = courses.find((item) => item.id === selectedCourseId);
    return course ? auditCourseContent(course) : undefined;
  }, [selectedCourseId]);
  const [profile, setProfile] = useState<BackendProfile | null>(null);
  const [profileStatus, setProfileStatus] = useState(
    isBackendConfigured() ? t("review.checkingIdentity") : t("review.backendRequired"),
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isBackendConfigured()) return;
    let active = true;
    getBackendProfile()
      .then((value) => {
        if (active) {
          setProfile(value);
          setProfileStatus(value.role === "admin" ? t("review.identityVerified") : t("review.roleRequired"));
        }
      })
      .catch(() => {
        if (active) setProfileStatus(t("review.backendRequired"));
      });
    return () => { active = false; };
  }, [t]);

  const gate = publicationGate(record, contentAudit?.publishable ?? false);
  const isAdmin = profile?.role === "admin";
  const missingReviewLabels = gate.missing.map((item) => {
    if (item === "academic-review") return t("review.academic");
    if (item === "content-quality") return t("review.contentAudit");
    const language = languages.find((code) => item === `translation-${code}`);
    return language ? `${t("review.translations")} (${languageLabels[language]})` : item;
  });

  function selectCourse(courseId: string) {
    setSelectedCourseId(courseId);
    setRecord(getReviewRecord(courseId));
    setSaved(false);
  }

  function updateAcademicStatus(status: AcademicReviewStatus) {
    setRecord((previous) => ({
      ...previous,
      academicStatus: status,
      academicUpdatedAt: new Date().toISOString(),
    }));
  }

  function updateLanguageStatus(language: Language, status: TranslationReviewStatus) {
    setRecord((previous) => ({
      ...previous,
      languages: {
        ...previous.languages,
        [language]: {
          ...previous.languages[language],
          status,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  }

  function saveDraft() {
    saveReviewRecord(record);
    setSaved(true);
  }

  return (
    <div className="app-shell min-h-[calc(100dvh-64px)] px-4 py-8 pb-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="section-kicker">{t("learn.academyName")} · {t("review.eyebrow")}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-white">{t("review.title")}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-parchment-100/65">{t("review.description")}</p>
          <p className="mt-3 text-xs font-medium text-gold-200" role="status">{profileStatus}</p>
        </header>

        {!isBackendConfigured() ? (
          <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-sm text-amber-100">
            {t("review.backendRequired")}
          </div>
        ) : !isAdmin ? (
          <div className="mt-6 rounded-2xl border border-red-400/20 bg-red-400/5 p-5 text-sm text-red-100">
            {t("review.backendRequired")}
          </div>
        ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-[280px_1fr]">
            <aside className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <label htmlFor="review-course" className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">{t("review.course")}</label>
              <select
                id="review-course"
                value={selectedCourseId}
                onChange={(event) => selectCourse(event.target.value)}
                className="mt-2 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-3 text-sm text-white"
              >
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>{course.title}</option>
                ))}
              </select>
              <p className="mt-3 text-xs text-parchment-100/50">{courses.length} {t("learn.courses").toLowerCase()}</p>
            </aside>

            <main className="space-y-5">
              <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h2 className="font-display text-xl font-semibold text-white">{t("review.academic")}</h2>
                <label htmlFor="academic-status" className="mt-4 block text-sm text-parchment-100/65">{t("review.status")}</label>
                <select
                  id="academic-status"
                  value={record.academicStatus}
                  onChange={(event) => updateAcademicStatus(event.target.value as AcademicReviewStatus)}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-3 text-sm text-white"
                >
                  <option value="not_submitted">{t("review.notSubmitted")}</option>
                  <option value="in_review">{t("review.inReview")}</option>
                  <option value="changes_requested">{t("review.changesRequested")}</option>
                  <option value="approved">{t("review.approved")}</option>
                </select>
                <label htmlFor="academic-reviewer" className="mt-4 block text-sm text-parchment-100/65">{t("review.reviewer")}</label>
                <input
                  id="academic-reviewer"
                  value={record.academicReviewer}
                  onChange={(event) => setRecord((previous) => ({ ...previous, academicReviewer: event.target.value }))}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-3 text-sm text-white"
                />
                <label htmlFor="academic-notes" className="mt-4 block text-sm text-parchment-100/65">{t("review.notes")}</label>
                <textarea
                  id="academic-notes"
                  value={record.academicNotes}
                  onChange={(event) => setRecord((previous) => ({ ...previous, academicNotes: event.target.value }))}
                  className="mt-2 min-h-28 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-3 text-sm text-white"
                />
              </section>

              <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h2 className="font-display text-xl font-semibold text-white">{t("review.translations")}</h2>
                <div className="mt-4 space-y-4">
                  {languages.map((language) => (
                    <div key={language} className="rounded-xl border border-white/10 p-4">
                      <p className="text-xs text-gold-300">{languageLabels[language]}</p>
                      <div className="mt-3 grid gap-3 md:grid-cols-2">
                        <label className="text-sm text-parchment-100/65">
                          {t("review.translator")}
                          <input
                            value={record.languages[language].translator}
                            onChange={(event) => setRecord((previous) => ({
                              ...previous,
                              languages: {
                                ...previous.languages,
                                [language]: { ...previous.languages[language], translator: event.target.value },
                              },
                            }))}
                            className="mt-2 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-2 text-sm text-white"
                          />
                        </label>
                        <label className="text-sm text-parchment-100/65">
                          {t("review.reviewer")}
                          <input
                            value={record.languages[language].reviewer}
                            onChange={(event) => setRecord((previous) => ({
                              ...previous,
                              languages: {
                                ...previous.languages,
                                [language]: { ...previous.languages[language], reviewer: event.target.value },
                              },
                            }))}
                            className="mt-2 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-2 text-sm text-white"
                          />
                        </label>
                      </div>
                      <label className="mt-3 block text-sm text-parchment-100/65">
                        {t("review.status")}
                        <select
                          value={record.languages[language].status}
                          onChange={(event) => updateLanguageStatus(language, event.target.value as TranslationReviewStatus)}
                          className="mt-2 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-2 text-sm text-white"
                        >
                          <option value="not_started">{t("review.notStarted")}</option>
                          <option value="drafted">{t("review.drafted")}</option>
                          <option value="specialist_review">{t("review.specialistReview")}</option>
                          <option value="approved">{t("review.approved")}</option>
                        </select>
                      </label>
                      <label className="mt-3 block text-sm text-parchment-100/65">
                        {t("review.notes")}
                        <textarea
                          value={record.languages[language].notes}
                          onChange={(event) => setRecord((previous) => ({
                            ...previous,
                            languages: {
                              ...previous.languages,
                              [language]: { ...previous.languages[language], notes: event.target.value },
                            },
                          }))}
                          className="mt-2 min-h-20 w-full rounded-lg border border-white/10 bg-navy-950 px-3 py-2 text-sm text-white"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h2 className="font-display text-xl font-semibold text-white">{t("review.contentAudit")}</h2>
                <p className={`mt-3 text-sm ${contentAudit?.publishable ? "text-emerald-200" : "text-amber-200"}`}>
                  {contentAudit?.publishable ? t("review.contentAuditPassed") : t("review.contentAuditFailed")}
                </p>
                {contentAudit && (
                  <ul className="mt-4 space-y-2 text-xs leading-5 text-parchment-100/65">
                    {ACADEMY_LANGUAGES.map((language) => {
                      const result = contentAudit.languages[language];
                      return (
                        <li key={language}>
                          {t("review.auditLine", { language: languageLabels[language], below: result.lessonsBelowMinimum, count: result.lessonCount, repeated: result.repeatedParagraphs, untranslated: result.untranslatedParagraphs })}
                        </li>
                      );
                    })}
                    <li>{t("review.unmetChecks")}: {contentAudit.issues.join(", ") || t("review.none")}</li>
                  </ul>
                )}
              </section>

              <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h2 className="font-display text-xl font-semibold text-white">{t("review.publicationGate")}</h2>
                {gate.eligible ? (
                  <p className="mt-3 text-sm text-emerald-200">{t("review.ready")}</p>
                ) : (
                  <p className="mt-3 text-sm text-amber-200">
                    {t("review.blocked")}: {missingReviewLabels.join(", ")}
                  </p>
                )}
                <div className="mt-4 flex gap-3">
                  <button type="button" onClick={saveDraft} className="rounded-lg border border-gold-400/30 bg-gold-400/12 px-4 py-2 text-sm text-gold-100">
                    {t("review.save")}
                  </button>
                  {saved && <span className="self-center text-xs text-emerald-200">{t("review.localOnly")}</span>}
                </div>
              </section>
            </main>
          </div>
        )}

        <Link href="/learn" className="mt-6 inline-flex text-sm text-gold-300">{t("review.backToAcademy")}</Link>
      </div>
    </div>
  );
}
