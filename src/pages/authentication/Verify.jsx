
import React, {
  useEffect,
  useRef,
  useState
} from 'react';

import {
  Mail,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  X
} from 'lucide-react';

import { go } from '../../constants/data';
import { BRAND_NAME } from '../../constants/brand.js';

import './Verify.css';

/* =========================================
   VERIFICATION CONFIGURATION
========================================= */

const EMAIL_KEY = 'sportix-demo-verification-email';

const DEMO_CODE = '472916';

const blankCode = () => Array(6).fill('');

function getEmail() {
  try {
    return sessionStorage.getItem(EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

/* =========================================
   PHONE VERIFICATION ILLUSTRATION

   No brand names.
   No brand logos.
   No external images.
========================================= */

function VerificationArt() {

  return (

    <svg
      className="svf-art"
      viewBox="0 0 400 420"
      aria-hidden="true"
    >

      {/* BACKGROUND CIRCLES */}

      <circle
        cx="195"
        cy="215"
        r="155"
        fill="#FFF0E4"
      />

      <circle
        cx="195"
        cy="215"
        r="130"
        fill="#FFE3CF"
        opacity=".65"
      />

      {/* MOBILE PHONE */}

      <g transform="rotate(-9 190 210)">

        {/* PHONE OUTER FRAME */}

        <rect
          x="91"
          y="26"
          width="216"
          height="371"
          rx="38"
          fill="#18354F"
        />

        {/* PHONE INNER FRAME */}

        <rect
          x="101"
          y="32"
          width="198"
          height="359"
          rx="30"
          fill="#0B1D33"
        />

        {/* PHONE SCREEN */}

        <rect
          x="109"
          y="41"
          width="182"
          height="341"
          rx="24"
          fill="#FFFFFF"
        />

        {/* PHONE NOTCH */}

        <rect
          x="160"
          y="39"
          width="80"
          height="19"
          rx="9"
          fill="#0B1D33"
        />

        {/* GENERIC SECURITY ICON */}

        <circle
          cx="199"
          cy="102"
          r="23"
          fill="#F4F7FA"
        />

        <rect
          x="190"
          y="99"
          width="18"
          height="14"
          rx="3"
          stroke="#0B1D33"
          strokeWidth="2"
          fill="none"
        />

        <path
          d="M194 99 V94
             Q199 84 204 94
             V99"
          stroke="#0B1D33"
          strokeWidth="2"
          fill="none"
        />

        {/* EMAIL ICON */}

        <rect
          x="143"
          y="150"
          width="112"
          height="76"
          rx="12"
          fill="#FFF0E4"
          stroke="#C74700"
          strokeWidth="5"
        />

        <path
          d="M146 158
             L199 195
             L252 158"
          fill="none"
          stroke="#C74700"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* EMAIL VERIFICATION CHECK */}

        <circle
          cx="255"
          cy="224"
          r="25"
          fill="#F56600"
        />

        <path
          d="M244 224
             L252 232
             L267 215"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* OTP BACKGROUND */}

        <rect
          x="125"
          y="265"
          width="150"
          height="49"
          rx="12"
          fill="#F4F7FA"
        />

        {/* SIX OTP DOTS */}

        {[0, 1, 2, 3, 4, 5].map((i) => (

          <circle
            key={i}
            cx={145 + i * 22}
            cy="289"
            r="5"
            fill="#0B1D33"
          />

        ))}

        {/* PHONE BOTTOM LINE */}

        <rect
          x="173"
          y="363"
          width="54"
          height="5"
          rx="3"
          fill="#CBD5E1"
        />

      </g>

      {/* DECORATIVE LINES */}

      <g
        stroke="#F56600"
        strokeWidth="6"
        strokeLinecap="round"
      >

        <path
          d="M53 132 L35 117
             M48 153 L25 151
             M56 174 L39 186"
        />

      </g>

      {/* SECURITY SHIELD BACKGROUND */}

      <circle
        cx="310"
        cy="325"
        r="52"
        fill="#FFFFFF"
      />

      <circle
        cx="310"
        cy="325"
        r="46"
        fill="#C74700"
      />

      {/* SECURITY SHIELD */}

      <path
        d="M310 295
           L334 305
           V325
           Q332 343 310 354
           Q288 343 286 325
           V305 Z"
        stroke="#FFFFFF"
        strokeWidth="4"
        fill="none"
        strokeLinejoin="round"
      />

      {/* SHIELD CHECK */}

      <path
        d="M299 324
           L307 332
           L322 316"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

    </svg>

  );

}

/* =========================================
   MAIN VERIFICATION PAGE
========================================= */

export default function Verify({

  path = '/verify',

  go: navigate = go,

  overlay = false,

  onClose

}) {

  const email = getEmail();

  const booking = path.includes('?booking');

  const suffix = booking ? '?booking' : '';

  /* =======================================
     STATE MANAGEMENT
  ======================================= */

  const [code, setCode] =
    useState(blankCode);

  const [deadline, setDeadline] =
    useState(() => Date.now() + 30000);

  const [seconds, setSeconds] =
    useState(30);

  const [message, setMessage] =
    useState(null);

  const inputs = useRef([]);

  useEffect(() => {

    if (!overlay) return undefined;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    inputs.current[0]?.focus();

    function handleOverlayKeyDown(event) {

      if (event.key === 'Escape') {
        onClose?.();
      }

    }

    window.addEventListener(
      'keydown',
      handleOverlayKeyDown
    );

    return () => {

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        'keydown',
        handleOverlayKeyDown
      );

    };

  }, [overlay, onClose]);

  /* =======================================
     RESEND OTP COUNTDOWN
  ======================================= */

  useEffect(() => {

    const tick = () => {

      setSeconds(

        Math.max(

          0,

          Math.ceil(
            (deadline - Date.now()) / 1000
          )

        )

      );

    };

    tick();

    const timer =
      window.setInterval(tick, 250);

    return () => {

      window.clearInterval(timer);

    };

  }, [deadline]);

  /* =======================================
     FOCUS OTP INPUT
  ======================================= */

  function focusBox(index) {

    inputs.current[

      Math.max(0, Math.min(5, index))

    ]?.focus();

  }

  /* =======================================
     HANDLE OTP INPUT AND PASTE
  ======================================= */

  function fillDigits(index, value) {

    const digits = value

      .replace(/[^0-9]/g, '')

      .slice(0, 6);

    setMessage(null);

    if (!digits) {

      setCode((old) =>

        old.map((digit, i) =>

          i === index ? '' : digit

        )

      );

      return;

    }

    const start =
      digits.length === 6 ? 0 : index;

    setCode((old) => {

      const next = [...old];

      digits.split('').forEach((digit, i) => {

        if (start + i < 6) {

          next[start + i] = digit;

        }

      });

      return next;

    });

    focusBox(start + digits.length);

  }

  /* =======================================
     KEYBOARD NAVIGATION
  ======================================= */

  function handleKey(event, index) {

    if (

      event.key === 'Backspace' &&

      !code[index] &&

      index > 0

    ) {

      event.preventDefault();

      setCode((old) =>

        old.map((digit, i) =>

          i === index - 1 ? '' : digit

        )

      );

      focusBox(index - 1);

    } else if (

      event.key === 'ArrowLeft' ||

      event.key === 'ArrowRight'

    ) {

      event.preventDefault();

      focusBox(

        index +

        (event.key === 'ArrowLeft' ? -1 : 1)

      );

    }

  }

  /* =======================================
     VERIFY OTP
  ======================================= */

  function handleVerify(event) {

    event.preventDefault();

    if (!email) {

      setMessage({

        type: 'error',

        text:
          'Please register your email address first.'

      });

      return;

    }

    if (code.join('').length !== 6) {

      setMessage({

        type: 'error',

        text:
          'Please enter all six digits.'

      });

      return;

    }

    if (code.join('') !== DEMO_CODE) {

      setMessage({

        type: 'error',

        text:
          'Incorrect demo code. Please try again.'

      });

      return;

    }

    /*
      Frontend demonstration only.

      Replace this comparison with real
      server-side verification before
      production deployment.
    */

    navigate('/select-role' + suffix);

  }

  /* =======================================
     RESEND OTP
  ======================================= */

  function resendCode() {

    if (seconds > 0 || !email) return;

    setCode(blankCode());

    setDeadline(Date.now() + 30000);

    setSeconds(30);

    setMessage({

      type: 'info',

      text:
        'Demo code reset. Use 472916. No email was sent.'

    });

    focusBox(0);

  }

  const RootElement = overlay ? 'div' : 'main';

  return (

    <RootElement
      className={
        `sportix-verify${overlay ? ' svf-overlay' : ''}`
      }
      role={overlay ? 'presentation' : undefined}
    >

      <div
        className={
          `svf-layout${overlay ? ' svf-dialog' : ''}`
        }
        role={overlay ? 'dialog' : undefined}
        aria-modal={overlay ? 'true' : undefined}
        aria-labelledby={overlay ? 'svf-otp-title' : undefined}
      >

        {overlay && (
          <button
            type="button"
            className="svf-close"
            aria-label="Close verification"
            onClick={onClose}
          >
            <X size={21} />
          </button>
        )}

        {/* ==================================
            01. PAGE HEADING
        ================================== */}

        <div className="svf-heading">

          {/* EDITABLE BRAND NAME */}

          <a
            href="#/"
            className="svf-logo"
            aria-label={`${BRAND_NAME} home`}
            style={{
              color: '#0B1D33',
              fontSize: '28px',
              fontWeight: 850,
              letterSpacing: '-0.8px',
              textDecoration: 'none'
            }}
          >

            {BRAND_NAME}

          </a>

          {/* ACCOUNT VERIFICATION LABEL */}

          <p className="svf-eyebrow">

            ACCOUNT VERIFICATION

          </p>

          {/* MAIN TITLE */}

          <h1>

            Verify Your <span>Account</span>

          </h1>

          {/* PAGE DESCRIPTION */}

          <p>

            Verify your email address to continue.

          </p>

        </div>

        {/* ==================================
            02. VERIFICATION CARD
        ================================== */}

        <section className="svf-card">

          {/* LEFT PHONE ILLUSTRATION */}

          <div className="svf-visual">

            <VerificationArt />

          </div>

          {/* ==================================
              RIGHT VERIFICATION FORM
          ================================== */}

          <form
            className="svf-form"
            onSubmit={handleVerify}
          >

            <h2 id="svf-otp-title">

              OTP Verification

            </h2>

            <p className="svf-description">

              {email

                ? 'Enter the 6-digit verification code for:'

                : 'Register your email address before continuing.'

              }

            </p>

            {/* REGISTERED EMAIL ADDRESS */}

            <div className="svf-email-row">

              <div className="svf-email">

                <Mail size={22} />

                <span>

                  {email || 'No email registered'}

                </span>

              </div>

              {overlay ? (
                <button
                  type="button"
                  className="svf-change"
                  onClick={onClose}
                >
                  Change
                </button>
              ) : (
                <a href={'#/register' + suffix}>
                  Change
                </a>
              )}

            </div>

            {/* ==================================
                03. SIX OTP INPUT BOXES
            ================================== */}

            <fieldset className="svf-otp-field">

              <legend>

                Enter OTP Code

              </legend>

              <div className="svf-otp-grid">

                {code.map((digit, index) => (

                  <input

                    key={index}

                    ref={(element) => {

                      inputs.current[index] = element;

                    }}

                    type="text"

                    inputMode="numeric"

                    autoComplete={
                      index === 0
                        ? 'one-time-code'
                        : 'off'
                    }

                    aria-label={
                      `Verification digit ${index + 1}`
                    }

                    value={digit}

                    maxLength={6}

                    onFocus={(event) =>

                      event.target.select()

                    }

                    onChange={(event) =>

                      fillDigits(

                        index,

                        event.target.value

                      )

                    }

                    onKeyDown={(event) =>

                      handleKey(event, index)

                    }

                    onPaste={(event) => {

                      event.preventDefault();

                      fillDigits(

                        index,

                        event.clipboardData.getData('text')

                      );

                    }}

                  />

                ))}

              </div>

            </fieldset>

            {/* ==================================
                04. RESEND OTP
            ================================== */}

            <div className="svf-resend">

              <span>

                Didn't receive the code?

              </span>

              <button

                type="button"

                onClick={resendCode}

                disabled={seconds > 0 || !email}

              >

                Resend OTP

              </button>

              {seconds > 0 && (

                <span>

                  in {seconds}s

                </span>

              )}

            </div>

            {/* ==================================
                05. VALIDATION MESSAGE
            ================================== */}

            {message && (

              <p

                className={
                  `svf-message ${message.type}`
                }

                role="alert"

              >

                {message.text}

              </p>

            )}

            {/* ==================================
                06. VERIFY AND CONTINUE BUTTON
            ================================== */}

            <button

              type="submit"

              className="svf-primary"

            >

              <ShieldCheck size={22} />

              Verify &amp; Continue

              <ArrowRight size={20} />

            </button>

            {/* ==================================
                07. BACK TO LOGIN BUTTON
            ================================== */}

            <a

              className="svf-secondary"

              href={'#/login' + suffix}

            >

              <ArrowLeft size={20} />

              Back to Login

            </a>

            {/* DEMO VERIFICATION NOTE */}

            <p className="svf-demo">

              Demo only: use <strong>472916</strong>.

              {' '}No real email is sent.

            </p>

          </form>

        </section>

      </div>

    </RootElement>

  );

}
