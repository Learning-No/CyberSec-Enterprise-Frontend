import { WorkspacePage } from "@/components/workspace-page";
export default function PortfolioPage() { return <WorkspacePage eyebrow="PROFESSIONAL DEVELOPMENT" title="My portfolio" description="Organize evidence of learning, project summaries and responsible security work." items={[
{title:"Learning evidence",description:"Collect completed modules, assessment outcomes and concise reflections.",status:"Coming soon"},
{title:"Project summaries",description:"Document the goal, scope, approach, defensive value and lessons from projects you are authorized to perform.",status:"Planning"},
{title:"Responsible disclosure record",description:"Keep a private record of approved scope, communication and remediation outcomes.",status:"Planning"}
]}/>; }
