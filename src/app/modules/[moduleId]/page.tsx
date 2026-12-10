import { lessons } from "@/content/curriculum";
import ModuleLearningClient from "./module-learning-client";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ moduleId: lesson.id }));
}

export default async function ModuleLearningPage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = await params;
  return <ModuleLearningClient moduleId={moduleId} />;
}
