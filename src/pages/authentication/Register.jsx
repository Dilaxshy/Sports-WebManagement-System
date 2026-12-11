
import React, { useState } from 'react';

import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Info,
} from 'lucide-react';

import { go } from '../../constants/data';
import VerifyPage from './Verify.jsx';

import './Register.css';

/* ========================================
   GOOGLE ICON
======================================== */

function GoogleIcon() {
  return (
    <svg
      width="26"
      height="26"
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

/* ========================================
   REUSABLE FORM FIELD
======================================== */

function RegisterField({
  id,
  label,
  icon: Icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  autoComplete,
  minLength,
  passwordVisible,
  onTogglePassword,
}) {
  return (
    <div className="sr-field">

      <label htmlFor={id}>
        {label}
      </label>

      <div className="sr-input">

        <Icon size={23} aria-hidden="true" />

        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          minLength={minLength}
          required
        />

        {onTogglePassword && (
          <button
            type="button"
            className="sr-password-toggle"
            aria-label={
              passwordVisible
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
            aria-pressed={passwordVisible}
            onClick={onTogglePassword}
          >
            {passwordVisible
              ? <EyeOff size={23} />
              : <Eye size={23} />}
          </button>
        )}

      </div>

    </div>
  );
}

/* ========================================
   MAIN REGISTER PAGE
======================================== */

export default function Register({
  path = '/register',
  go: navigate = go,
  onGoogleSignup,
}) {

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [confirmPassword, setConfirmPassword] =
    useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [agreeTerms, setAgreeTerms] =
    useState(false);

  const [message, setMessage] =
    useState('');

  const [googleLoading, setGoogleLoading] =
    useState(false);

  const [showVerification, setShowVerification] =
    useState(false);

  const isBooking = path.includes('?booking');

  /* ======================================
     REGISTRATION FORM SUBMISSION
  ====================================== */

  function handleSubmit(event) {

    event.preventDefault();

    setMessage('');

    if (!fullName.trim()) {
      setMessage('Please enter your full name.');
      return;
    }

    if (password.length < 8) {
      setMessage(
        'Password must contain at least 8 characters.'
      );
      return;
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    if (!agreeTerms) {
      setMessage(
        'Please agree to the Terms of Service and Privacy Policy.'
      );
      return;
    }

    /*
      Existing frontend demo registration.

      No passwords or credentials are stored.
      Connect the real registration API later.
    */

    try {
      sessionStorage.setItem(
        'sportix-demo-verification-email',
        email.trim()
      );
    } catch {
      setMessage(
        'Browser storage is unavailable. Please enable it.'
      );
      return;
    }

    setShowVerification(true);

  }

  /* ======================================
     GOOGLE REGISTRATION
  ====================================== */

  async function handleGoogleSignup() {

    setMessage('');

    if (!onGoogleSignup) {

      setMessage(
        'Google registration is not connected yet.'
      );

      return;

    }

    if (!agreeTerms) {
      setMessage(
        'Please agree to the terms before continuing.'
      );
      return;
    }

    try {

      setGoogleLoading(true);

      await onGoogleSignup();

    } catch {

      setMessage(
        'Google registration could not be completed.'
      );

    } finally {

      setGoogleLoading(false);

    }

  }

  return (
    <>

    <main className="sportix-register-v2">

      {/* ==================================
          FULL SCREEN SPORTS BACKGROUND
      ================================== */}

      <div
        className="sr-background"
        aria-hidden="true"
      />

      {/* ==================================
          RIGHT SIDE REGISTRATION CARD
      ================================== */}

      <section className="sr-card">

        {/* SPORTIX LOGO */}

        <a
          className="sr-logo"
          href="#/"
          aria-label="Sportix Home"
        >

          <img
            src="/images/logo.png"
            alt="Sportix"
          />

        </a>

        {/* REGISTRATION HEADING */}

        <div className="sr-heading">

          <h1>Join Sportix</h1>

          <p>
            Create your account to start booking{' '}
            <br className="sr-desktop-break" />
            sports venues instantly.
          </p>

        </div>

        {/* ==================================
            REGISTRATION FORM
        ================================== */}

        <form
          className="sr-form"
          onSubmit={handleSubmit}
        >

          {/* FULL NAME */}

          <RegisterField
            id="register-name"
            label="Full Name"
            icon={UserRound}
            placeholder="Enter your full name"
            value={fullName}
            onChange={(event) =>
              setFullName(event.target.value)
            }
            autoComplete="name"
          />

          {/* EMAIL ADDRESS */}

          <RegisterField
            id="register-email"
            label="Email Address"
            icon={Mail}
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
            autoComplete="email"
          />

          {/* PASSWORD */}

          <RegisterField
            id="register-password"
            label="Password"
            icon={LockKeyhole}
            type={
              showPassword
                ? 'text'
                : 'password'
            }
            placeholder="Enter your password"
            value={password}
            onChange={(event) =>
              setPassword(event.target.value)
            }
            autoComplete="new-password"
            minLength={8}
            passwordVisible={showPassword}
            onTogglePassword={() =>
              setShowPassword(
                (current) => !current
              )
            }
          />

          {/* CONFIRM PASSWORD */}

          <RegisterField
            id="register-confirm-password"
            label="Confirm Password"
            icon={LockKeyhole}
            type={
              showConfirmPassword
                ? 'text'
                : 'password'
            }
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(event) =>
              setConfirmPassword(
                event.target.value
              )
            }
            autoComplete="new-password"
            minLength={8}
            passwordVisible={showConfirmPassword}
            onTogglePassword={() =>
              setShowConfirmPassword(
                (current) => !current
              )
            }
          />

          {/* TERMS AND CONDITIONS */}

          <div className="sr-terms">

            <input
              id="register-terms"
              type="checkbox"
              checked={agreeTerms}
              onChange={(event) =>
                setAgreeTerms(
                  event.target.checked
                )
              }
              required
            />

            <div>

              <label htmlFor="register-terms">
                I agree to the{' '}
              </label>

              <a href="#/terms">
                Terms of Service
              </a>

              {' and '}

              <a href="#/privacy">
                Privacy Policy
              </a>

              {'.'}

            </div>

          </div>

          {/* CREATE ACCOUNT BUTTON */}

          <button
            type="submit"
            className="sr-submit"
          >

            Create Account

          </button>

        </form>

        {/* ==================================
            OR DIVIDER
        ================================== */}

        <div className="sr-divider">

          <span />

          <p>or</p>

          <span />

        </div>

        {/* ==================================
            GOOGLE SIGN UP
        ================================== */}

        <button
          type="button"
          className="sr-google"
          onClick={handleGoogleSignup}
          disabled={googleLoading}
        >

          <GoogleIcon />

          {googleLoading
            ? 'Connecting...'
            : 'Sign Up with Google'}

        </button>

        {/* VALIDATION MESSAGE */}

        {message && (

          <div
            className="sr-message"
            role="alert"
          >

            <Info size={18} />

            <span>{message}</span>

          </div>

        )}

        {/* ==================================
            EXISTING ACCOUNT LOGIN
        ================================== */}

        <div className="sr-login">

          <span>
            Already have an account?
          </span>

          <a
            href={
              isBooking
                ? '#/login?booking'
                : '#/login'
            }
          >

            Log In

          </a>

        </div>

        <p className="sr-demo-note">
          Demo registration only. Use test details.
        </p>

      </section>

    </main>

    {showVerification && (
      <VerifyPage
        path={isBooking ? '/verify?booking' : '/verify'}
        go={navigate}
        overlay
        onClose={() => setShowVerification(false)}
      />
    )}

    </>
  );
}
