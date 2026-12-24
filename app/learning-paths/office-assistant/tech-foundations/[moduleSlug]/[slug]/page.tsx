import { notFound } from "next/navigation";
import LessonTemplate from "@/components/LessonTemplate";
import { techFoundationsModules } from "@/lib/content/office-assistant/tech-foundations";
import { techFoundationsSecurityExercises } from "@/components/exercises/TechFoundationsSecurityExercises";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; slug: string }>;
}) {
  const { moduleSlug, slug } = await params;

  const currentModule = techFoundationsModules.find((m) => m.moduleSlug === moduleSlug);

  if (!currentModule) return notFound();

  const lessonIndex = currentModule.lessons.findIndex((l) => l.slug === slug);

  if (lessonIndex === -1) return notFound();

  const lesson = currentModule.lessons[lessonIndex];

  const prevLesson =
    lessonIndex > 0 ? currentModule.lessons[lessonIndex - 1] : undefined;

  const nextLesson =
    lessonIndex < currentModule.lessons.length - 1
      ? currentModule.lessons[lessonIndex + 1]
      : undefined;

  const moduleIndex = techFoundationsModules.findIndex(
    (m) => m.moduleSlug === moduleSlug
  );
  const nextModule =
    lessonIndex === currentModule.lessons.length - 1 &&
    moduleIndex < techFoundationsModules.length - 1
      ? techFoundationsModules[moduleIndex + 1]
      : undefined;

  return (
    <LessonTemplate
      basePath={`learning-paths/office-assistant/tech-foundations/${moduleSlug}`}
      appSlug=""
      moduleSlug=""
      lessonSlug={lesson.slug}
      courseId="oap/tech-foundations"
      lessonId={`${moduleSlug}::${lesson.slug}`}
      title={lesson.title}
      objectives={lesson.objectives}
      duration={lesson.duration}
      description={lesson.description}
      videoUrl={lesson.videoUrl}
      videoUrls={lesson.videoUrls}
      slides={lesson.slides}
      sections={lesson.sections ?? []}
      challenge={lesson.challenge ?? []}
      practiceFiles={lesson.practiceFiles}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      nextModuleHref={
        nextModule
          ? `/learning-paths/office-assistant/tech-foundations/${nextModule.moduleSlug}`
          : undefined
      }
      nextModuleLabel={
        nextModule
          ? `Module ${nextModule.moduleNumber}: ${nextModule.title}`
          : undefined
      }
      backHref={`/learning-paths/office-assistant/tech-foundations/${moduleSlug}`}
      backLabel={`Module ${currentModule.moduleNumber}: ${currentModule.title}`}
      exercises={techFoundationsSecurityExercises(moduleSlug, lesson.slug)}
    />
  );
}
