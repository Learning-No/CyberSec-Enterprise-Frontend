import { WorkspacePage } from "@/components/workspace-page";
export default function LabsPage() { return <WorkspacePage eyebrow="CONTROLLED PRACTICE" title="Security labs" description="Review lab objectives and readiness requirements before any practical environment is enabled." notice="Practical lab execution is currently disabled. No live target, attack tooling, or external system access is provided by this workspace." items={[
{title:"Web application security review",description:"Study secure design, common web risk categories, evidence collection and remediation validation.",status:"Read-only"},
{title:"API security fundamentals",description:"Understand authentication boundaries, authorization checks, input validation and safe test planning.",status:"Read-only"},
{title:"Network security assessment",description:"Learn asset inventory, exposure review, segmentation concepts and defensive verification.",status:"Read-only"},
{title:"AI application security",description:"Explore data boundaries, model access controls, output validation and responsible evaluation.",status:"Read-only"}
]}/>; }
