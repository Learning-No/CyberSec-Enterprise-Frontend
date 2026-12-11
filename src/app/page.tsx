import Link from "next/link";
import { ArrowRight, BrainCircuit, Network, Shield, ShieldCheck, TerminalSquare, BookOpen } from "lucide-react";

const domains = [
  { number: "01", title: "Vulnerability Assessment & Penetration Testing", short: "VAPT", detail: "Build a strong foundation in authorized web, API, network and infrastructure security review.", icon: ShieldCheck },
  { number: "02", title: "Advanced Penetration Testing", short: "ADVANCED VAPT", detail: "Study specialist web, API, network, Android and infrastructure assessment methodology.", icon: BookOpen },
  { number: "03", title: "Enterprise Offensive Security", short: "ENTERPRISE", detail: "Understand identity, operating systems, enterprise infrastructure and cloud security.", icon: Network },
  { number: "04", title: "Red Team Operations", short: "RED TEAM", detail: "Study governed simulation, detection validation, scope management and professional reporting.", icon: TerminalSquare },
  { number: "05", title: "AI & LLM Security", short: "AI SECURITY", detail: "Explore secure AI design, model evaluation, data boundaries and responsible testing.", icon: BrainCircuit },
];

export default function HomePage() {
  return <div className="public-shell">
    <header className="public-nav">
      <Link href="/" className="public-brand"><span className="brand-mark"><Shield size={19}/></span><span>EOS<em>P</em></span></Link>
      <nav className="public-nav-actions" aria-label="Public navigation">
        <Link className="public-nav-link" href="/login">Sign in</Link>
        <Link className="primary-button" href="/register">Create account <ArrowRight size={15}/></Link>
      </nav>
    </header>

    <main>
      <section className="public-hero">
        <div className="public-hero-grid">
          <div>
            <div className="public-kicker"><span/> STRUCTURED CYBERSECURITY LEARNING</div>
            <h1>Build security skills with <span>structure and purpose.</span></h1>
            <p className="public-hero-copy">A guided learning environment for cybersecurity foundations, enterprise security, responsible adversary simulation and AI security. Learn the concepts, document your work and build professional habits.</p>
            <div className="public-hero-actions">
              <Link className="primary-button" href="/register">Start learning <ArrowRight size={16}/></Link>
              <Link className="public-secondary" href="/login">Continue to workspace</Link>
            </div>
            <div className="public-trust"><ShieldCheck size={16}/> Practice only in systems you own or are explicitly authorized to assess.</div>
          </div>
          <div className="public-visual" aria-label="Illustration of the EOSP learning workspace">
            <div className="visual-top"><strong>EOSP / LEARNING OVERVIEW</strong><span className="visual-status">● SYSTEM READY</span></div>
            <div className="visual-grid">
              <div className="visual-tile"><ShieldCheck size={20}/><strong>VAPT foundations</strong><span>Structured learning path</span></div>
              <div className="visual-tile"><BookOpen size={20}/><strong>Advanced penetration testing</strong><span>Specialist assessment pathway</span></div>
              <div className="visual-tile"><Network size={20}/><strong>Enterprise security</strong><span>Core security concepts</span></div>
              <div className="visual-tile"><TerminalSquare size={20}/><strong>Governed simulation</strong><span>Authorized lab principles</span></div>
              <div className="visual-tile"><BrainCircuit size={20}/><strong>AI security</strong><span>Responsible evaluation</span></div>
            </div>
            <div style={{marginTop:18,color:"#9eb2ca",fontSize:11}}>Learning journey</div>
            <div className="visual-progress"><span/></div>
          </div>
        </div>
      </section>

      <section className="public-section" aria-labelledby="domains-heading">
        <div className="public-section-heading">
          <div className="eyebrow">THE LEARNING FRAMEWORK</div>
          <h2 id="domains-heading">Five domains. One structured journey.</h2>
          <p>Move through a progressive curriculum designed around clear learning objectives, safe practice boundaries and evidence-based reporting.</p>
        </div>
        <div className="public-domain-grid">
          {domains.map((domain) => {
            const Icon = domain.icon;
            return <article className="public-domain-card" key={domain.number}>
              <div className="public-domain-number">{domain.number} / {domain.short}</div>
              <Icon size={22} style={{color:"#77adff",marginTop:18}}/>
              <h3>{domain.title}</h3>
              <p>{domain.detail}</p>
            </article>;
          })}
        </div>
      </section>
    </main>

    <footer className="public-footer">
      <span>© {new Date().getFullYear()} EOSP · Enterprise Offensive Security Program</span>
      <span>Learn responsibly. Practice with authorization. Document clearly.</span>
    </footer>
  </div>;
}