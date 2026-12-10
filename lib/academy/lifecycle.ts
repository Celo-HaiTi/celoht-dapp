export type AcademyLifecycleStatus =
  | "DRAFT"
  | "IN_PROGRESS"
  | "TRANSLATION_PENDING"
  | "ACADEMIC_REVIEW"
  | "VERIFIED"
  | "PUBLISHED";

export type LessonEditorialStatus =
  | "draft"
  | "research_completed"
  | "academic_review_pending"
  | "academically_reviewed"
  | "published";

export function lessonLifecycleStatus(status: LessonEditorialStatus): AcademyLifecycleStatus {
  switch (status) {
    case "draft":
      return "DRAFT";
    case "research_completed":
      return "IN_PROGRESS";
    case "academic_review_pending":
      return "ACADEMIC_REVIEW";
    case "academically_reviewed":
      return "VERIFIED";
    case "published":
      return "PUBLISHED";
  }
}

export function publicationRequiresAllReviews(lifecycle: AcademyLifecycleStatus): boolean {
  return lifecycle === "PUBLISHED";
}
