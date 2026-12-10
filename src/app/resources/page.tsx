import { WorkspacePage } from "@/components/workspace-page";
export default function ResourcesPage() { return <WorkspacePage eyebrow="LEARNING LIBRARY" title="Resources" description="Reference material to support the EOSP curriculum and responsible security practice." items={[
{title:"Security foundations",description:"Networking, operating systems, identity, access control and secure configuration concepts.",status:"Available"},
{title:"Web and API security",description:"Use OWASP educational guidance to understand common application risks and mitigations.",status:"Reference"},
{title:"Reporting and documentation",description:"Learn how to write clear findings with scope, impact, evidence and remediation context.",status:"Available"},
{title:"Responsible practice",description:"Understand authorization, scope boundaries, privacy, data handling and coordinated disclosure.",status:"Essential"}
]}/>; }
