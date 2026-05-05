import { useState, useEffect, useRef, useCallback } from 'react';

/* ── Questions definition ────────────────────────────────────────────────── */
const QUESTIONS = [
  {
    id: 'fullName',
    type: 'text',
    label: "First things first — what's your full name?",
    placeholder: 'Type your full name...',
    required: true,
  },
  {
    id: 'email',
    type: 'email',
    label: 'What email address should we reach you at?',
    placeholder: 'you@company.com',
    required: true,
  },
  {
    id: 'company',
    type: 'text',
    label: "What's your company name?",
    placeholder: 'Type your company name...',
    required: true,
  },
  {
    id: 'businessType',
    type: 'choice',
    label: 'What best describes your business?',
    options: ['E-commerce', 'SaaS', 'Local Business', 'Agency', 'Personal Brand', 'Other'],
    required: true,
  },
  {
    id: 'helpWith',
    type: 'choice',
    label: 'What are you looking for help with?',
    options: ['Paid Ads', 'Lead Generation', 'Funnel Optimization', 'Automation & AI Systems', 'Other'],
    required: true,
  },
  {
    id: 'budget',
    type: 'choice',
    label: "What's your monthly marketing budget?",
    options: ['Less than $500', '$500–$1,000', '$1,000–$3,000', '$3,000–$10,000', '$10,000+'],
    required: true,
  },
  {
    id: 'revenue',
    type: 'choice',
    label: "What's your average monthly revenue?",
    options: ['Less than $5,000', '$5,000–$20,000', '$20,000–$50,000', '$50,000+'],
    required: true,
  },
  {
    id: 'challenge',
    type: 'textarea',
    label: "What's your biggest challenge right now?",
    placeholder: "Describe the main obstacle you're facing...",
    required: true,
  },
  {
    id: 'triedSoFar',
    type: 'textarea',
    label: 'What have you tried so far to solve this?',
    placeholder: 'What approaches have you already attempted...',
    required: true,
  },
  {
    id: 'whyNow',
    type: 'textarea',
    label: 'Why are you looking to solve this now?',
    placeholder: "What's driving the urgency...",
    required: true,
  },
  {
    id: 'timeline',
    type: 'choice',
    label: 'How soon are you looking to get started?',
    options: ['Immediately', 'Within 2–4 weeks', '1–2 months', 'Just exploring'],
    required: true,
  },
  {
    id: 'readyToInvest',
    type: 'choice',
    label: "Are you ready to invest in solving this if it's a good fit?",
    options: ['Yes, ready now', 'Maybe, need more info', 'Not sure'],
    required: true,
  },
  {
    id: 'successLooks',
    type: 'textarea',
    label: 'What would success look like in the next 3 months?',
    placeholder: 'Describe your ideal outcome...',
    required: true,
  },
  {
    id: 'anythingElse',
    type: 'textarea',
    label: 'Anything else we should know?',
    placeholder: 'Share anything else that might be relevant...',
    required: false,
  },
];

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/* ── Per-field validation ────────────────────────────────────────────────── */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

function validate(question, rawValue) {
  const val = String(rawValue ?? '').trim();

  if (question.required && !val) {
    return 'This field is required — please enter your answer.';
  }

  // Optional and empty → always fine
  if (!val) return '';

  switch (question.id) {
    case 'fullName':
      if (val.length < 2)        return 'Please enter your full name.';
      if (!/[a-zA-Z]/.test(val)) return 'Please enter a valid name.';
      break;

    case 'email':
      if (!EMAIL_RE.test(val))
        return 'Please enter a valid email address (e.g. you@company.com).';
      break;

    case 'company':
      if (val.length < 2) return 'Please enter your company name.';
      break;

    case 'challenge':
    case 'triedSoFar':
    case 'whyNow':
    case 'successLooks':
      if (val.length < 10)
        return 'Please give a bit more detail (at least 10 characters).';
      break;

    default:
      break;
  }

  return '';
}

/* ── Component ───────────────────────────────────────────────────────────── */
export default function MultiStepForm({ onComplete }) {
  const [step, setStep]       = useState(0);
  const [answers, setAnswers] = useState({});
  const [animKey, setAnimKey] = useState(0);   // forces re-mount → entrance anim
  const [exiting, setExiting] = useState(false);
  const [error, setError]     = useState('');

  const inputRef       = useRef(null);
  const exitingRef     = useRef(false);      // stable ref used inside effects / timeouts
  const selectionLock  = useRef(false);      // prevents double-fire on choice click + key

  const question     = QUESTIONS[step];
  const total        = QUESTIONS.length;
  const progress     = ((step + 1) / total) * 100;
  const isLast       = step === total - 1;
  const currentValue = answers[question.id] ?? '';

  // Keep exitingRef in sync
  useEffect(() => { exitingRef.current = exiting; }, [exiting]);

  // Auto-focus input after entrance animation settles
  useEffect(() => {
    selectionLock.current = false;
    const t = setTimeout(() => inputRef.current?.focus(), 360);
    return () => clearTimeout(t);
  }, [step]);

  /* ── Core transition ───────────────────────────────────────────────────── */
  const transition = useCallback((nextStep, finalAnswers) => {
    setExiting(true);
    exitingRef.current = true;
    setTimeout(() => {
      if (nextStep === null) {
        onComplete(finalAnswers);
        return;
      }
      setStep(nextStep);
      setAnimKey(k => k + 1);
      setExiting(false);
      exitingRef.current = false;
    }, 210);
  }, [onComplete]);

  /* ── Advance (text / textarea) ─────────────────────────────────────────── */
  const advance = useCallback(() => {
    const val = String(answers[question.id] ?? '').trim();
    const err = validate(question, val);
    if (err) {
      setError(err);
      inputRef.current?.focus();
      return;
    }
    setError('');
    transition(isLast ? null : step + 1, answers);
  }, [answers, question, isLast, step, transition]);

  /* ── Retreat ───────────────────────────────────────────────────────────── */
  const retreat = () => {
    if (step === 0 || exitingRef.current) return;
    setError('');
    transition(step - 1, answers);
  };

  /* ── Choice selection ──────────────────────────────────────────────────── */
  const selectChoice = useCallback((option) => {
    if (exitingRef.current || selectionLock.current) return;
    selectionLock.current = true;

    const newAnswers = { ...answers, [question.id]: option };
    setAnswers(newAnswers);
    setError('');

    setTimeout(() => {
      transition(isLast ? null : step + 1, newAnswers);
    }, 360);
  }, [answers, question.id, isLast, step, transition]);

  /* ── Keyboard shortcut for choices (A/B/C…) ───────────────────────────── */
  useEffect(() => {
    if (question.type !== 'choice') return;
    const opts = question.options ?? [];

    const handler = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (exitingRef.current || selectionLock.current) return;
      const idx = e.key.toUpperCase().charCodeAt(0) - 65;
      if (idx >= 0 && idx < opts.length) selectChoice(opts[idx]);
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [question, selectChoice]);

  /* ── Enter / Ctrl+Enter key handling ──────────────────────────────────── */
  const handleKeyDown = (e) => {
    if (question.type === 'textarea') {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        advance();
      }
    } else {
      if (e.key === 'Enter') {
        e.preventDefault();
        advance();
      }
    }
  };

  const hintText = question.type === 'textarea' ? 'Ctrl + Enter ↵' : 'press Enter ↵';

  /* ── Render ────────────────────────────────────────────────────────────── */
  return (
    <div className="tf-container">

      {/* Progress bar */}
      <div className="tf-progress">
        <div className="tf-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Question slide — key forces re-mount on each step → CSS entrance anim */}
      <div
        key={animKey}
        className={`tf-question-area${exiting ? ' tf-exiting' : ''}`}
      >
        <div className="tf-inner">

          {/* Step counter */}
          <div className="tf-num">
            <span className="tf-num-index">{step + 1}</span>
            <span className="tf-num-arrow">→</span>
          </div>

          {/* Question text */}
          <h2 className="tf-label">
            {question.label}
            {!question.required && (
              <span className="tf-optional"> (optional)</span>
            )}
          </h2>

          {/* Text / Email input */}
          {(question.type === 'text' || question.type === 'email') && (
            <input
              ref={inputRef}
              type={question.type}
              className="tf-input"
              value={currentValue}
              placeholder={question.placeholder}
              onChange={e => { setAnswers(a => ({ ...a, [question.id]: e.target.value })); setError(''); }}
              onKeyDown={handleKeyDown}
              autoComplete={question.id === 'email' ? 'email' : 'off'}
              spellCheck={false}
            />
          )}

          {/* Textarea */}
          {question.type === 'textarea' && (
            <textarea
              ref={inputRef}
              className="tf-textarea"
              value={currentValue}
              placeholder={question.placeholder}
              onChange={e => { setAnswers(a => ({ ...a, [question.id]: e.target.value })); setError(''); }}
              onKeyDown={handleKeyDown}
              rows={4}
            />
          )}

          {/* Multiple choice */}
          {question.type === 'choice' && (
            <div className="tf-choices">
              {question.options.map((opt, i) => (
                <button
                  key={opt}
                  className={`tf-choice${currentValue === opt ? ' tf-choice-selected' : ''}`}
                  onClick={() => selectChoice(opt)}
                >
                  <span className="tf-choice-key">{LETTERS[i]}</span>
                  <span className="tf-choice-text">{opt}</span>
                  {currentValue === opt && <span className="tf-choice-check">✓</span>}
                </button>
              ))}
            </div>
          )}

          {/* Validation error */}
          {error && <p className="tf-error">{error}</p>}

          {/* OK button — only for text / textarea; choices auto-advance */}
          {question.type !== 'choice' && (
            <div className="tf-actions">
              <button className="tf-ok-btn" onClick={advance}>
                {isLast ? 'Submit application' : 'OK'}
                {!isLast && <span className="tf-ok-check">✓</span>}
              </button>
              <span className="tf-hint">{hintText}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom nav — up / down arrows + counter */}
      <div className="tf-nav">
        <div className="tf-nav-arrows">
          <button
            className="tf-nav-btn"
            onClick={retreat}
            disabled={step === 0 || exiting}
            aria-label="Previous question"
            title="Previous (Up Arrow)"
          >
            ↑
          </button>
          <button
            className="tf-nav-btn"
            onClick={advance}
            disabled={exiting || question.type === 'choice'}
            aria-label="Next question"
            title="Next (Down Arrow)"
          >
            ↓
          </button>
        </div>
        <span className="tf-counter">{step + 1} / {total}</span>
      </div>

    </div>
  );
}
