import React, { useState } from 'react';

import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

import { BRAND_NAME } from '../../constants/brand';
import ForgotPassword from './ForgotPassword';

import './AdminLogin.css';

/* =========================================
   FRONTEND DEMO CONFIGURATION

   These are demonstration credentials.
   Replace with backend authentication
   before production deployment.
========================================= */

const DEMO_EMAIL = 'admin@example.test';
const DEMO_PASSWORD = 'AdminDemo123!';

const REMEMBER_KEY = 'sportix-admin-demo-email';

/* =========================================
   REMEMBERED EMAIL
========================================= */

function getRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBER_KEY) || '';
  } catch {
    return '';
  }
}

/* =========================================
   BACKGROUND CORNER DECORATIONS
========================================= */

function CornerDecoration({ bottom = false }) {
  return (
    <svg
      className={
        `sal-corner ${bottom ? 'sal-corner-bottom' : ''}`
      }
      viewBox="0 0 300 230"
      aria-hidden="true"
    >
      <path
        d="M0 0 H218
           C132 58 52 140 0 230 Z"
        fill="#0B1D33"
      />

      <path
        d="M0 0 H155
           C85 55 33 125 0 185 Z"
        fill="#17344D"
      />

      <path
        d="M226 0 H300
           C180 44 82 113 26 191
           C88 100 153 46 226 0 Z"
        fill="#F56600"
      />
    </svg>
  );
}

/* =========================================
   ADMIN LOGIN PAGE
========================================= */

export default function AdminLogin({
  onDemoLogin
}) {

  const [email, setEmail] = useState(
    getRememberedEmail
  );

  const [password, setPassword] =
    useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(() => Boolean(getRememberedEmail()));

  const [showRecovery, setShowRecovery] =
    useState(false);

  const [error, setError] =
    useState('');

  /* =======================================
     ADMIN LOGIN SUBMISSION
  ======================================= */

  function handleSubmit(event) {

    event.preventDefault();

    setError('');

    const normalizedEmail =
      email.trim().toLowerCase();

    if (!normalizedEmail || !password) {

      setError(
        'Please enter your email address and password.'
      );

      return;
    }

    /* FRONTEND DEMO ONLY */

    if (
      normalizedEmail !== DEMO_EMAIL ||
      password !== DEMO_PASSWORD
    ) {

      setError(
        'Invalid demo admin credentials. Please try again.'
      );

      return;
    }

    if (typeof onDemoLogin !== 'function') {

      setError(
        'The admin dashboard route is not connected.'
      );

      return;
    }

    /*
      Remember only the email address.

      Never save passwords or administrative
      permissions in browser storage.
    */

    try {

      if (rememberMe) {

        localStorage.setItem(
          REMEMBER_KEY,
          normalizedEmail
        );

      } else {

        localStorage.removeItem(REMEMBER_KEY);

      }

    } catch {
      // Email remembering is optional.
    }

    setPassword('');

    onDemoLogin();

  }

  /* =======================================
     REMEMBER ME
  ======================================= */

  function handleRemember(event) {

    const checked = event.target.checked;

    setRememberMe(checked);

    if (!checked) {

      try {
        localStorage.removeItem(REMEMBER_KEY);
      } catch {
        // Browser storage may be unavailable.
      }

    }

  }

  return (

    <>

      <main className="sportix-admin-login">

        {/* BACKGROUND DECORATIONS */}

        <div
          className="sal-background-shape"
          aria-hidden="true"
        />

        <CornerDecoration />

        <CornerDecoration bottom />

        {/* ==================================
            MAIN ADMIN LOGIN CARD
        ================================== */}

        <section
          className="sal-card"
          aria-labelledby="sal-title"
        >

          {/* ==================================
              BRAND NAME AND SHIELD
          ================================== */}

          <div className="sal-brand">

            <ShieldCheck
              className="sal-brand-icon"
              size={62}
              strokeWidth={2.1}
            />

            <span>{BRAND_NAME}</span>

          </div>

          <div className="sal-portal-label">

            <span />

            <p>ADMIN PORTAL</p>

            <span />

          </div>

          {/* ==================================
              PAGE HEADING
          ================================== */}

          <div className="sal-heading">

            <h1 id="sal-title">

              Admin Login

            </h1>

            <p>

              Sign in to manage your platform.

            </p>

          </div>

          {/* ==================================
              ADMIN LOGIN FORM
          ================================== */}

          <form
            className="sal-form"
            onSubmit={handleSubmit}
            autoComplete="off"
          >

            {/* EMAIL ADDRESS */}

            <div className="sal-field">

              <label htmlFor="admin-email">

                Admin Email Address

              </label>

              <div className="sal-input">

                <Mail size={23} />

                <input

                  id="admin-email"

                  type="email"

                  placeholder="Enter admin email address"

                  value={email}

                  autoComplete="username"

                  spellCheck={false}

                  required

                  onChange={(event) => {

                    setEmail(event.target.value);

                    setError('');

                  }}

                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="sal-field">

              <label htmlFor="admin-password">

                Password

              </label>

              <div className="sal-input">

                <LockKeyhole size={23} />

                <input

                  id="admin-password"

                  type={
                    showPassword ? 'text' : 'password'
                  }

                  placeholder="Enter your password"

                  value={password}

                  autoComplete="current-password"

                  required

                  onChange={(event) => {

                    setPassword(event.target.value);

                    setError('');

                  }}

                />

                <button

                  type="button"

                  className="sal-password-toggle"

                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }

                  aria-pressed={showPassword}

                  onClick={() =>
                    setShowPassword(previous => !previous)
                  }

                >

                  {showPassword

                    ? <EyeOff size={23} />

                    : <Eye size={23} />}

                </button>

              </div>

            </div>

            {/* ==================================
                REMEMBER ME & FORGOT PASSWORD
            ================================== */}

            <div className="sal-options">

              <label className="sal-remember">

                <input

                  type="checkbox"

                  checked={rememberMe}

                  onChange={handleRemember}

                  title="Remember demo email only"

                />

                <span>Remember me</span>

              </label>

              <button

                type="button"

                className="sal-forgot"

                onClick={() => setShowRecovery(true)}

              >

                Forgot password?

              </button>

            </div>

            {/* ERROR MESSAGE */}

            {error && (

              <div
                className="sal-error"
                role="alert"
              >

                <AlertCircle size={19} />

                <span>{error}</span>

              </div>

            )}

            {/* ==================================
                ADMIN SIGN IN BUTTON
            ================================== */}

            <button
              type="submit"
              className="sal-submit"
            >

              <LockKeyhole size={24} />

              <span>

                Sign In to Admin Portal

              </span>

              <ArrowRight size={25} />

            </button>

          </form>

          {/* ==================================
              RESTRICTED ACCESS NOTICE
          ================================== */}

          <div className="sal-security">

            <ShieldCheck size={25} />

            <p>

              Restricted administrative access

            </p>

          </div>

          <p className="sal-demo-note">

            Frontend demo only. Use test credentials.

          </p>

        </section>

      </main>

      {/* ======================================
          EXISTING FORGOT PASSWORD POPUP

          Reused for UI demonstration only.
          No real admin password is changed.
      ====================================== */}

      {showRecovery && (

        <ForgotPassword

          initialEmail={email}

          onClose={() => setShowRecovery(false)}

        />

      )}

    </>

  );

}