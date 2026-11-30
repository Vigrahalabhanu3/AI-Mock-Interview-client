// ============================================
// LoginPage - Clean Side-by-Side Split Auth
// ============================================

import { useState, useEffect, useContext } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import { register, emailLogin } from '../../services/authService.js';
import { ButtonLoader } from '../../components/common/Loading';
import {
  BsCameraVideo,
  BsMicFill,
  BsCodeSlash,
  BsBarChartFill,
  BsShieldCheck,
  BsCheck2Circle,
  BsArrowLeft,
} from 'react-icons/bs';
import toast from 'react-hot-toast';
import './index.css';

function LoginPage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode');

  const [isSignUp, setIsSignUp] = useState(mode === 'signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    if (mode === 'signup') {
      setIsSignUp(true);
    } else if (mode === 'login') {
      setIsSignUp(false);
    }
  }, [mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let result;
      if (isSignUp) {
        result = await register(name, email, password);
        toast.success('Account created successfully!');
      } else {
        result = await emailLogin(email, password);
        toast.success(`Welcome back, ${result.user?.name || 'Candidate'}!`);
      }

      login(result.token, result.user);
      navigate('/');
    } catch (error) {
      const message =
        error.response?.data?.message || 'Something went wrong';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-split-page">
      {/* ---- Left Side: Brand & Mock Interview Preview ---- */}
      <aside className="auth-left-panel">
        <div className="auth-left-top">
          <Link to="/" className="auth-brand-link">
            <div className="auth-brand-icon">
              <BsCameraVideo />
            </div>
            <span className="auth-brand-name">MockAI Studio</span>
          </Link>
          <Link to="/" className="auth-home-pill">
            <BsArrowLeft />
            <span>Home</span>
          </Link>
        </div>

        <div className="auth-left-body">
          <span className="auth-left-kicker">Technical Interview Practice</span>
          <h1 className="auth-left-heading">
            Practice like it&apos;s the real loop.
          </h1>
          <p className="auth-left-desc">
            Run realistic voice interviews, write code in a live browser IDE, and get structured feedback before your actual screening.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <BsMicFill />
              </div>
              <div>
                <h4>Voice &amp; Webcam Simulation</h4>
                <p>Natural speech synthesis with live audio waveforms.</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <BsCodeSlash />
              </div>
              <div>
                <h4>Multi-Language Code Studio</h4>
                <p>Solve challenges in JS, Python, Java, or C++.</p>
              </div>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <BsBarChartFill />
              </div>
              <div>
                <h4>Executive Scorecard</h4>
                <p>3-axis evaluation with senior engineer reference answers.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-left-footer">
          <BsShieldCheck />
          <span>Encrypted JWT sessions &amp; private interview history</span>
        </div>
      </aside>

      {/* ---- Right Side: Clean White Sign In / Create Account Form ---- */}
      <main className="auth-right-panel">
        {/* Mobile Header (shown when left panel is hidden) */}
        <div className="auth-mobile-header">
          <Link to="/" className="auth-mobile-brand">
            <div className="auth-brand-icon auth-brand-icon-sm">
              <BsCameraVideo />
            </div>
            <span>MockAI Studio</span>
          </Link>
          <Link to="/" className="auth-mobile-back">
            <BsArrowLeft /> Back
          </Link>
        </div>

        <div className="auth-form-container">
          <div key={isSignUp ? 'head-signup' : 'head-login'} className="auth-form-head auth-mode-switch">
            <h2>{isSignUp ? 'Create your account' : 'Welcome back'}</h2>
            <p>
              {isSignUp
                ? 'Start your free mock interview practice in seconds.'
                : 'Sign in to access your dashboard, history, and scorecards.'}
            </p>
          </div>

          <div className="auth-card">
            <div className="auth-tabs" role="tablist">
              <span
                className={`auth-tab-indicator ${isSignUp ? 'is-signup' : ''}`}
                aria-hidden="true"
              />
              <button
                type="button"
                role="tab"
                aria-selected={!isSignUp}
                className={`auth-tab ${!isSignUp ? 'active' : ''}`}
                onClick={() => setIsSignUp(false)}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isSignUp}
                className={`auth-tab ${isSignUp ? 'active' : ''}`}
                onClick={() => setIsSignUp(true)}
              >
                Create Account
              </button>
            </div>

            <form
              key={isSignUp ? 'form-signup' : 'form-login'}
              onSubmit={handleSubmit}
              className={`auth-form ${isSignUp ? 'auth-slide-right' : 'auth-slide-left'}`}
            >
              {isSignUp && (
                <div className="auth-field">
                  <label htmlFor="name" className="auth-label">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    className="auth-input"
                    placeholder="e.g. Alex Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="email" className="auth-label">Email Address</label>
                <input
                  id="email"
                  type="email"
                  className="auth-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="password" className="auth-label">Password</label>
                <input
                  id="password"
                  type="password"
                  className="auth-input"
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>

              <ButtonLoader
                type="submit"
                className="auth-submit-btn"
                loading={loading}
                loadingText={isSignUp ? 'Creating Account...' : 'Signing In...'}
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </ButtonLoader>

              {!isSignUp && (
                <button
                  type="button"
                  className="auth-demo-btn"
                  onClick={() => {
                    setEmail('candidate.demo@example.com');
                    setPassword('Password123!');
                    toast.success('Loaded test credentials for Candidate Demo');
                  }}
                >
                  Fill Demo Credentials
                </button>
              )}
            </form>
          </div>

          <div className="auth-trust-row">
            <span><BsCheck2Circle /> Free Practice</span>
            <span><BsCheck2Circle /> No Credit Card</span>
            <span><BsCheck2Circle /> Instant Feedback</span>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LoginPage;
