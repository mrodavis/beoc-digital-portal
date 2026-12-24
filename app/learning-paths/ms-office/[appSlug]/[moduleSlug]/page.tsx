import { notFound } from "next/navigation";
import ModuleIndexTemplate from "@/components/ModuleIndexTemplate";
import { officeApps, officeAppTitles } from "@/lib/content/ms-office";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ appSlug: string; moduleSlug: string }>;
}) {
  const { appSlug, moduleSlug } = await params;

  const modules = officeApps[appSlug as keyof typeof officeApps];

  if (!modules) return notFound();

  const currentModule = modules.find((m) => m.moduleSlug === moduleSlug);

  if (!currentModule) return notFound();

  const currentIndex = modules.findIndex((m) => m.moduleSlug === moduleSlug);

  const nextModule =
    currentIndex < modules.length - 1 ? modules[currentIndex + 1] : undefined;

  return (
    <ModuleIndexTemplate
      courseId={`ms-office/${appSlug}`}
      courseSlug={appSlug}
      courseTitle={officeAppTitles[appSlug] ?? appSlug}
      moduleNumber={currentModule.moduleNumber}
      title={currentModule.title}
      emoji={currentModule.emoji}
      description={currentModule.description}
      lessons={currentModule.lessons}
      level={currentModule.level}
      estimatedMinutes={currentModule.estimatedMinutes}
      nextModuleHref={
        nextModule
          ? `/learning-paths/ms-office/${appSlug}/${nextModule.moduleSlug}`
          : undefined
      }
      nextModuleLabel={
        nextModule
          ? `Module ${nextModule.moduleNumber}: ${nextModule.title}`
          : undefined
      }
    />
  );
}