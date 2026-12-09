import type { Language } from "@/lib/i18n/types";

export type AcademicReviewStatus = "not_submitted" | "in_review" | "changes_requested" | "approved";
export type TranslationReviewStatus = "not_started" | "drafted" | "specialist_review" | "approved";

export type CourseReviewRecord = {
  courseId: string;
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

export function createReviewRecord(courseId: string): CourseReviewRecord {
  return {
    courseId,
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
  return getReviewRecords(storage)[courseId] ?? createReviewRecord(courseId);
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
  if (record.academicStatus !== "approved") missing.push("academic-review");
  for (const language of ["ht", "en", "fr", "es", "pt-BR"] as Language[]) {
    if (record.languages[language].status !== "approved") missing.push(`translation-${language}`);
  }
  if (!contentQualityPassed) missing.push("content-quality");
  return { eligible: missing.length === 0, missing };
}
