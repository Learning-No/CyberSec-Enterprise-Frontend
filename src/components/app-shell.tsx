"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Activity, BookOpen, Bookmark, ClipboardCheck, Clock3, FileCheck2,
  LayoutDashboard, Menu, PanelLeftClose, PanelLeftOpen, Shield, ShieldCheck, Users, X, FlaskConical, Briefcase, Folder, MessageCircle, Settings
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { domains } from "@/content/curriculum";

type NavItem = { label: string; href: string; icon: typeof LayoutDashboard };
type NavGroup = { label: string; items: NavItem[] };

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, token, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  if (!user || !token || pathname === "/" || pathname === "/login" || pathname === "/register") return <>{children}</>;

  const groups: NavGroup[] = [
    { label: "WORKSPACE", items: [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Learning modules", href: "/modules", icon: BookOpen },
      { label: "Security labs", href: "/labs", icon: FlaskConical },
      { label: "Resources", href: "/resources", icon: BookOpen },
      { label: "Portfolio", href: "/portfolio", icon: Folder },
      { label: "Career development", href: "/career", icon: Briefcase },
      { label: "Community", href: "/community", icon: MessageCircle },
      { label: "Settings", href: "/settings", icon: Settings },
      { label: "Assignments", href: "/assignments", icon: ClipboardCheck },
      { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
      { label: "Progress", href: "/progress", icon: Activity },
      { label: "Learning history", href: "/history", icon: Clock3 },
    ]},
    ...(user.role === "instructor" || user.role === "admin" ? [{ label: "INSTRUCTOR", items: [
      { label: "Assignment review", href: "/instructor/assignments", icon: FileCheck2 },
      { label: "Content proposals", href: "/instructor/content-proposals", icon: ShieldCheck },
    ]}] : []),
    ...(user.role === "admin" ? [{ label: "ADMINISTRATION", items: [
      { label: "Platform admin", href: "/admin", icon: Users },
    ]}] : []),
  ];
  const activeDomain = domains.find(domain => pathname === `/domains/${domain.id}`);
  const pageTitle = activeDomain?.title ?? groups.flatMap(group => group.items).find(item => pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href + "/")))?.label ?? "EOSP workspace";

  return <div className={`app-frame ${collapsed ? "sidebar-collapsed" : ""}`}>
    <a className="skip-link" href="#page-content">Skip to main content</a>
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <aside id="main-navigation" className={`app-sidebar ${mobileOpen ? "mobile-visible" : ""}`} aria-label="Main navigation">
      <div className="sidebar-brand-row">
        <Link href="/dashboard" className="sidebar-brand" aria-label="EOSP home"><span className="brand-mark"><Shield size={19} strokeWidth={2.4} /></span><span className="brand-word">EOS<span>P</span><small>SECURITY LEARNING</small></span></Link>
        <button className="sidebar-icon-button mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
        <button className="sidebar-icon-button desktop-collapse" onClick={() => setCollapsed(value => !value)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} title={collapsed ? "Expand sidebar" : "Collapse sidebar"}>{collapsed ? <PanelLeftOpen size={18}/> : <PanelLeftClose size={18}/>}</button>
      </div>
      <div className="sidebar-user"><div className="user-avatar">{user.full_name.trim().charAt(0).toUpperCase()}</div><div className="sidebar-user-copy"><strong>{user.full_name}</strong><span>{user.role} · local demo</span></div></div>
      <nav className="sidebar-nav">{groups.map(group => <section className="nav-group" key={group.label}><p className="nav-group-label">{group.label}</p>{group.items.map(item => {const Icon=item.icon;const active=pathname===item.href||(item.href!=="/dashboard"&&pathname.startsWith(item.href+"/"))||(item.href==="/modules"&&pathname.startsWith("/domains/"));return <Link key={item.href} href={item.href} onClick={()=>setMobileOpen(false)} className={`sidebar-link ${active?"active":""}`} aria-current={active?"page":undefined} title={collapsed?item.label:undefined}><Icon size={18} strokeWidth={1.9}/><span>{item.label}</span></Link>;})}</section>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-safety"><ShieldCheck size={17}/><span>Authorized, controlled learning only.</span></div><Link href="/" className="sidebar-home-link">Public EOSP homepage</Link></div>
    </aside>
    <div className="app-main">
      <header className="app-topbar"><div className="topbar-left"><button className="sidebar-icon-button mobile-menu-button" onClick={()=>setMobileOpen(true)} aria-label="Open navigation" aria-controls="main-navigation" aria-expanded={mobileOpen}><Menu size={20}/></button><div><div className="topbar-kicker">ENTERPRISE OFFENSIVE SECURITY PROGRAM</div><div className="topbar-page-title">{pageTitle}</div></div></div>
        <div className="topbar-right"><span className="completion-pill">LOCAL DEMO</span><span className="topbar-role">{user.role}</span><button className="topbar-signout" onClick={signOut}>Sign out</button></div>
      </header>
      <div className="demo-banner" role="status"><strong>Standalone preview</strong><span>Interactions and progress are saved in this browser only. No backend or server is connected.</span></div>
      <div id="page-content" className="app-content" tabIndex={-1}>{children}</div>
    </div>
  </div>;
}
