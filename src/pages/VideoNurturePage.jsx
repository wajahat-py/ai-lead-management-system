import { useNavigate } from 'react-router-dom';

const PREP_STEPS = [
  {
    title: 'Pull your ad account numbers',
    body: 'Know your current monthly ad spend, ROAS, and CPA across all platforms. Even rough numbers help us move fast.',
  },
  {
    title: 'Know your revenue range',
    body: 'Monthly revenue (current and target), average order value, and your top 2-3 products or offers.',
  },
  {
    title: 'Define your #1 bottleneck',
    body: "What's the one thing that, if solved, would unlock your next growth stage? Come ready to articulate it clearly.",
  },
  {
    title: 'Bring your biggest question',
    body: "There are no wrong questions. The more honest you are about what isn't working, the more specific our plan will be.",
  },
];

const TESTIMONIALS = [
  {
    name: 'Marcus D.',
    company: 'TrailForge (DTC)',
    quote: "I came into the call skeptical. Left with a 12-page growth plan that our entire team now runs off. We hit 5× ROAS within 60 days.",
  },
  {
    name: 'Rachel T.',
    company: 'Lumis Health (SaaS)',
    quote: "Best 30 minutes I've spent on my business. They immediately spotted three things we were doing wrong that had been costing us $8k/mo.",
  },
];

export default function VideoNurturePage() {
  const navigate = useNavigate();

  return (
    <div className="vn-page">
      {/* Navbar */}
      <nav className="form-navbar">
        <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">⚡</div>
          <span className="gradient-text">APEX</span>
        </div>
        <button className="btn-ghost" onClick={() => navigate('/')}>← Back to site</button>
      </nav>

      {/* Confirmation banner */}
      <section className="vn-confirm">
        <div className="vn-confirm-inner">
          <div className="vn-check-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="vn-confirm-title">Your strategy call is confirmed</h1>
          <p className="vn-confirm-sub">
            Check your inbox — a calendar invite is on its way. While you wait,
            watch the short video below and run through the prep checklist.
            <br />The more prepared you are, the more value you'll walk away with.
          </p>
          <div className="vn-confirm-badges">
            <span className="vn-badge">Invite sent to your email</span>
            <span className="vn-badge">Senior strategist assigned</span>
            <span className="vn-badge">Call is confidential</span>
          </div>
        </div>
      </section>

      {/* Video section */}
      <section className="vn-video-section">
        <div className="vn-container">
          <p className="cs-section-label">Watch before your call</p>
          <h2 className="vn-section-title">While you wait — watch this</h2>
          <p className="vn-section-sub">
            This will get your mind in the right place before we talk. The more
            clarity you have going in, the more value you'll take out of our session.
          </p>

          {/* Swap this src for your own video when ready */}
          <div className="vn-video-wrap">
            <iframe
              src="https://www.youtube.com/embed/I6BpTTlACv4?rel=0"
              title="Alex Hormozi — How to Scale Your Business Fast"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Prep checklist */}
      <section className="vn-prep">
        <div className="vn-container">
          <p className="cs-section-label">Before the call</p>
          <h2 className="vn-section-title">4-step prep checklist</h2>
          <p className="vn-section-sub">
            Clients who come prepared get a 2× more actionable growth plan. Takes 10 minutes.
          </p>
          <div className="vn-prep-grid">
            {PREP_STEPS.map((step, i) => (
              <div key={i} className="vn-prep-card">
                <div className="vn-prep-num">0{i + 1}</div>
                <h3 className="vn-prep-title">{step.title}</h3>
                <p className="vn-prep-body">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="vn-next">
        <div className="vn-container">
          <p className="cs-section-label">The process</p>
          <h2 className="vn-section-title">What happens after the call</h2>
          <div className="vn-timeline">
            <div className="vn-timeline-item">
              <div className="vn-tl-dot vn-tl-dot-active" />
              <div className="vn-tl-content">
                <div className="vn-tl-step">Today</div>
                <div className="vn-tl-title">Call confirmed</div>
                <div className="vn-tl-body">Calendar invite sent. Watch the prep video and complete the checklist above.</div>
              </div>
            </div>
            <div className="vn-timeline-item">
              <div className="vn-tl-dot" />
              <div className="vn-tl-content">
                <div className="vn-tl-step">Your call</div>
                <div className="vn-tl-title">30-minute strategy session</div>
                <div className="vn-tl-body">A senior APEX strategist audits your current setup and builds a live growth plan tailored to your business.</div>
              </div>
            </div>
            <div className="vn-timeline-item">
              <div className="vn-tl-dot" />
              <div className="vn-tl-content">
                <div className="vn-tl-step">Within 24 hours</div>
                <div className="vn-tl-title">Custom growth plan delivered</div>
                <div className="vn-tl-body">We send your personalized plan with specific campaign recommendations, budget allocations, and 90-day milestones.</div>
              </div>
            </div>
            <div className="vn-timeline-item">
              <div className="vn-tl-dot" />
              <div className="vn-tl-content">
                <div className="vn-tl-step">Your decision</div>
                <div className="vn-tl-title">No pressure. No hard sell.</div>
                <div className="vn-tl-body">You decide if we're the right partner. The plan is yours to keep either way.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="vn-testimonials">
        <div className="vn-container">
          <p className="cs-section-label">From people who've been in your seat</p>
          <h2 className="vn-section-title">What founders say after the call</h2>
          <div className="vn-test-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="vn-test-card">
                <div className="vn-test-stars">★★★★★</div>
                <p className="vn-test-quote">"{t.quote}"</p>
                <div className="vn-test-author">
                  <div className="vn-test-name">{t.name}</div>
                  <div className="vn-test-company">{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reschedule note */}
      <section className="vn-reschedule">
        <div className="vn-container vn-reschedule-inner">
          <p>
            Need to reschedule? No problem — use the link in your calendar invite,
            or email us at{' '}
            <a href="mailto:hello@apexagency.com" className="vn-link">
              hello@apexagency.com
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="cs-footer">
        <div className="nav-logo" style={{ justifyContent: 'center', cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div className="logo-icon">⚡</div>
          <span className="gradient-text">APEX</span>
        </div>
        <p className="cs-footer-text">
          Performance marketing for brands serious about scaling.
        </p>
        <p className="cs-footer-copy">© 2025 APEX Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
