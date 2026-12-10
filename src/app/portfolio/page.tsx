import { LocalCollectionPage } from "@/components/local-collection-page";

export default function PortfolioPage() {
  return <LocalCollectionPage
    eyebrow="PROFESSIONAL DEVELOPMENT"
    title="My portfolio"
    description="Build a private record of learning evidence and authorized project summaries."
    storageKey="portfolio"
    formTitle="Add portfolio evidence"
    formBody="Project summary and evidence"
    placeholder="Describe the goal, approved scope, your contribution, defensive value, lessons learned, and non-sensitive evidence reference. Do not include credentials or confidential details."
    privacyNote="Create, edit, search, and delete portfolio entries locally. This preview does not publish a public portfolio or verify project claims."
  />;
}
