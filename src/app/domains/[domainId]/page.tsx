import { domains } from "@/content/curriculum";
import DomainWorkspaceClient from "./domain-workspace-client";

export function generateStaticParams() {
  return domains.map((domain) => ({ domainId: domain.id }));
}

export default async function DomainPage({ params }: { params: Promise<{ domainId: string }> }) {
  const { domainId } = await params;
  return <DomainWorkspaceClient domainId={domainId} />;
}
