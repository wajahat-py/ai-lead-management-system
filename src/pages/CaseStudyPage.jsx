import { useNavigate } from 'react-router-dom';

export default function CaseStudyPage() {
  const navigate = useNavigate();

  return (
    <div className="cs-page">
      <nav className="form-navbar">
        <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">⚡</div>
          <span className="gradient-text">APEX</span>
        </div>
        <button className="btn-ghost" onClick={() => navigate('/')}>← Back to site</button>
      </nav>

      <div className="cs-simple-wrap">
        <p className="cs-simple-msg">
          We're not a good fit at this point. Here's a valuable case study to help
          you achieve profitable, scalable growth on your own terms.
        </p>

        <article className="cs-card" style={{ maxWidth: 480 }}>
          <div className="cs-card-header">
            <div>
              <div className="cs-client-name">NovaBrands</div>
              <div className="cs-industry">DTC E-Commerce</div>
            </div>
            <span className="cs-tag" style={{ borderColor: 'var(--blue)', color: 'var(--blue)' }}>
              Paid Social
            </span>
          </div>

          <div className="cs-metrics">
            <div className="cs-metric">
              <div className="cs-metric-value">6.2×</div>
              <div className="cs-metric-label">ROAS</div>
            </div>
            <div className="cs-metric">
              <div className="cs-metric-value">+312%</div>
              <div className="cs-metric-label">Revenue growth</div>
            </div>
            <div className="cs-metric">
              <div className="cs-metric-value">90 days</div>
              <div className="cs-metric-label">Time to results</div>
            </div>
          </div>

          <div className="cs-insight">
            <span className="cs-insight-label">The unlock</span>
            <p>We rebuilt their creative testing pipeline and isolated winning angles by audience segment — eliminating $18k/mo in wasted spend on day one.</p>
          </div>
        </article>

      </div>

      <footer className="cs-footer">
        <p className="cs-footer-copy">© 2025 APEX Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
