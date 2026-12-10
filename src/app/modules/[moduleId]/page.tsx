import { lessons } from "@/content/curriculum";
import ModuleLearningClient from "./module-learning-client";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ moduleId: lesson.id }));
}

export default function ModuleLearningPage({ params }: { params: { moduleId: string } }) {
  return <ModuleLearningClient moduleId={params.moduleId} />;
}
