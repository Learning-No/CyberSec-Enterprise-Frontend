import { WorkspacePage } from "@/components/workspace-page";
export default function SettingsPage() { return <WorkspacePage eyebrow="ACCOUNT" title="Settings" description="Account preferences and security controls for your EOSP workspace." notice="Profile and security changes are not available from this page yet. Use the existing sign-out control and contact the platform administrator for account corrections." items={[
{title:"Profile information",description:"Review the name and account details associated with your sign-in.",status:"Read-only"},
{title:"Account security",description:"Use a unique password and never share account credentials. Additional session controls are planned.",status:"Guidance"},
{title:"Notifications",description:"Notification preferences will be available when the notification service is implemented.",status:"Planned"},
{title:"Accessibility",description:"The interface supports keyboard focus, readable contrast and reduced-motion preferences.",status:"Available"}
]}/>; }
