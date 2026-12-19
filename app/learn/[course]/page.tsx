import { notFound } from "next/navigation";
import { courses } from "@/lib/data/courses";
import { buildLessonBlueprint } from "@/lib/academy/lessons";
import { auditCourseContent } from "@/lib/academy/content-quality";
import CoursePageClient from "@/components/CoursePageClient";

export function generateStaticParams() {
  return courses.map((course) => ({ course: course.id }));
}

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const { course: courseId } = await params;
  const course = courses.find((item) => item.id === courseId);
  if (!course) notFound();

  const contentPublishable = course.publicationStatus === "published"
    ? auditCourseContent(course).publishable
    : false;
  const blueprint = buildLessonBlueprint(course, "en");

  return (
    <CoursePageClient
      course={course}
      initialBlueprint={{ ...blueprint, stages: blueprint.stages.slice(0, 1) }}
      initialLanguage="en"
      contentPublishable={contentPublishable}
    />
  );
}