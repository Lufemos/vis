import Link from "next/link";

import { Brand } from "@/components/brand";
import { SiteHeader } from "@/components/site-header";

const modules = [
  {
    code: "01",
    title: "Expenditure intelligence",
    body: "Turn fragmented medicine flows into one auditable view of spend, variation and financial exposure.",
    accent: "mint",
  },
  {
    code: "02",
    title: "Access & reimbursement",
    body: "Follow authorization, CSE negotiation, registry and formulary milestones with explicit provenance.",
    accent: "lime",
  },
  {
    code: "03",
    title: "Supply continuity",
    body: "Connect national shortages, quality measures and local stock signals before care is disrupted.",
    accent: "blue",
  },
  {
    code: "04",
    title: "Operational efficiency",
    body: "Expose avoidable waste, dose-rounding opportunities and preparation performance across hospital pharmacies.",
    accent: "sand",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="m4.5 10.5 3.3 3.3 7.7-8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main>
      <SiteHeader />

      <section className="hero">
        <div className="hero__grid" aria-hidden="true" />
        <div className="shell hero__inner">
          <div className="hero__copy">
            <div className="eyebrow">
              <span className="eyebrow__dot" />
              Pharmaceutical governance, made actionable
            </div>
            <h1>
              See the pressure.
              <br />
              <em>Steer the outcome.</em>
            </h1>
            <p className="hero__lead">
              VIS gives hospital pharmacies and health-system leaders one trusted view of
              expenditure, access, supply risk and operational waste.
            </p>
            <div className="hero__actions">
              <Link className="button button--lime" href="/auth/sign-up">
                Start the prototype <ArrowIcon />
              </Link>
              <a className="button button--ghost" href="#platform">
                Explore the platform
              </a>
            </div>
            <div className="hero__assurance">
              <span><CheckIcon /> Auditable by design</span>
              <span><CheckIcon /> Built for Italian governance</span>
            </div>
          </div>

          <div className="hero-dashboard" aria-label="Prototype dashboard preview">
            <div className="hero-dashboard__topline">
              <div>
                <span className="status-dot" />
                Governance overview
              </div>
              <span>Prototype</span>
            </div>
            <div className="hero-dashboard__headline">
              <div>
                <small>Monitored expenditure</small>
                <strong>€ 244.3M</strong>
                <span className="trend trend--up">↗ 4.8% vs plan</span>
              </div>
              <div className="mini-ring">
                <span>72%</span>
                <small>classified</small>
              </div>
            </div>
            <div className="chart-card">
              <div className="chart-card__labels">
                <span>Monthly pressure</span>
                <span>Plan&nbsp;&nbsp; Actual</span>
              </div>
              <svg className="line-chart" viewBox="0 0 520 130" role="img" aria-label="Illustrative expenditure trend">
                <defs>
                  <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#d7f65f" stopOpacity=".28" />
                    <stop offset="1" stopColor="#d7f65f" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="line-chart__grid" d="M0 25h520M0 65h520M0 105h520" />
                <path className="line-chart__plan" d="M0 94C65 87 94 81 140 82s83-23 128-18 74 14 114 4 84-17 138-10" />
                <path className="line-chart__area" d="M0 98C60 94 94 83 140 88s83-37 128-31 75 25 114 9 86-32 138-35v99H0Z" />
                <path className="line-chart__actual" d="M0 98C60 94 94 83 140 88s83-37 128-31 75 25 114 9 86-32 138-35" />
                <circle cx="520" cy="31" r="4" />
              </svg>
              <div className="chart-card__months"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
            </div>
            <div className="signal-row">
              <div className="signal-card signal-card--warning">
                <span className="signal-card__icon">!</span>
                <div><small>Supply risk</small><strong>12 active alerts</strong></div>
                <span>Review</span>
              </div>
              <div className="signal-card">
                <span className="signal-card__icon">✓</span>
                <div><small>Data quality</small><strong>98.4% reconciled</strong></div>
                <span>Stable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="source-strip" aria-label="Designed around authoritative health data">
        <div className="shell source-strip__inner">
          <span>Designed around authoritative sources</span>
          <div><strong>AIFA</strong><i /> <strong>EMA</strong><i /> <strong>SSN</strong><i /> <strong>REGIONI</strong></div>
        </div>
      </section>

      <section className="section section--light" id="governance">
        <div className="shell">
          <div className="section-heading section-heading--split">
            <div>
              <span className="kicker">A common operating picture</span>
              <h2>From fragmented signals to accountable decisions.</h2>
            </div>
            <p>
              The evidence exists across regulatory, regional and hospital systems. VIS makes
              provenance visible and turns each signal into a governed action.
            </p>
          </div>
          <div className="decision-flow">
            <article>
              <span className="decision-flow__number">01</span>
              <div className="decision-flow__icon">◎</div>
              <h3>Observe</h3>
              <p>Bring expenditure, product, access and supply signals into one current view.</p>
            </article>
            <span className="decision-flow__arrow">→</span>
            <article>
              <span className="decision-flow__number">02</span>
              <div className="decision-flow__icon">⌁</div>
              <h3>Understand</h3>
              <p>Explain pressure with normalized medicines, traceable sources and clear confidence.</p>
            </article>
            <span className="decision-flow__arrow">→</span>
            <article>
              <span className="decision-flow__number">03</span>
              <div className="decision-flow__icon">↗</div>
              <h3>Act</h3>
              <p>Prioritize interventions, assign ownership and measure the financial outcome.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--ink" id="platform">
        <div className="shell">
          <div className="section-heading section-heading--on-dark">
            <span className="kicker kicker--lime">The VIS platform</span>
            <h2>One compass. Four critical views.</h2>
            <p>Start with shared evidence, then add operational integrations as the network grows.</p>
          </div>
          <div className="module-grid">
            {modules.map((module) => (
              <article className={`module-card module-card--${module.accent}`} key={module.code}>
                <div className="module-card__top"><span>{module.code}</span><i /></div>
                <h3>{module.title}</h3>
                <p>{module.body}</p>
                <span className="module-card__link">View capability <ArrowIcon /></span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--security" id="security">
        <div className="shell security-grid">
          <div className="security-visual" aria-hidden="true">
            <div className="security-orbit security-orbit--one" />
            <div className="security-orbit security-orbit--two" />
            <div className="security-core">
              <span>VIS</span>
              <small>governed</small>
            </div>
            <span className="security-node security-node--one">AIC</span>
            <span className="security-node security-node--two">RLS</span>
            <span className="security-node security-node--three">EU</span>
          </div>
          <div className="security-copy">
            <span className="kicker">Trust is infrastructure</span>
            <h2>Built to know where every number comes from.</h2>
            <p>
              VIS keeps direct evidence, derived metrics and institution-supplied data distinct—so
              every decision can be reviewed, reproduced and improved.
            </p>
            <ul className="check-list">
              <li><CheckIcon /><span><strong>Source-level provenance</strong><small>Raw values and transformations remain visible.</small></span></li>
              <li><CheckIcon /><span><strong>Role-based access</strong><small>Users see only the organizations and data they are authorized to use.</small></span></li>
              <li><CheckIcon /><span><strong>EU-oriented architecture</strong><small>Designed for European hosting and privacy controls.</small></span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="shell cta-card">
          <div>
            <span className="kicker kicker--lime">The first iteration starts here</span>
            <h2>Give pharmaceutical governance a shared direction.</h2>
          </div>
          <Link className="button button--lime" href="/auth/sign-up">
            Create your workspace <ArrowIcon />
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell site-footer__inner">
          <Brand inverse />
          <p>An Eurekene prototype for responsible pharmaceutical governance.</p>
          <div><Link href="/auth/sign-in">Sign in</Link><span>© 2026 VIS</span></div>
        </div>
      </footer>
    </main>
  );
}
