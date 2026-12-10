import Link from "next/link";

const domains = [
  { title: "VAPT", detail: "Build foundations in authorized web, API, network, Android, and infrastructure security assessment." },
  { title: "Enterprise Offensive Security", detail: "Understand enterprise identity, operating systems, infrastructure, and cloud security from a controlled lab perspective." },
  { title: "Red Team Operations", detail: "Study adversary simulation concepts, governance, detection validation, and defensive reporting in isolated environments." },
  { title: "AI & LLM Security", detail: "Explore AI system risks, secure design, evaluation, and responsible testing." }
];

export default function HomePage() {
  return <div className="shell">
    <header className="topbar"><div className="brand">EO<span>SP</span></div><div className="nav-actions"><Link className="nav-link" href="/login">Sign in</Link><Link className="primary-button" href="/register">Get started</Link></div></header>
    <main>
      <div className="eyebrow">Learn · Practice · Document</div>
      <h1>Build security skills with structure and purpose.</h1>
      <p className="lead">EOSP is a structured learning platform for cybersecurity foundations, enterprise security, responsible adversary simulation, and AI security. Practice only in systems you own or are explicitly authorized to assess.</p>
      <section className="grid" aria-label="Learning domains">{domains.map((domain) => <article className="card" key={domain.title}><h2>{domain.title}</h2><p>{domain.detail}</p></article>)}</section>
      <aside className="note">Labs are not enabled in this initial release. Practical exercises will be available only through controlled, isolated environments with explicit access controls.</aside>
    </main>
  </div>;
}