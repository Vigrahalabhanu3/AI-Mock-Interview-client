import { useState, useContext, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import {
  BsCameraVideoFill,
  BsMicFill,
  BsFileEarmarkTextFill,
  BsCodeSlash,
  BsArrowRightShort,
  BsAwardFill,
  BsPlayFill,
  BsCheck2Circle,
  BsList,
  BsX,
  BsShieldCheck,
  BsClockHistory,
} from 'react-icons/bs';
import './index.css';

function useInView(threshold = 0.16) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function LandingPage() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [demoCodeRan, setDemoCodeRan] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [bentoRef, bentoVisible] = useInView(0.12);
  const [howRef, howVisible] = useInView(0.16);
  const [scoreRef, scoreVisible] = useInView(0.18);
  const [ctaRef, ctaVisible] = useInView(0.2);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setScrollY(y);
        setScrollProgress(maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0);

        const ids = ['scorecard', 'how-it-works', 'platform'];
        let current = '';
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 240) {
            current = id;
            break;
          }
        }
        setActiveSection(current);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (user) {
    navigate('/dashboard', { replace: true });
    return null;
  }

  const steps = [
    {
      num: '01',
      title: 'Pick Role & Upload Resume',
      desc: 'Choose your target engineering role, difficulty, and optionally upload your PDF resume for tailored questions.',
    },
    {
      num: '02',
      title: 'Run Voice & Code Loop',
      desc: 'Answer spoken follow-ups with the webcam HUD and write solutions in the in-browser Monaco code editor.',
    },
    {
      num: '03',
      title: 'Inspect Your Scorecard',
      desc: 'Review 3-axis scoring, complexity notes, and senior-level reference answers for every question.',
    },
  ];

  return (
    <div className="landing-page-root">
      {/* ---- Sticky Crisp White Navbar ---- */}
      <header className={`landing-nav ${scrollY > 20 ? 'landing-nav-scrolled' : ''}`}>
        <div className="landing-nav-inner">
          <Link to="/" className="landing-nav-brand">
            <div className="landing-logo-box">
              <BsCameraVideoFill />
            </div>
            <div className="landing-brand-text">
              <span className="landing-brand-title">MockAI Studio</span>
              <span className="landing-brand-tag">Interview Copilot</span>
            </div>
          </Link>

          <nav className="landing-nav-links">
            <a
              href="#platform"
              className={`landing-nav-link ${activeSection === 'platform' ? 'active' : ''}`}
            >
              Platform
            </a>
            <a
              href="#how-it-works"
              className={`landing-nav-link ${activeSection === 'how-it-works' ? 'active' : ''}`}
            >
              Workflow
            </a>
            <a
              href="#scorecard"
              className={`landing-nav-link ${activeSection === 'scorecard' ? 'active' : ''}`}
            >
              Scorecard
            </a>
          </nav>

          <div className="landing-nav-actions">
            <button
              type="button"
              className="landing-btn-login"
              onClick={() => navigate('/login?mode=login')}
            >
              Sign In
            </button>
            <button
              type="button"
              className="landing-btn-signup btn-primary"
              onClick={() => navigate('/login?mode=signup')}
            >
              <span>Get Started</span>
              <BsArrowRightShort className="btn-arrow" />
            </button>
            <button
              type="button"
              className="landing-mobile-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <BsX /> : <BsList />}
            </button>
          </div>
        </div>

        <div
          className="landing-scroll-progress"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        {mobileMenuOpen && (
          <div className="landing-mobile-drawer">
            <a href="#platform" onClick={() => setMobileMenuOpen(false)} className="landing-mobile-link">
              Platform
            </a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="landing-mobile-link">
              Workflow
            </a>
            <a href="#scorecard" onClick={() => setMobileMenuOpen(false)} className="landing-mobile-link">
              Scorecard
            </a>
            <div className="landing-mobile-actions">
              <button
                type="button"
                className="btn-outline"
                style={{ flex: 1 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login?mode=login');
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login?mode=signup');
                }}
              >
                Create Account
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ---- 2-Column Split Hero ---- */}
      <section className="hero-split-section">
        <div className="hero-split-container">
          {/* Left Copy */}
          <div className="hero-split-left">
            <span className="hero-kicker hero-anim-1">
              AI Mock Interview Platform
            </span>
            <h1 className="hero-split-title hero-anim-2">
              Technical interviews,{' '}
              <span className="hero-accent-underline">practiced for real.</span>
            </h1>
            <p className="hero-split-desc hero-anim-3">
              Simulate live voice screenings, upload your PDF resume for role-specific deep dives,
              write code in an in-browser IDE, and get instant senior-engineer scorecards.
            </p>

            <div className="hero-split-ctas hero-anim-4">
              <button
                type="button"
                className="btn-primary-lg"
                onClick={() => navigate('/login?mode=signup')}
              >
                <span>Create Free Account</span>
                <BsArrowRightShort style={{ fontSize: '22px' }} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => navigate('/login?mode=login')}
              >
                <span>Sign In</span>
              </button>
            </div>

            <div className="hero-check-strip hero-anim-5">
              <span><BsCheck2Circle /> Real-Time Voice AI</span>
              <span><BsCheck2Circle /> Monaco Code Editor</span>
              <span><BsCheck2Circle /> PDF Resume Parsing</span>
            </div>
          </div>

          {/* Right Interactive Code Studio */}
          <div className="hero-split-right hero-anim-4">
            <div className="cockpit-card">
              <div className="cockpit-topbar">
                <div className="cockpit-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <div className="cockpit-tab-pills">
                  <span className="cockpit-pill active">
                    <BsCodeSlash /> Code Studio
                  </span>
                </div>
                <div className="cockpit-live-tag">
                  <span className="live-dot" /> LIVE
                </div>
              </div>

              <div className="cockpit-code-body">
                <div className="sim-code-header">
                  <span className="sim-code-tab">
                    <BsCodeSlash /> consumerHandler.js
                  </span>
                  <button
                    type="button"
                    className="sim-run-code-btn"
                    onClick={() => setDemoCodeRan(true)}
                  >
                    <BsPlayFill /> {demoCodeRan ? 'Passed (100/100)' : 'Run & Evaluate'}
                  </button>
                </div>
                <pre className="sim-code-editor">
{`async function handleOrderEvent(event, db) {
  const { eventId, orderId, payload } = event;
  const exists = await db.processedEvents.findOne({ eventId });
  if (exists) return { status: 'deduplicated' };

  await db.orders.updateOne({ orderId }, { $set: payload }, { upsert: true });
  await db.processedEvents.insertOne({ eventId });
  return { status: 'success' };
}`}
                </pre>
                {demoCodeRan && (
                  <div className="sim-code-feedback-toast">
                    <BsCheck2Circle />
                    <span>All 3 assertions passed • O(1) idempotency lookup verified.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Capabilities Strip ---- */}
      <div className="landing-trust-strip">
        <div className="landing-trust-inner">
          <span><BsShieldCheck /> Private JWT Sessions</span>
          <span><BsFileEarmarkTextFill /> Resume-Aware Questions</span>
          <span><BsCodeSlash /> JS, Python, Java &amp; C++</span>
          <span><BsClockHistory /> Session History &amp; Streaks</span>
        </div>
      </div>

      {/* ---- Bento Platform Grid ---- */}
      <section id="platform" ref={bentoRef} className="bento-section">
        <div className={`section-header text-center reveal-slide-up ${bentoVisible ? 'is-visible' : ''}`}>
          <span className="section-kicker">Inside the Studio</span>
          <h2 className="section-title">Built for Every Stage of Technical Hiring</h2>
          <p className="section-desc">
            From voice behavioral rounds to live coding and executive debriefs.
          </p>
        </div>

        <div className="bento-grid">
          <div className={`bento-card bento-wide reveal-pop-face ${bentoVisible ? 'is-visible' : ''}`}>
            <div className="bento-icon tone-cobalt"><BsMicFill /></div>
            <h3>Real-Time Voice &amp; Webcam Telepresence</h3>
            <p>
              Practice speaking your architecture decisions out loud with natural speech synthesis,
              reactive frequency waveforms, and an optional webcam mirror to sharpen pacing and presence.
            </p>
          </div>

          <div
            className={`bento-card reveal-pop-face ${bentoVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="bento-icon tone-emerald"><BsFileEarmarkTextFill /></div>
            <h3>PDF Resume Parsing</h3>
            <p>
              Upload your resume so the AI probes your actual past projects, stack, and system trade-offs.
            </p>
          </div>

          <div
            className={`bento-card reveal-pop-face ${bentoVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '180ms' }}
          >
            <div className="bento-icon tone-amber"><BsAwardFill /></div>
            <h3>Streaks &amp; Waiting Room</h3>
            <p>
              Schedule mock rounds, warm up in the waiting room, and build daily interview readiness streaks.
            </p>
          </div>

          <div
            className={`bento-card bento-wide reveal-pop-face ${bentoVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '240ms' }}
          >
            <div className="bento-icon tone-cobalt"><BsCodeSlash /></div>
            <h3>In-Browser Monaco Code Studio</h3>
            <p>
              Write clean solutions in JavaScript, Python, Java, or C++ with syntax highlighting,
              automated complexity evaluation, and instant feedback on edge cases.
            </p>
          </div>
        </div>
      </section>

      {/* ---- How It Works ---- */}
      <section id="how-it-works" ref={howRef} className="landing-how-band">
        <div className="landing-how-container">
          <div className={`section-header text-center reveal-slide-up ${howVisible ? 'is-visible' : ''}`}>
            <span className="section-kicker">Workflow</span>
            <h2 className="section-title">How a Session Works</h2>
            <p className="section-desc">Three focused steps from setup to actionable scorecard.</p>
          </div>

          <div className="how-timeline-wrap">
            <div className={`how-timeline-line ${howVisible ? 'is-visible' : ''}`} aria-hidden="true" />
            <div className="how-steps-grid">
              {steps.map((step, idx) => (
                <div
                  key={step.num}
                  style={{ transitionDelay: `${idx * 150}ms` }}
                  className={`how-step-card reveal-pop-face ${howVisible ? 'is-visible' : ''}`}
                >
                  <div className="how-step-num-wrap">
                    <div className="how-step-num">{step.num}</div>
                  </div>
                  <h3 className="how-step-title">{step.title}</h3>
                  <p className="how-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Scorecard Split ---- */}
      <section id="scorecard" ref={scoreRef} className="landing-scorecard-section">
        <div className={`scorecard-showcase reveal-zoom-in ${scoreVisible ? 'is-visible' : ''}`}>
          <div className="scorecard-copy">
            <span className="section-kicker">Executive Scorecard</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Clear Feedback After Every Round
            </h2>
            <p className="section-desc" style={{ textAlign: 'left', margin: 0 }}>
              Inspect question-by-question debriefs, hireability verdicts, and comparative senior
              engineer answers so you know exactly what to tighten before the real interview.
            </p>
            <div className="scorecard-highlights">
              <div className="score-highlight-row">
                <BsCheck2Circle className="score-check" />
                <span>Technical depth &amp; system design accuracy</span>
              </div>
              <div className="score-highlight-row">
                <BsCheck2Circle className="score-check" />
                <span>Time/space complexity &amp; edge-case review</span>
              </div>
              <div className="score-highlight-row">
                <BsCheck2Circle className="score-check" />
                <span>Session history rewind for every past attempt</span>
              </div>
            </div>
          </div>

          <div className="scorecard-panel">
            <div className="scorecard-panel-head">
              <div>
                <p className="score-panel-label">Session Verdict</p>
                <h4 className="score-panel-role">Backend Systems Round</h4>
              </div>
              <div className="score-panel-verdict">Strong Hire</div>
            </div>
            <div className="score-bars">
              {[
                { label: 'Technical Accuracy', pct: 92, color: '#1e40af' },
                { label: 'Code & Complexity', pct: 88, color: '#059669' },
                { label: 'Communication Clarity', pct: 85, color: '#d97706' },
              ].map((bar) => (
                <div key={bar.label} className="score-bar-row">
                  <div className="score-bar-meta">
                    <span>{bar.label}</span>
                    <strong>{bar.pct}%</strong>
                  </div>
                  <div className="score-bar-track">
                    <div
                      className="score-bar-fill"
                      style={{
                        width: scoreVisible ? `${bar.pct}%` : '0%',
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Final CTA ---- */}
      <section ref={ctaRef} className="landing-final-cta">
        <div className={`landing-final-cta-inner reveal-zoom-in ${ctaVisible ? 'is-visible' : ''}`}>
          <h2>Ready to practice your next interview?</h2>
          <p>Create a free account or sign in to launch your first voice &amp; coding round.</p>
          <div className="landing-final-cta-btns">
            <button
              type="button"
              className="final-cta-white"
              onClick={() => navigate('/login?mode=signup')}
            >
              Create Free Account <BsArrowRightShort />
            </button>
            <button
              type="button"
              className="final-cta-ghost"
              onClick={() => navigate('/login?mode=login')}
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <div className="landing-logo-box" style={{ width: '30px', height: '30px', fontSize: '14px' }}>
            <BsCameraVideoFill />
          </div>
          <span>MockAI Studio</span>
        </div>
        <div className="landing-footer-links">
          <a href="#platform">Platform</a>
          <a href="#how-it-works">Workflow</a>
          <a href="#scorecard">Scorecard</a>
          <Link to="/login?mode=login">Sign In</Link>
        </div>
        <p className="landing-footer-copy">&copy; {new Date().getFullYear()} MockAI Studio</p>
      </footer>
    </div>
  );
}

export default LandingPage;
