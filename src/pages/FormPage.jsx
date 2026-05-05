import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MultiStepForm from '../components/MultiStepForm';
import LoadingSpinner from '../components/LoadingSpinner';

const N8N_WEBHOOK  = import.meta.env.VITE_N8N_WEBHOOK;
const CAL_URL_HIGH = import.meta.env.VITE_CAL_URL_HIGH;
const CAL_URL_MID  = import.meta.env.VITE_CAL_URL_MID;

/* ── Navbar ──────────────────────────────────────────────────────────────── */
function FormNavbar({ state }) {
  const navigate = useNavigate();
  return (
    <nav className="form-navbar">
      <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
        <div className="logo-icon">⚡</div>
        <span className="gradient-text">APEX</span>
      </div>
      <div className="form-steps">
        <span className={`form-step ${state === 'form' ? 'active' : ''}`}>Application</span>
        <span className="form-step-dot active" />
        <span className={`form-step ${state !== 'form' ? 'active' : ''}`}>Results</span>
      </div>
      <button className="btn-ghost" onClick={() => navigate('/')}>← Back to site</button>
    </nav>
  );
}

/* ── Qualified → Cal.com embed (score-aware) ─────────────────────────────── */
function QualifiedState({ answers, score }) {
  const isHigh = score >= 80;
  const calUrl = isHigh ? CAL_URL_HIGH : CAL_URL_MID;
  const src =
    calUrl +
    '?name=' + encodeURIComponent(answers.fullName ?? '') +
    '&email=' + encodeURIComponent(answers.email ?? '') +
    '&embed=true';

  return (
    <div className="qualified-page">
      <div className="qualified-banner">
        <div>
          <h2>{isHigh ? "You're a Strong Fit" : "You're a Good Fit"}</h2>
          <p>
            {isHigh
              ? "Pick a time below — we'll build your custom growth plan on the call."
              : "Book a strategy session below — let's explore how we can help your business grow."}
          </p>
        </div>
        <div className="qualified-badges">
          <span className="q-badge">✦ Free strategy call</span>
          <span className="q-badge">✦ No obligation</span>
          <span className="q-badge">✦ Senior strategist</span>
        </div>
      </div>

      <div className="calendly-trust-row">
        <span className="calendly-trust-item">Secure booking</span>
        <span className="calendly-trust-sep">·</span>
        <span className="calendly-trust-item">Instant confirmation</span>
        <span className="calendly-trust-sep">·</span>
        <span className="calendly-trust-item">{isHigh ? '30-min focused session' : 'Strategy session'}</span>
      </div>

      <div className="calendly-wrap">
        <iframe
          src={src}
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          title="Book a Strategy Call"
          style={{ display: 'block', border: 'none' }}
        />
      </div>
    </div>
  );
}

/* ── Booking confirmed (score 80-100) ────────────────────────────────────── */
function BookedState() {
  const navigate = useNavigate();
  return (
    <div className="state-overlay">
      <div className="state-card">
        <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
        <h2>Your call is confirmed!</h2>
        <p>Check your inbox for a calendar invite. A senior APEX strategist will be with you on the call.</p>
        <button className="btn-primary" onClick={() => navigate('/')}>Back to site</button>
      </div>
    </div>
  );
}

/* ── Error state ─────────────────────────────────────────────────────────── */
function ErrorState({ onRetry }) {
  return (
    <div className="state-overlay">
      <div className="state-card">
        <h2>Something went wrong</h2>
        <p>We couldn't process your submission. Please try again or reach out directly.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={onRetry}>Try Again</button>
          <a className="btn-secondary" href="mailto:hello@apexagency.com">Email Us</a>
        </div>
      </div>
    </div>
  );
}

/* ── Main ────────────────────────────────────────────────────────────────── */
export default function FormPage() {
  const navigate = useNavigate();
  // states: 'form' | 'loading' | 'qualified' | 'booked' | 'error'
  const [state, setState]     = useState('form');
  const [answers, setAnswers] = useState({});
  const [score, setScore]     = useState(0);

  // Cal.com booking listener — score 50-79 → video nurture; 80-100 → simple confirmation
  useEffect(() => {
    if (state !== 'qualified') return;
    function handleMessage(e) {
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
        if (data?.type === 'CAL:bookingSuccessfulV2') {
          if (score >= 50 && score < 80) {
            navigate('/video-nurture', { replace: true });
          } else {
            setState('booked');
          }
        }
      } catch (_) {}
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [state, score, navigate]);

  /*
   * Called by MultiStepForm when all 14 questions are answered.
   * POSTs the full answers object to n8n, which returns [{ "lead_score": 0-100 }].
   * n8n must use "Respond to Webhook" node synchronously before the workflow ends.
   */
  const handleFormComplete = async (formAnswers) => {
    setAnswers(formAnswers);
    setState('loading');

    try {
      const res = await fetch(N8N_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formAnswers),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      // n8n returns an array: [{ "lead_score": 85 }]
      const payload = Array.isArray(data) ? data[0] : data;
      const leadScore = typeof payload.lead_score === 'number' ? payload.lead_score
                      : typeof payload.score       === 'number' ? payload.score
                      : 0;

      setScore(leadScore);

      if (leadScore >= 50) {
        setState('qualified');
      } else {
        navigate('/case-study', { replace: true });
      }
    } catch (err) {
      console.error('Webhook error:', err);
      setState('error');
    }
  };

  return (
    <div className="form-page">
      <FormNavbar state={state} />

      {state === 'form' && <MultiStepForm onComplete={handleFormComplete} />}

      {state === 'loading' && (
        <div className="state-overlay">
          <LoadingSpinner />
        </div>
      )}

      {state === 'qualified' && <QualifiedState answers={answers} score={score} />}

      {state === 'booked' && <BookedState />}

      {state === 'error' && (
        <ErrorState onRetry={() => setState('form')} />
      )}

    </div>
  );
}
