import Link from "next/link";
import { ArrowRight, BrainCircuit, BookOpen, Network, ShieldCheck, TerminalSquare, Code2, LockKeyhole } from "lucide-react";
import { domains } from "@/content/curriculum";

const icons = [ShieldCheck, BookOpen, Network, TerminalSquare, BrainCircuit];

export default function HomePage() {
  return <div className="public-shell hackversity-inspired">
    <header className="public-nav">
      <Link href="/" className="public-brand"><span className="brand-mark"><TerminalSquare size={20}/></span><span>EOSP<span className="brand-dot">.</span><small>SECURITY LEARNING ENVIRONMENT</small></span></Link>
      <nav className="public-nav-actions" aria-label="Main navigation">
        <Link className="public-nav-link" href="/modules">Curriculum</Link>
        <Link className="public-nav-link" href="/labs">Learning labs</Link>
        <Link className="primary-button" href="/modules">Start learning <ArrowRight size={15}/></Link>
      </nav>
    </header>

    <main className="hack-main">
      <section className="hack-hero">
        <div className="hack-hero-copy">
          <div className="hack-kicker"><span className="pulse-dot"/> OPEN LEARNING ENVIRONMENT <span className="hack-kicker-sep">/</span> EOSP v1.0</div>
          <h1>Learn security.<br/><span>Think like a defender.</span></h1>
          <p className="hack-lead">A structured cybersecurity learning program covering vulnerability assessment, enterprise security, governed simulation and AI security. Build practical understanding, one learning path at a time.</p>
          <div className="hack-actions"><Link className="hack-primary" href="/modules">Explore curriculum <ArrowRight size={17}/></Link><Link className="hack-secondary" href="/dashboard">Open workspace</Link></div>
          <div className="hack-proof"><span><LockKeyhole size={14}/> No account required</span><span><ShieldCheck size={14}/> Responsible learning</span><span><Code2 size={14}/> Browser-based preview</span></div>
        </div>
        <div className="hack-terminal" aria-label="Illustrative terminal-style learning preview">
          <div className="hack-terminal-bar"><div className="hack-window-dots"><i/><i/><i/></div><span>eosp@learning: ~/curriculum</span><span className="hack-terminal-status">● READY</span></div>
          <div className="hack-terminal-body">
            <p><span className="term-muted">guest@eosp</span>:<span className="term-path">~</span>$ eosp --status</p>
            <div className="term-output"><span className="term-green">[OK]</span> Learning workspace available</div>
            <div className="term-output"><span className="term-green">[OK]</span> 05 learning domains indexed</div>
            <div className="term-output"><span className="term-green">[OK]</span> 22 curriculum modules loaded</div>
            <div className="term-output"><span className="term-blue">[INFO]</span> Local preview mode enabled</div>
            <p className="term-command"><span className="term-muted">guest@eosp</span>:<span className="term-path">~</span>$ open learning-path <span className="term-cursor">▋</span></p>
            <div className="term-status-line"><span>CURRICULUM</span><strong>READY</strong><span>AUTH</span><strong>NOT REQUIRED</strong></div>
          </div>
        </div>
        <div className="hack-hero-gridline" aria-hidden="true"/>
      </section>

      <section className="hack-metrics" aria-label="Platform overview">
        <div><strong>05</strong><span>Learning domains</span></div>
        <div><strong>22</strong><span>Structured modules</span></div>
        <div><strong>01</strong><span>Guided learning journey</span></div>
        <div><strong>FREE</strong><span>Open access preview</span></div>
      </section>

      <section className="hack-domains" aria-labelledby="hack-domains-title">
        <div className="hack-section-heading"><div><div className="hack-kicker">01 / LEARNING PATHS</div><h2 id="hack-domains-title">Five domains.<br/><span>One skill journey.</span></h2></div><p>Choose a focused path. Each domain opens in its own workspace, with only its modules and learning objectives.</p></div>
        <div className="hack-domain-grid">
          {domains.map((domain,index)=>{const Icon=icons[index]??BookOpen;return <Link href={`/domains/${domain.id}`} className="hack-domain-card" key={domain.id}>
            <div className="hack-domain-top"><span>{String(index+1).padStart(2,"0")} / PATH</span><Icon size={20}/></div>
            <h3>{domain.title}</h3><p>{domain.description}</p>
            <div className="hack-domain-bottom"><span>{domain.moduleIds.length} MODULES</span><span>Explore path <ArrowRight size={15}/></span></div>
          </Link>;})}
        </div>
      </section>

      <section className="hack-method">
        <div><div className="hack-kicker">02 / HOW TO LEARN</div><h2>Understand it.<br/><span>Document it. Improve it.</span></h2></div>
        <div className="hack-method-steps">
          <article><b>01</b><div><strong>Choose a domain</strong><p>Start with the foundation that matches your learning goal.</p></div></article>
          <article><b>02</b><div><strong>Study each module</strong><p>Work through objectives, concepts, review points and safe activities.</p></div></article>
          <article><b>03</b><div><strong>Check your understanding</strong><p>Use the knowledge checks and keep track of your learning locally.</p></div></article>
        </div>
      </section>
    </main>
    <footer className="hack-footer"><span>© {new Date().getFullYear()} EOSP <i>·</i> ENTERPRISE OFFENSIVE SECURITY PROGRAM</span><span>Learn responsibly. Practice with authorization.</span></footer>
  </div>;
}
