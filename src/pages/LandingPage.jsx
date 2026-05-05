import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/* ── Navbar ──────────────────────────────────────────────────────────────── */
function Navbar({ onApply }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-logo">
        <div className="logo-icon">⚡</div>
        <span className="gradient-text">APEX</span>
      </div>
      <ul className="nav-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#results">Results</a></li>
        <li><a href="#process">Process</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
      </ul>
      <div className="nav-right">
        <button className="btn-ghost" onClick={() => document.getElementById('results').scrollIntoView({ behavior: 'smooth' })}>
          See results
        </button>
        <button className="btn-primary" onClick={onApply}>
          Apply Now →
        </button>
      </div>
    </nav>
  );
}

/* ── Ticker ──────────────────────────────────────────────────────────────── */
const TICKER_BRANDS = [
  'Shopify Brands', 'DTC E-Commerce', 'SaaS Companies', 'Lead Gen',
  'B2B Brands', 'Info Products', 'Subscription Boxes', 'Mobile Apps',
  'Shopify Brands', 'DTC E-Commerce', 'SaaS Companies', 'Lead Gen',
  'B2B Brands', 'Info Products', 'Subscription Boxes', 'Mobile Apps',
];

/* ── Stats data ──────────────────────────────────────────────────────────── */
const STATS = [
  { number: '$480M+', label: 'Revenue Generated', sub: 'Across all client accounts', color: 'var(--blue-bright)' },
  { number: '4.8×',   label: 'Average ROAS',       sub: 'Across Meta & Google',     color: 'var(--purple)' },
  { number: '120+',   label: 'Active Clients',     sub: '8-figure DTC brands',      color: 'var(--cyan)' },
  { number: '94%',    label: 'Client Retention',   sub: 'Over 24-month period',     color: 'var(--gold)' },
];

/* ── Services data ───────────────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: 'PS',
    iconBg: 'rgba(59,130,246,0.12)',
    title: 'Paid Social',
    desc: 'Full-funnel Meta & TikTok advertising that scales spend without sacrificing ROAS. We manage creative testing, audience strategy, and bid optimization.',
    tags: ['Meta Ads', 'TikTok Ads', 'Creative Testing', 'Retargeting'],
  },
  {
    icon: 'SEM',
    iconBg: 'rgba(139,92,246,0.12)',
    title: 'Paid Search',
    desc: 'Dominate Google & Bing with intent-based campaigns. From shopping feeds to brand protection, we capture high-intent buyers at every stage.',
    tags: ['Google Ads', 'Bing Ads', 'Shopping', 'Performance Max'],
  },
  {
    icon: 'CR',
    iconBg: 'rgba(245,158,11,0.12)',
    title: 'Creative Strategy',
    desc: 'Data-driven creative that stops the scroll. Our team builds winning ad concepts grounded in customer psychology and competitive research.',
    tags: ['Ad Creative', 'UGC Strategy', 'Copy', 'A/B Testing'],
  },
  {
    icon: 'AN',
    iconBg: 'rgba(16,185,129,0.12)',
    title: 'Analytics & Tracking',
    desc: 'First-party data infrastructure, server-side tracking, and custom dashboards. Know exactly which spend is driving revenue.',
    tags: ['Server-Side', 'GA4', 'Attribution', 'Dashboards'],
  },
  {
    icon: 'CRO',
    iconBg: 'rgba(6,182,212,0.12)',
    title: 'CRO & Landing Pages',
    desc: 'Conversion rate optimization backed by heatmaps, session recordings, and rapid experimentation to maximize every dollar spent.',
    tags: ['Landing Pages', 'A/B Testing', 'Heatmaps', 'Copy'],
  },
  {
    icon: 'GS',
    iconBg: 'rgba(244,114,182,0.12)',
    title: 'Growth Strategy',
    desc: 'Quarterly roadmapping sessions, channel expansion planning, and full-funnel strategy reviews with your dedicated growth team.',
    tags: ['Roadmapping', 'Forecasting', 'Consulting', 'OKRs'],
  },
];

/* ── Process data ────────────────────────────────────────────────────────── */
const PROCESS = [
  {
    num: '01',
    title: 'Audit & Strategy',
    desc: 'We dissect your current accounts, identify waste, and build a custom growth plan in 5 business days.',
  },
  {
    num: '02',
    title: 'Launch & Test',
    desc: 'We deploy the strategy, launch creative variants, and gather data in the first 30 days.',
  },
  {
    num: '03',
    title: 'Scale & Optimize',
    desc: 'Winners get scaled, losers get cut. Weekly iterations compounding your ROAS every month.',
  },
  {
    num: '04',
    title: 'Report & Grow',
    desc: 'Weekly reports, monthly strategy calls, and transparent access to your live dashboards.',
  },
];

/* ── Case Studies ────────────────────────────────────────────────────────── */
const CASES = [
  {
    logo: '🛒', logoColor: 'rgba(59,130,246,0.15)',
    name: 'NovaBrands',
    industry: 'DTC E-Commerce',
    period: '90 Days',
    metrics: [
      { value: '6.2×', label: 'ROAS' },
      { value: '+312%', label: 'Revenue' },
      { value: '-41%', label: 'CPA' },
    ],
    story: 'Took NovaBrands from $80K/mo to $330K/mo in ad spend while improving ROAS from 2.1× to 6.2×. The key was rebuilding their creative testing infrastructure and consolidating fragmented campaigns.',
    color: 'var(--blue-bright)',
  },
  {
    logo: '🏋️', logoColor: 'rgba(139,92,246,0.15)',
    name: 'IronEdge',
    industry: 'Fitness Supplements',
    period: '6 Months',
    metrics: [
      { value: '4.8×', label: 'ROAS' },
      { value: '$2.1M', label: 'Revenue' },
      { value: '220%', label: 'Growth' },
    ],
    story: 'Scaled IronEdge from a $40K/mo Meta budget to $280K/mo while maintaining a 4.8× blended ROAS. Server-side tracking revealed a 38% under-attribution issue that unlocked smarter bidding.',
    color: 'var(--purple)',
  },
  {
    logo: '💻', logoColor: 'rgba(6,182,212,0.15)',
    name: 'CloudDesk',
    industry: 'B2B SaaS',
    period: '4 Months',
    metrics: [
      { value: '$180', label: 'CAC' },
      { value: '3.2×', label: 'LTV:CAC' },
      { value: '+178%', label: 'SQLs' },
    ],
    story: 'Rebuilt CloudDesk\'s entire demand gen engine across Google and LinkedIn. MQL-to-SQL rate improved from 14% to 31% through better audience targeting and intent-based landing pages.',
    color: 'var(--cyan)',
  },
];

/* ── Testimonials data ───────────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    text: '"APEX took us from burning cash on ads to finally having a system that prints money. 6.2× ROAS after years of struggling with agencies that just moved money around. These people actually understand performance."',
    name: 'Marcus Reid',
    title: 'CEO, NovaBrands',
    avatar: 'MR',
    avatarColor: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  },
  {
    text: '"The transparency alone is worth it. I see every metric in real time. But the results are what keep me here — we\'ve scaled 4× this year and the ROAS has only gotten better. Genuinely rare."',
    name: 'Priya Nair',
    title: 'CMO, IronEdge',
    avatar: 'PN',
    avatarColor: 'linear-gradient(135deg, #8b5cf6, #f472b6)',
  },
  {
    text: '"We went through four agencies in two years. APEX is different — they think like growth operators, not media buyers. They caught a massive tracking gap in week one that no one else had noticed."',
    name: 'Daniel Torres',
    title: 'Founder, CloudDesk',
    avatar: 'DT',
    avatarColor: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
  },
];

/* ── Main Component ──────────────────────────────────────────────────────── */
export default function LandingPage() {
  const navigate = useNavigate();
  const handleApply = () => navigate('/apply');

  return (
    <div>
      <Navbar onApply={handleApply} />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-grid" />
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
          <div className="hero-orb hero-orb-3" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot" />
            Now accepting Q2 clients — limited spots
          </div>
          <h1>
            <span className="block gradient-text">We Scale</span>
            <span className="block">Revenue, Not</span>
            <span className="block gradient-text">Just Ad Spend.</span>
          </h1>
          <p className="hero-sub">
            APEX is the performance marketing agency behind some of the fastest-growing
            DTC and B2B brands online. We don't guess — we engineer growth.
          </p>
          <div className="hero-ctas">
            <button className="btn-primary btn-primary-lg" onClick={handleApply}>
              Apply for a Free Audit →
            </button>
            <a href="#results" className="btn-secondary btn-primary-lg">
              See Client Results
            </a>
          </div>
          <div className="hero-social-proof">
            <div className="proof-item">
              <span className="check">✓</span>
              <span>No long-term contracts</span>
            </div>
            <div className="proof-divider" />
            <div className="proof-item">
              <span className="check">✓</span>
              <span>Results in 30 days or we work free</span>
            </div>
            <div className="proof-divider" />
            <div className="proof-item">
              <span className="check">✓</span>
              <span>Dedicated senior team</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ticker ───────────────────────────────────────────────────────── */}
      <div className="ticker-section">
        <span className="ticker-label">Trusted by</span>
        <div className="ticker-track">
          {TICKER_BRANDS.map((b, i) => (
            <span key={i} className="ticker-item">{b}</span>
          ))}
        </div>
      </div>

      {/* ── Stats ────────────────────────────────────────────────────────── */}
      <section className="stats-section" id="results">
        <div style={{ textAlign: 'center', marginBottom: '52px' }}>
          <div className="section-label">Proven Results</div>
          <h2 className="section-title">
            Numbers that{' '}
            <span className="gradient-text">speak for themselves</span>
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Every metric below is auditable. We share actual account data with qualified prospects.
          </p>
        </div>
        <div className="stats-grid">
          {STATS.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-number" style={{ color: s.color }}>{s.number}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────────────── */}
      <section className="services-section" id="services">
        <div className="services-header">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">
            Full-stack performance,<br />
            <span className="gradient-text">zero guesswork</span>
          </h2>
          <p className="section-sub">
            Every service is designed to drive revenue — not just impressions.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="service-card" key={s.title}>
              <div className="service-icon" style={{ background: s.iconBg }}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-tags">
                {s.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────── */}
      <section className="process-section" id="process">
        <div style={{ textAlign: 'center' }}>
          <div className="section-label">How It Works</div>
          <h2 className="section-title">
            From audit to{' '}
            <span className="gradient-text">profitable scale</span>
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            A repeatable system built on data, not hope.
          </p>
        </div>
        <div className="process-grid">
          <div className="process-connector" />
          {PROCESS.map((p) => (
            <div className="process-step" key={p.num}>
              <div className="step-number">{p.num}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Case Studies ─────────────────────────────────────────────────── */}
      <section className="cases-section">
        <div className="section-label">Case Studies</div>
        <h2 className="section-title">
          Real brands,{' '}
          <span className="gradient-text">real results</span>
        </h2>
        <div className="cases-grid">
          {CASES.map((c) => (
            <div className="case-card" key={c.name}>
              <div className="case-header">
                <div className="case-logo">
                  <div className="case-logo-icon" style={{ background: c.logoColor }}>{c.logo}</div>
                  <div>
                    <div className="case-logo-text">{c.name}</div>
                    <div className="case-logo-industry">{c.industry}</div>
                  </div>
                </div>
                <span className="case-period">{c.period}</span>
              </div>
              <div className="case-metrics">
                {c.metrics.map((m) => (
                  <div className="case-metric" key={m.label}>
                    <div className="case-metric-value" style={{ color: c.color }}>{m.value}</div>
                    <div className="case-metric-label">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="case-body">
                <p>{c.story}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="testimonials-section" id="testimonials">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-label">Client Stories</div>
          <h2 className="section-title">
            Don't take our word{' '}
            <span className="gradient-text">for it</span>
          </h2>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <span key={i} className="star">★</span>)}
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div
                  className="author-avatar"
                  style={{ background: t.avatarColor }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-title">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Eligibility ──────────────────────────────────────────────────── */}
      <section className="eligibility-section">
        <div className="eligibility-box">
          <div className="eligibility-col" style={{ flex: 1 }}>
            <h3><span style={{ color: 'var(--green)' }}>✓</span> Who we work with</h3>
            <ul className="eligibility-list">
              <li><span className="icon">✓</span> $50K+ monthly ad spend</li>
              <li><span className="icon">✓</span> Proven product with existing sales</li>
              <li><span className="icon">✓</span> Ready to scale in the next 30 days</li>
              <li><span className="icon">✓</span> DTC, SaaS, Lead Gen, or Info products</li>
              <li><span className="icon">✓</span> Decision-maker available to onboard</li>
            </ul>
          </div>
          <div style={{ width: '1px', background: 'var(--border)', flexShrink: 0 }} />
          <div className="eligibility-col" style={{ flex: 1 }}>
            <h3><span style={{ color: 'var(--red)' }}>✕</span> Not the right fit if…</h3>
            <ul className="eligibility-list">
              <li><span className="icon" style={{ opacity: 0.5 }}>✕</span> You're looking for a cheap solution</li>
              <li><span className="icon" style={{ opacity: 0.5 }}>✕</span> No existing product-market fit</li>
              <li><span className="icon" style={{ opacity: 0.5 }}>✕</span> Can't commit to a 90-day roadmap</li>
              <li><span className="icon" style={{ opacity: 0.5 }}>✕</span> Under $50K/mo in current revenue</li>
              <li><span className="icon" style={{ opacity: 0.5 }}>✕</span> Looking for a "set and forget" agency</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="cta-bg">
          <div className="cta-orb cta-orb-1" />
          <div className="cta-orb cta-orb-2" />
        </div>
        <div className="cta-content">
          <div className="section-label" style={{ justifyContent: 'center' }}>Limited Availability</div>
          <h2>
            Ready to stop leaving{' '}
            <span className="gradient-text">revenue on the table?</span>
          </h2>
          <p>
            We take on a maximum of 5 new clients per quarter. If you're reading this,
            spots are still open. Fill out the application — takes 4 minutes.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary btn-primary-lg" onClick={handleApply}>
              Apply for Free Audit →
            </button>
          </div>
          <p className="cta-note">
            <span>Free strategy call</span> · No obligation · Results or we work free
          </p>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <div className="logo-icon">⚡</div>
              <span className="gradient-text">APEX</span>
            </div>
            <p>Performance marketing that scales revenue, not just ad spend. Built for 8-figure ambitions.</p>
          </div>
          <div className="footer-links-group">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Paid Social</a></li>
              <li><a href="#services">Paid Search</a></li>
              <li><a href="#services">Creative Strategy</a></li>
              <li><a href="#services">Analytics</a></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Company</h4>
            <ul>
              <li><a href="#results">Case Studies</a></li>
              <li><a href="#process">How It Works</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="/apply">Apply Now</a></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@apexagency.com">hello@apexagency.com</a></li>
              <li><a href="#apply">Book a Call</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 APEX Performance Marketing. All rights reserved.</span>
          <span>Privacy Policy · Terms of Service</span>
        </div>
      </footer>
    </div>
  );
}
