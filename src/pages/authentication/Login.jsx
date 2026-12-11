
import React, { useState } from 'react';

import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Info,
} from 'lucide-react';

import { useApp } from '../../context/AppContext';
import { go } from '../../constants/data';
import ForgotPassword from './ForgotPassword.jsx';

import './Login.css';

/* =========================================
   REMEMBER EMAIL
========================================= */

const EMAIL_KEY = 'sportix-remembered-email';

function getRememberedEmail() {
  try {
    return localStorage.getItem(EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

/* =========================================
   GOOGLE ICON
========================================= */

function GoogleIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />

      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.23 5.48-4.74 7.18l7.73 6C44.44 38.04 46.98 31.91 46.98 24.55z"
      />

      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.41 14.41 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.82 23.82 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"
      />

      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/* =========================================
   MAIN LOGIN COMPONENT
========================================= */

export default function Login({
  path = '/login',
  setSigned: externalSetSigned,
  go: navigate = go,
  onGoogleLogin,
}) {

  const app = useApp();

  const [email, setEmail] = useState(
    getRememberedEmail
  );

  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(() => Boolean(getRememberedEmail()));

  const [message, setMessage] = useState('');

  const [googleLoading, setGoogleLoading] =
    useState(false);

  const [showRecovery, setShowRecovery] =
    useState(false);

  const isBooking = path.includes('?booking');

  /* =======================================
     LOGIN FUNCTION
  ======================================= */

  function handleSubmit(event) {

    event.preventDefault();

    setMessage('');

    const updateSigned =
      externalSetSigned || app?.setSigned;

    if (!updateSigned) {
      setMessage('Login state is not connected.');
      return;
    }

    // Keep the signed-in email for this tab; remember-me controls persistence.
    // Passwords are never stored.

    try {

      sessionStorage.setItem(
        'sportix-authenticated-email',
        email.trim()
      );

      if (rememberMe) {
        localStorage.setItem(
          EMAIL_KEY,
          email.trim()
        );
      } else {
        localStorage.removeItem(EMAIL_KEY);
      }

    } catch {
      // Continue if browser storage is unavailable.
    }

    // Existing frontend demo authentication.
    // Replace with real authentication API later.

    updateSigned(true);

    navigate(
      isBooking
        ? '/checkout'
        : '/customer/dashboard'
    );
  }

  /* =======================================
     GOOGLE LOGIN
  ======================================= */

  async function handleGoogleLogin() {

    setMessage('');

    if (!onGoogleLogin) {

      setMessage(
        'Google authentication is not connected yet.'
      );

      return;
    }

    try {

      setGoogleLoading(true);

      await onGoogleLogin();

    } catch {

      setMessage(
        'Google sign-in could not be completed.'
      );

    } finally {

      setGoogleLoading(false);

    }
  }

  return (
    <>

    <main className="sportix-login-v2">

      {/* ==================================
          BACKGROUND DECORATIONS
      ================================== */}

      <div
        className="slogin-background"
        aria-hidden="true"
      >

        {/* RIGHT BADMINTON PHOTOGRAPH */}

        <div className="slogin-photo" />

        {/* LEFT DECORATIVE CURVES */}

        <svg
          className="slogin-curves"
          viewBox="0 0 434 1024"
          preserveAspectRatio="none"
        >

          <defs>

            <linearGradient
              id="sportixOrangeCurve"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#FF9948"
              />

              <stop
                offset="100%"
                stopColor="#F56600"
              />

            </linearGradient>

            <linearGradient
              id="sportixNavyCurve"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >

              <stop
                offset="0%"
                stopColor="#0B1D33"
              />

              <stop
                offset="100%"
                stopColor="#516079"
              />

            </linearGradient>

          </defs>

          {/* TOP LEFT WHITE CURVE */}

          <path
            d="M0 0 H350 C292 92 224 150 123 181 C69 196 32 205 0 224 Z"
            fill="#FFFFFF"
            opacity="0.36"
          />

          {/* SOFT LOWER BACKGROUND CURVE */}

          <path
            d="M0 224 C190 100 434 224 434 560 C434 745 240 900 110 910 C60 916 22 898 0 881 Z"
            fill="#FFFFFF"
            opacity="0.24"
          />

          {/* ORANGE BOTTOM LEFT CURVE */}

          <path
            d="M0 830 C100 875 170 976 285 1024 H0 Z"
            fill="url(#sportixOrangeCurve)"
          />

          {/* NAVY BOTTOM LEFT CURVE */}

          <path
            d="M0 894 C110 912 180 987 275 1024 H0 Z"
            fill="url(#sportixNavyCurve)"
          />

        </svg>

      </div>

      {/* ==================================
          CENTERED LOGIN CARD
      ================================== */}

      <section className="slogin-card">

        {/* SPORTIX LOGO */}

        <a
          className="slogin-logo"
          href="#/"
          aria-label="Sportix Home"
        >

          <img
            src="/images/logo.png"
            alt="Sportix"
          />

        </a>

        {/* LOGIN HEADING */}

        <div className="slogin-heading">

          <h1>Welcome Back</h1>

          <p>
            Log in to your account to book venues,
            <br className="slogin-desktop-break" />
            manage reservations, and more.
          </p>

        </div>

        {/* ==================================
            LOGIN FORM
        ================================== */}

        <form
          className="slogin-form"
          onSubmit={handleSubmit}
        >

          {/* EMAIL ADDRESS */}

          <div className="slogin-field">

            <label htmlFor="login-email">

              Email Address

            </label>

            <div className="slogin-input">

              <Mail size={24} />

              <input
                id="login-email"
                name="email"
                type="email"
                placeholder="Enter your email address"
                autoComplete="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                required
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div className="slogin-field">

            <label htmlFor="login-password">

              Password

            </label>

            <div className="slogin-input">

              <LockKeyhole size={24} />

              <input
                id="login-password"
                name="password"
                type={
                  showPassword
                    ? 'text'
                    : 'password'
                }
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                minLength={8}
                required
              />

              <button
                type="button"
                className="slogin-password-toggle"
                aria-label={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
                aria-pressed={showPassword}
                onClick={() =>
                  setShowPassword(
                    (current) => !current
                  )
                }
              >

                {showPassword
                  ? <EyeOff size={25} />
                  : <Eye size={25} />}

              </button>

            </div>

          </div>

          {/* REMEMBER ME & FORGOT PASSWORD */}

          <div className="slogin-options">

            <label className="slogin-remember">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
              />

              <span>Remember me</span>

            </label>

            <button
              type="button"
              className="slogin-link slogin-forgot-trigger"
              onClick={() => setShowRecovery(true)}
            >

              Forgot password?

            </button>

          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="slogin-submit"
          >

            Log in

          </button>

        </form>

        {/* ==================================
            OR DIVIDER
        ================================== */}

        <div className="slogin-divider">

          <span />

          <p>or</p>

          <span />

        </div>

        {/* ==================================
            GOOGLE LOGIN BUTTON
        ================================== */}

        <button
          type="button"
          className="slogin-google"
          onClick={handleGoogleLogin}
          disabled={googleLoading}
        >

          <GoogleIcon />

          {googleLoading
            ? 'Connecting...'
            : 'Continue with Google'}

        </button>

        {/* INFORMATION MESSAGE */}

        {message && (

          <div
            className="slogin-message"
            role="status"
          >

            <Info size={18} />

            <span>{message}</span>

          </div>

        )}

        {/* ==================================
            CREATE ACCOUNT SECTION
        ================================== */}

        <div className="slogin-register">

          <span>Don’t have an account?</span>

          <a href={isBooking ? '#/register?booking' : '#/register'}>

            Create account

          </a>

        </div>

        {/* DEMO LOGIN NOTICE */}

        <p className="slogin-demo-note">
          Demo authentication only. Use test credentials.
        </p>

      </section>

    </main>

    {showRecovery && (
      <ForgotPassword
        initialEmail={email}
        onClose={() => setShowRecovery(false)}
      />
    )}

    </>
  );
}