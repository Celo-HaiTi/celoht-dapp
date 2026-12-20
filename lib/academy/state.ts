import { courses } from "../../courses.ts";
import type { Language } from "../i18n/types";

export type AcademyCertificateRecord = {
  id: string;
  courseId: string;
  title: string;
  studentId: string;
  issuedAt: string;
};

export type AcademyAssessmentResult = {
  correct: boolean;
  feedback: string;
};

export type StoredAssessmentAttempt = {
  attemptId: string;
  assessmentId: string;
  score: number;
  passed: boolean;
  submittedAt: string;
};

export type AcademyAssessmentProgress = {
  answers: Record<string, string | number | boolean>;
  results: Record<string, AcademyAssessmentResult>;
  finalAttempt?: StoredAssessmentAttempt;
  attemptHistory: StoredAssessmentAttempt[];
};

export type AcademyState = {
  studentId: string;
  selectedLanguage: Language;
  enrolledCourseIds: string[];
  completedCourseIds: string[];
  certificateRecords: AcademyCertificateRecord[];
  activeLessonIds: Record<string, string>;
  completedLessonIds: Record<string, string[]>;
  readPageIds: Record<string, string[]>;
  bookmarkedLessonIds: Record<string, string[]>;
  lessonNotes: Record<string, Record<string, string>>;
  assessmentProgress: Record<string, AcademyAssessmentProgress>;
  updatedAt: string;
};

export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const STORAGE_PREFIX = "celoht-academy-state";
const fallbackStateCache = new Map<string, AcademyState>();
const stateCache = new WeakMap<StorageLike, Map<string, AcademyState>>();

function sameAcademyState(left: AcademyState, right: AcademyState) {
  return left.studentId === right.studentId &&
    left.selectedLanguage === right.selectedLanguage &&
    left.enrolledCourseIds.length === right.enrolledCourseIds.length &&
    left.enrolledCourseIds.every((courseId, index) => courseId === right.enrolledCourseIds[index]) &&
    left.completedCourseIds.length === right.completedCourseIds.length &&
    left.completedCourseIds.every((courseId, index) => courseId === right.completedCourseIds[index]) &&
    JSON.stringify(left.activeLessonIds) === JSON.stringify(right.activeLessonIds) &&
    JSON.stringify(left.completedLessonIds) === JSON.stringify(right.completedLessonIds) &&
    JSON.stringify(left.readPageIds) === JSON.stringify(right.readPageIds) &&
    JSON.stringify(left.bookmarkedLessonIds) === JSON.stringify(right.bookmarkedLessonIds) &&
    JSON.stringify(left.lessonNotes) === JSON.stringify(right.lessonNotes) &&
    JSON.stringify(left.assessmentProgress) === JSON.stringify(right.assessmentProgress) &&
    left.certificateRecords.length === right.certificateRecords.length &&
    left.certificateRecords.every((record, index) => {
      const other = right.certificateRecords[index];
      return !!other &&
        record.id === other.id &&
        record.courseId === other.courseId &&
        record.title === other.title &&
        record.studentId === other.studentId &&
        record.issuedAt === other.issuedAt;
    });
}

function getStateCache(storage: StorageLike) {
  if (!stateCache.has(storage)) {
    stateCache.set(storage, new Map());
  }

  return stateCache.get(storage)!;
}

export function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
    removeItem(key: string) {
      store.delete(key);
    },
  };
}

function getStorage(storage?: StorageLike): StorageLike | undefined {
  if (storage) return storage;
  if (typeof window === "undefined") return undefined;
  return window.localStorage;
}

export function studentKey(studentId = "guest") {
  return `${STORAGE_PREFIX}:${studentId.toLowerCase()}`;
}

const defaultState = (studentId = "guest"): AcademyState => ({
  studentId: studentId.toLowerCase(),
  selectedLanguage: "ht",
  enrolledCourseIds: [],
  completedCourseIds: [],
  certificateRecords: [],
  activeLessonIds: {},
  completedLessonIds: {},
  readPageIds: {},
  bookmarkedLessonIds: {},
  lessonNotes: {},
  assessmentProgress: {},
  updatedAt: new Date().toISOString(),
});

function normalizeAssessmentProgress(value: unknown): Record<string, AcademyAssessmentProgress> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const entries = Object.entries(value);
  const normalized: Record<string, AcademyAssessmentProgress> = {};

  for (const [courseId, progress] of entries) {
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) continue;
    const candidate = progress as Partial<AcademyAssessmentProgress>;
    const answers = candidate.answers && typeof candidate.answers === "object" && !Array.isArray(candidate.answers)
      ? Object.fromEntries(Object.entries(candidate.answers).filter(([, answer]) =>
        typeof answer === "string" || typeof answer === "boolean" ||
        (typeof answer === "number" && Number.isFinite(answer)),
      )) as AcademyAssessmentProgress["answers"]
      : {};
    const results = candidate.results && typeof candidate.results === "object" && !Array.isArray(candidate.results)
      ? Object.fromEntries(Object.entries(candidate.results).filter(([, result]) =>
        !!result && typeof result === "object" &&
        typeof (result as AcademyAssessmentResult).correct === "boolean" &&
        typeof (result as AcademyAssessmentResult).feedback === "string",
      )) as AcademyAssessmentProgress["results"]
      : {};
    const attempt = candidate.finalAttempt;
    const finalAttempt = attempt &&
      typeof attempt.attemptId === "string" &&
      typeof attempt.assessmentId === "string" &&
      typeof attempt.score === "number" &&
      typeof attempt.passed === "boolean" &&
      typeof attempt.submittedAt === "string"
      ? attempt
      : undefined;
    const attemptHistory = Array.isArray(candidate.attemptHistory)
      ? candidate.attemptHistory.filter((entry): entry is StoredAssessmentAttempt =>
        !!entry && typeof entry === "object" &&
        typeof entry.attemptId === "string" &&
        typeof entry.assessmentId === "string" &&
        typeof entry.score === "number" &&
        typeof entry.passed === "boolean" &&
        typeof entry.submittedAt === "string",
      )
      : finalAttempt ? [finalAttempt] : [];

    normalized[courseId] = { answers, results, attemptHistory, ...(finalAttempt ? { finalAttempt } : {}) };
  }

  return normalized;
}

function canonicalLessonId(courseId: string, lessonId: string) {
  const course = courses.find((item) => item.id === courseId);
  if (!course || course.lessonOutlines.some((lesson) => lesson.id === lessonId)) return lessonId;
  const legacyPosition = lessonId.match(/chapter-(\d+)-lesson-(\d+)$/);
  if (!legacyPosition) return lessonId;

  const chapterIndex = Number(legacyPosition[1]) - 1;
  const lessonIndex = Number(legacyPosition[2]) - 1;
  return course.curriculum[chapterIndex]?.lessonIds[lessonIndex] ?? lessonId;
}

function normalizeActiveLessonIds(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] =>
    typeof entry[1] === "string",
  ).map(([courseId, lessonId]) => [courseId, canonicalLessonId(courseId, lessonId)]));
}

function normalizeLessonIdLists(value: unknown): Record<string, string[]> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((entry) =>
    Array.isArray(entry[1]),
  ).map(([courseId, lessonIds]) => [
    courseId,
    [...new Set((lessonIds as unknown[])
      .filter((lessonId): lessonId is string => typeof lessonId === "string")
      .map((lessonId) => canonicalLessonId(courseId, lessonId)))],
  ]));
}

function normalizeReadPageIds(value: unknown): Record<string, string[]> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((entry) =>
    Array.isArray(entry[1]),
  ).map(([courseId, pageIds]) => [
    courseId,
    [...new Set((pageIds as unknown[]).filter((pageId): pageId is string => typeof pageId === "string"))],
  ]));
}

function normalizeLessonNotes(value: unknown): Record<string, Record<string, string>> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter((entry) =>
    !!entry[1] && typeof entry[1] === "object" && !Array.isArray(entry[1]),
  ).map(([courseId, notes]) => [
    courseId,
    Object.fromEntries(Object.entries(notes as Record<string, unknown>)
      .filter((entry): entry is [string, string] => typeof entry[1] === "string")
      .map(([lessonId, note]) => [canonicalLessonId(courseId, lessonId), note])),
  ]));
}

function normalizeLanguage(value: unknown): Language {
  return value === "en" || value === "es" || value === "fr" || value === "pt-BR" || value === "ht"
    ? value
    : "ht";
}

export function getAcademyState(storage?: StorageLike, studentId = "guest"): AcademyState {
  const store = getStorage(storage);
  const key = studentKey(studentId);
  const raw = store?.getItem(key) ?? null;
  const cache = store ? getStateCache(store) : fallbackStateCache;

  if (!raw) {
    const defaultValue = defaultState(studentId);
    const cached = cache.get(key);
    if (cached && sameAcademyState(cached, defaultValue)) return cached;
    cache.set(key, defaultValue);
    return defaultValue;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<AcademyState>;
    const normalized = {
      studentId: (parsed.studentId ?? studentId).toLowerCase(),
      selectedLanguage: normalizeLanguage(parsed.selectedLanguage),
      enrolledCourseIds: Array.isArray(parsed.enrolledCourseIds) ? parsed.enrolledCourseIds.filter((courseId): courseId is string => typeof courseId === "string") : [],
      completedCourseIds: Array.isArray(parsed.completedCourseIds) ? parsed.completedCourseIds.filter((courseId): courseId is string => typeof courseId === "string") : [],
      certificateRecords: Array.isArray(parsed.certificateRecords) ? parsed.certificateRecords.filter((record): record is AcademyCertificateRecord => !!record && typeof record.courseId === "string" && typeof record.id === "string") : [],
      activeLessonIds: normalizeActiveLessonIds(parsed.activeLessonIds),
      completedLessonIds: normalizeLessonIdLists(parsed.completedLessonIds),
      readPageIds: normalizeReadPageIds(parsed.readPageIds),
      bookmarkedLessonIds: normalizeLessonIdLists(parsed.bookmarkedLessonIds),
      lessonNotes: normalizeLessonNotes(parsed.lessonNotes),
      assessmentProgress: normalizeAssessmentProgress(parsed.assessmentProgress),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };

    const cached = cache.get(key);
    if (cached && sameAcademyState(cached, normalized)) return cached;
    cache.set(key, normalized);

    return normalized;
  } catch {
    const fallback = defaultState(studentId);
    const cached = cache.get(key);
    if (cached && sameAcademyState(cached, fallback)) return cached;
    cache.set(key, fallback);
    return fallback;
  }
}

export function writeAcademyState(state: AcademyState, storage?: StorageLike) {
  const store = getStorage(storage);
  const key = studentKey(state.studentId);
  const normalized = {
    ...state,
    studentId: state.studentId.toLowerCase(),
    enrolledCourseIds: [...new Set(state.enrolledCourseIds)],
    completedCourseIds: [...new Set(state.completedCourseIds)],
    updatedAt: new Date().toISOString(),
  };

  if (!store) {
    fallbackStateCache.set(key, normalized);
    return normalized;
  }

  const cache = getStateCache(store);
  cache.delete(key);
  store.setItem(key, JSON.stringify(normalized));
  cache.set(key, normalized);
  return normalized;
}

export function enrollCourse(courseId: string, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  if (!courseId || !state) return false;
  if (state.enrolledCourseIds.includes(courseId)) {
    return true;
  }

  const next = writeAcademyState({
    ...state,
    studentId: studentId.toLowerCase(),
    enrolledCourseIds: [...state.enrolledCourseIds, courseId],
  }, storage);
  return next.enrolledCourseIds.includes(courseId);
}

export function markCourseComplete(courseId: string, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  const course = courses.find((item) => item.id === courseId);

  if (!course || state.completedCourseIds.includes(courseId)) {
    return state.completedCourseIds.includes(courseId);
  }

  const nextState: AcademyState = {
    ...state,
    studentId: studentId.toLowerCase(),
    enrolledCourseIds: [...new Set([...state.enrolledCourseIds, courseId])],
    completedCourseIds: [...new Set([...state.completedCourseIds, courseId])],
    certificateRecords: state.certificateRecords,
  };

  writeAcademyState(nextState, storage);
  return true;
}

export function getCertificateRecords(storage?: StorageLike, studentId = "guest") {
  return getAcademyState(storage, studentId).certificateRecords;
}

export function getCompletedCourseIds(storage?: StorageLike, studentId = "guest") {
  return getAcademyState(storage, studentId).completedCourseIds;
}

export function setAcademyLanguage(language: Language, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  writeAcademyState({ ...state, selectedLanguage: language }, storage);
  return language;
}

export function setActiveLesson(courseId: string, lessonId: string, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  writeAcademyState({
    ...state,
    activeLessonIds: { ...state.activeLessonIds, [courseId]: lessonId },
  }, storage);
  return lessonId;
}

export function getActiveLesson(courseId: string, storage?: StorageLike, studentId = "guest") {
  return getAcademyState(storage, studentId).activeLessonIds[courseId];
}

export function markLessonComplete(courseId: string, lessonId: string, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  const completed = state.completedLessonIds[courseId] ?? [];
  writeAcademyState({
    ...state,
    completedLessonIds: {
      ...state.completedLessonIds,
      [courseId]: [...new Set([...completed, lessonId])],
    },
  }, storage);
  return true;
}

export function getReadPageIds(courseId: string, storage?: StorageLike, studentId = "guest") {
  return getAcademyState(storage, studentId).readPageIds[courseId] ?? [];
}

export function markLessonPageRead(courseId: string, pageId: string, storage?: StorageLike, studentId = "guest") {
  if (!courseId || !pageId) return getReadPageIds(courseId, storage, studentId);
  const state = getAcademyState(storage, studentId);
  const readPageIds = state.readPageIds[courseId] ?? [];
  if (readPageIds.includes(pageId)) return readPageIds;

  const next = [...readPageIds, pageId];
  writeAcademyState({
    ...state,
    readPageIds: { ...state.readPageIds, [courseId]: next },
  }, storage);
  return next;
}

export function toggleLessonBookmark(courseId: string, lessonId: string, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  const bookmarks = state.bookmarkedLessonIds[courseId] ?? [];
  const next = bookmarks.includes(lessonId)
    ? bookmarks.filter((id) => id !== lessonId)
    : [...bookmarks, lessonId];
  writeAcademyState({
    ...state,
    bookmarkedLessonIds: { ...state.bookmarkedLessonIds, [courseId]: next },
  }, storage);
  return next;
}

export function saveLessonNote(courseId: string, lessonId: string, note: string, storage?: StorageLike, studentId = "guest") {
  const state = getAcademyState(storage, studentId);
  writeAcademyState({
    ...state,
    lessonNotes: {
      ...state.lessonNotes,
      [courseId]: {
        ...(state.lessonNotes[courseId] ?? {}),
        [lessonId]: note,
      },
    },
  }, storage);
  return note;
}

export function getAssessmentProgress(courseId: string, storage?: StorageLike, studentId = "guest") {
  return getAcademyState(storage, studentId).assessmentProgress[courseId] ?? {
    answers: {},
    results: {},
    attemptHistory: [],
  };
}

export function saveAssessmentProgress(
  courseId: string,
  answers: AcademyAssessmentProgress["answers"],
  results: AcademyAssessmentProgress["results"],
  storage?: StorageLike,
  studentId = "guest",
  finalAttempt?: StoredAssessmentAttempt,
) {
  const state = getAcademyState(storage, studentId);
  const previous = state.assessmentProgress[courseId];
  const attemptHistory = [
    ...(previous?.attemptHistory ?? (previous?.finalAttempt ? [previous.finalAttempt] : [])),
    ...(finalAttempt ? [finalAttempt] : []),
  ].filter((attempt, index, attempts) =>
    attempts.findIndex((candidate) => candidate.attemptId === attempt.attemptId) === index,
  );
  const progress: AcademyAssessmentProgress = {
    answers,
    results,
    attemptHistory,
    ...((finalAttempt ?? previous?.finalAttempt)
      ? { finalAttempt: finalAttempt ?? previous?.finalAttempt }
      : {}),
  };
  writeAcademyState({
    ...state,
    assessmentProgress: { ...state.assessmentProgress, [courseId]: progress },
  }, storage);
  return progress;
}
