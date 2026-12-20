import type { Language } from "@/lib/i18n/types";

export type AcademicReviewStatus = "not_submitted" | "in_review" | "changes_requested" | "approved";
export type TranslationReviewStatus = "not_started" | "drafted" | "specialist_review" | "approved";

export type QualityCategory =
  | "academic_accuracy"
  | "translation_quality"
  | "lesson_completeness"
  | "exercises_assessments"
  | "feedback_explanations"
  | "five_language_consistency"
  | "accessibility_usability"
  | "safety_factual_integrity";

export type AcademyQualityScores = Record<QualityCategory, number>;

export type AcademyReviewRevision = {
  id: string;
  contentVersion: string;
  changedBy: string;
  changedAt: string;
  note: string;
};

export type CourseReviewRecord = {
  courseId: string;
  contentVersion: string;
  qualityScores: AcademyQualityScores;
  criticalDefects: boolean;
  revisions: AcademyReviewRevision[];
  academicStatus: AcademicReviewStatus;
  academicReviewer: string;
  academicNotes: string;
  academicUpdatedAt: string | null;
  languages: Record<Language, {
    status: TranslationReviewStatus;
    translator: string;
    reviewer: string;
    notes: string;
    updatedAt: string | null;
  }>;
};

export type ReviewStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const STORAGE_KEY = "celoht-academy-review-workflow";

export const emptyLanguages = (): Record<Language, CourseReviewRecord["languages"][Language]> => ({
  ht: { status: "not_started", translator: "", reviewer: "", notes: "", updatedAt: null },
  en: { status: "not_started", translator: "", reviewer: "", notes: "", updatedAt: null },
  fr: { status: "not_started", translator: "", reviewer: "", notes: "", updatedAt: null },
  es: { status: "not_started", translator: "", reviewer: "", notes: "", updatedAt: null },
  "pt-BR": { status: "not_started", translator: "", reviewer: "", notes: "", updatedAt: null },
});

export const ACADEMY_QUALITY_STANDARD: Readonly<Record<QualityCategory, number>> = {
  academic_accuracy: 20,
  translation_quality: 20,
  lesson_completeness: 15,
  exercises_assessments: 15,
  feedback_explanations: 10,
  five_language_consistency: 10,
  accessibility_usability: 5,
  safety_factual_integrity: 5,
};

export function academyQualityScore(record: CourseReviewRecord): number {
  if (!record.qualityScores) return 0;
  return Object.entries(record.qualityScores).reduce(
    (total, [category, score]) =>
      total + (typeof score === "number" && Number.isFinite(score)
        ? Math.min(Math.max(score, 0), ACADEMY_QUALITY_STANDARD[category as QualityCategory])
        : 0),
    0,
  );
}

export function createReviewRecord(courseId: string): CourseReviewRecord {
  return {
    courseId,
    contentVersion: "draft",
    qualityScores: {
      academic_accuracy: 0,
      translation_quality: 0,
      lesson_completeness: 0,
      exercises_assessments: 0,
      feedback_explanations: 0,
      five_language_consistency: 0,
      accessibility_usability: 0,
      safety_factual_integrity: 0,
    },
    criticalDefects: false,
    revisions: [],
    academicStatus: "not_submitted",
    academicReviewer: "",
    academicNotes: "",
    academicUpdatedAt: null,
    languages: emptyLanguages(),
  };
}

function getStorage(storage?: ReviewStorage): ReviewStorage | undefined {
  if (storage) return storage;
  if (typeof window === "undefined") return undefined;
  return window.localStorage;
}

export function getReviewRecords(storage?: ReviewStorage): Record<string, CourseReviewRecord> {
  const store = getStorage(storage);
  if (!store) return {};
  try {
    const parsed = JSON.parse(store.getItem(STORAGE_KEY) ?? "{}") as unknown;
    return parsed && typeof parsed === "object" ? parsed as Record<string, CourseReviewRecord> : {};
  } catch {
    return {};
  }
}

export function getReviewRecord(courseId: string, storage?: ReviewStorage): CourseReviewRecord {
  const record = getReviewRecords(storage)[courseId];
  if (!record) return createReviewRecord(courseId);
  const defaults = createReviewRecord(courseId);
  return {
    ...defaults,
    ...record,
    qualityScores: { ...defaults.qualityScores, ...(record.qualityScores ?? {}) },
    revisions: Array.isArray(record.revisions) ? record.revisions : [],
  };
}

export function saveReviewRecord(record: CourseReviewRecord, storage?: ReviewStorage): CourseReviewRecord {
  const store = getStorage(storage);
  const records = getReviewRecords(storage);
  records[record.courseId] = record;
  if (store) store.setItem(STORAGE_KEY, JSON.stringify(records));
  return record;
}

export function publicationGate(record: CourseReviewRecord, contentQualityPassed = false): {
  eligible: boolean;
  missing: string[];
} {
  const missing: string[] = [];
  if (academyQualityScore(record) !== 100) missing.push("100-point-quality-score");
  if (record.criticalDefects) missing.push("critical-defect");
  if (record.academicStatus !== "approved") missing.push("academic-review");
  for (const language of ["ht", "en", "fr", "es", "pt-BR"] as Language[]) {
    if (record.languages[language].status !== "approved") missing.push(`translation-${language}`);
  }
  if (!contentQualityPassed) missing.push("content-quality");
  return { eligible: missing.length === 0, missing };
}
