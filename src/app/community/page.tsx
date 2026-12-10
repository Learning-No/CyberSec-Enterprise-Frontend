import { LocalCollectionPage } from "@/components/local-collection-page";

export default function CommunityPage() {
  return <LocalCollectionPage
    eyebrow="LEARNING TOGETHER"
    title="Community"
    description="Prepare study questions and discussion drafts for a future shared learning space."
    storageKey="community-drafts"
    formTitle="Create a discussion draft"
    formBody="Your question or learning note"
    placeholder="Write a respectful question, concept summary, or peer-learning prompt. Keep it general and do not include personal details or sensitive system information."
    privacyNote="Community is not connected to other learners yet. You can create, edit, search, and delete private discussion drafts in this browser; nothing is posted or shared."
  />;
}
