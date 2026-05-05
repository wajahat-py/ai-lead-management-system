# APEX — AI-Powered Lead Qualification Funnel

> A full-stack, production-ready lead qualification system that automatically scores inbound leads with AI and routes them into the right sales pipeline — built with React, n8n, and Cal.com.

---

## What This Is

Most agencies waste hours on discovery calls with prospects who will never convert. This system solves that.

A prospect fills out a **14-question conversational form**. The answers are sent to an **n8n automation workflow** where an **AI agent scores the lead (0–100)**. Based on that score, the system instantly routes the prospect to one of three outcomes — no human intervention required.

```
Landing Page → Application Form → n8n Webhook (AI Scoring)
                                          │
              ┌───────────────────────────┼───────────────────────────┐
              │                           │                           │
           Score ≥ 80               Score 50–79                 Score < 50
        "Strong Fit"              "Good Fit"                  "Not a Fit"
     30-min Priority Call      Strategy Session           Case Study Nurture
        (Cal.com)                 (Cal.com)                  (Content)
```

---

## Live Flow

### 1. Landing Page (`/`)
A high-converting agency landing page with animated hero, social proof stats, service cards, case studies, testimonials, and eligibility criteria — all designed to pre-qualify visitors before they even hit the form.

### 2. Application Form (`/apply`)
A Typeform-inspired multi-step form with:
- Smooth slide animations and entrance transitions
- Keyboard shortcuts (letter keys `A/B/C` for choices, `Enter` / `Ctrl+Enter` to advance)
- Real-time field validation with inline error messages
- 14 progressive questions covering budget, revenue, urgency, and intent

### 3. AI Lead Scoring (n8n)
Form answers are `POST`ed to an n8n webhook. The workflow uses an AI agent to analyze the full response and return a `lead_score` between 0 and 100. The scoring evaluates:
- Monthly ad budget & revenue signals
- Urgency and timeline
- Specificity of the challenge described
- Investment readiness

### 4. Smart Routing
| Score | Classification | Outcome |
|-------|---------------|---------|
| 80–100 | Strong Fit | Books a 30-min priority call (Cal.com embed, pre-filled with name & email) |
| 50–79 | Good Fit | Books a strategy session (different Cal.com link) |
| 0–49 | Not a Fit | Redirected to a case study with genuine value |

### 5. Post-Booking Nurture (`/video-nurture`)
Qualified leads who book a call are taken to a nurture page with a preparation checklist, video content, and a timeline of next steps — reducing no-show rates.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Build Tool | Vite 5 |
| Styling | Pure CSS (custom design system, no UI library) |
| Automation | n8n (self-hosted or cloud) |
| AI Scoring | n8n AI Agent node (configurable: OpenAI, Claude, etc.) |
| Booking | Cal.com (iframe embed with URL pre-fill) |
| Deployment | Any static host (Vercel, Netlify, Cloudflare Pages) |

---

## Project Structure

```
src/
├── App.jsx                    # Router — 4 routes
├── index.css                  # Full custom design system
├── main.jsx                   # React entry point
├── pages/
│   ├── LandingPage.jsx        # Hero, stats, services, cases, testimonials, CTA
│   ├── FormPage.jsx           # Orchestrates form state + n8n webhook call
│   ├── VideoNurturePage.jsx   # Post-booking confirmation & prep page
│   └── CaseStudyPage.jsx      # Unqualified lead redirect with value content
└── components/
    ├── MultiStepForm.jsx      # Full Typeform-style form engine (14 questions)
    ├── LoadingSpinner.js      # Submission loading state
    ├── RejectionMessage.js    # Graceful disqualification UI
    └── TypeFormEmbed.js       # Utility for embed handling
```

---

## Quickstart

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Setup

Update `FormPage.jsx` with your own endpoints:

```js
const N8N_WEBHOOK  = 'https://your-n8n-instance.app.n8n.cloud/webhook/your-path';
const CAL_URL_HIGH = 'https://cal.com/your-username/30min';
const CAL_URL_MID  = 'https://cal.com/your-username/strategy-session';
```

Set `DEV_MODE = false` before deploying to production to disable the test payload toolbar.

---

## n8n Workflow

The n8n workflow receives the form payload and must respond synchronously with:

```json
[{ "lead_score": 85 }]
```

The workflow should:
1. Receive the webhook trigger
2. Pass the full form answers to an AI agent with a scoring prompt
3. Return the score via the **Respond to Webhook** node (required for synchronous response)

The frontend handles both `{ lead_score: 85 }` and `{ score: 85 }` response shapes for flexibility.

---

## Key Design Decisions

- **Synchronous webhook** — the form waits for n8n's response before routing, ensuring the score determines the next page in real time (not via redirect or polling).
- **Score-aware Cal.com URLs** — the same qualified state shows different booking links based on score tier, giving high-value leads a more premium experience.
- **Cal.com postMessage listener** — the form page listens for `CAL:bookingSuccessfulV2` from the iframe to detect a completed booking and trigger the next step without a page reload.
- **No UI library** — the entire design system is hand-coded CSS, keeping the bundle lean and the visual identity fully custom.

---

## What This Demonstrates

- Full-stack product thinking: UX, automation, and conversion flow designed together
- n8n workflow architecture with AI agent integration
- React state machine pattern (form → loading → qualified/rejected → booked)
- iframe `postMessage` cross-origin communication
- Conversion-focused frontend: progressive disclosure, social proof, urgency design

---

## Adaptable For

This system can be re-skinned and rewired for any service business that needs to:
- Filter inbound leads before sales calls
- Automate prospect qualification with AI
- Reduce time spent on unqualified discovery calls
- Route leads to different sales paths based on fit score

---

*Built by [Wajahat Hassan](mailto:wajahathassan699@gmail.com)*
