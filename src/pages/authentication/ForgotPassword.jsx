
import React, {
  useEffect,
  useRef,
  useState
} from 'react';

import {
  KeyRound,
  LockKeyhole,
  Mail,
  Send,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Check,
  X,
  RefreshCw,
  ShieldCheck
} from 'lucide-react';

import './ForgotPassword.css';

/* =========================================
   DEMO CONFIGURATION
========================================= */

const DEMO_CODE = '472916';

const emptyCode = () => Array(6).fill('');

/* =========================================
   EMAIL ILLUSTRATION

   No embedded brand name or logo.
========================================= */

function EmailIllustration() {
  return (
    <svg
      className="spr-illustration"
      viewBox="0 0 300 165"
      aria-hidden="true"
    >
      <ellipse
        cx="150"
        cy="156"
        rx="140"
        ry="10"
        fill="#DDE5EF"
      />

      <path
        d="M55 72 L150 20 L245 72 V145 H55 Z"
        fill="#A83C00"
      />

      <g transform="rotate(-7 150 80)">

        <rect
          x="89"
          y="15"
          width="122"
          height="118"
          rx="11"
          fill="#FFFFFF"
          stroke="#0B1D33"
          strokeWidth="4"
        />

        <rect
          x="105"
          y="45"
          width="90"
          height="32"
          rx="8"
          fill="#FFF0E4"
        />

        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle
            key={i}
            cx={118 + i * 13}
            cy="61"
            r="4"
            fill="#0B1D33"
          />
        ))}

      </g>

      <path
        d="M55 72 L150 120 L245 72
           V143 Q245 155 233 155
           H67 Q55 155 55 143 Z"
        fill="#F56600"
      />

      <path
        d="M55 145 L150 100 L245 145
           Q245 155 233 155 H67
           Q55 155 55 145 Z"
        fill="#FF9B48"
      />

      <path
        d="M40 40 L27 26
           M34 56 L15 53
           M39 73 L23 81"
        stroke="#F56600"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />

    </svg>
  );
}

/* =========================================
   REUSABLE PASSWORD FIELD
========================================= */

function PasswordField({
  id,
  label,
  placeholder,
  value,
  onChange,
  visible,
  onToggle
}) {
  return (
    <div className="spr-field">

      <label htmlFor={id}>
        {label}
      </label>

      <div className="spr-input">

        <LockKeyhole size={21} />

        <input
          id={id}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          autoComplete="new-password"
          minLength={8}
          required
        />

        <button
          type="button"
          className="spr-eye"
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
          aria-pressed={visible}
          onClick={onToggle}
        >
          {visible
            ? <EyeOff size={21} />
            : <Eye size={21} />}
        </button>

      </div>

    </div>
  );
}

/* =========================================
   MAIN PASSWORD RECOVERY MODAL
========================================= */

export default function ForgotPassword({
  onClose,
  initialEmail = ''
}) {

  const dialogRef = useRef(null);

  const emailRef = useRef(null);

  const otpRefs = useRef([]);

  /* =======================================
     PAGE STEPS

     email   = Forgot Password
     reset   = Reset Password
     success = Completion message
  ======================================= */

  const [step, setStep] = useState('email');

  const [email, setEmail] =
    useState(initialEmail);

  const [otp, setOtp] =
    useState(emptyCode);

  const [password, setPassword] =
    useState('');

  const [confirmPassword, setConfirmPassword] =
    useState('');

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [deadline, setDeadline] =
    useState(0);

  const [seconds, setSeconds] =
    useState(0);

  const [message, setMessage] =
    useState('');

  /* =======================================
     OPEN MODAL
  ======================================= */

  useEffect(() => {

    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    emailRef.current?.focus();

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };

  }, []);

  /* =======================================
     FOCUS WHEN STEP CHANGES
  ======================================= */

  useEffect(() => {

    if (step === 'reset') {
      otpRefs.current[0]?.focus();
    }

    if (step === 'email') {
      emailRef.current?.focus();
    }

  }, [step]);

  /* =======================================
     RESEND CODE COUNTDOWN
  ======================================= */

  useEffect(() => {

    if (step !== 'reset') return;

    function tick() {

      setSeconds(
        Math.max(
          0,
          Math.ceil(
            (deadline - Date.now()) / 1000
          )
        )
      );

    }

    tick();

    const timer =
      window.setInterval(tick, 250);

    return () => {
      window.clearInterval(timer);
    };

  }, [deadline, step]);

  /* =======================================
     PASSWORD REQUIREMENTS
  ======================================= */

  const rules = [
    {
      label: 'At least 8 characters',
      valid: password.length >= 8
    },
    {
      label: 'One uppercase letter',
      valid: /[A-Z]/.test(password)
    },
    {
      label: 'One number',
      valid: /[0-9]/.test(password)
    }
  ];

  /* =======================================
     CLOSE POPUP
  ======================================= */

  function closeModal() {

    setPassword('');
    setConfirmPassword('');
    setOtp(emptyCode());

    dialogRef.current?.close();

    onClose?.();

  }

  /* =======================================
     SEND VERIFICATION CODE
  ======================================= */

  function handleSendCode(event) {

    event.preventDefault();

    setMessage('');

    if (!email.trim()) {

      setMessage(
        'Please enter your email address.'
      );

      return;

    }

    /*
      FRONTEND DEMO ONLY.

      Replace this section with the real
      password recovery API later.
    */

    setEmail(email.trim());

    setOtp(emptyCode());

    setPassword('');

    setConfirmPassword('');

    setDeadline(Date.now() + 30000);

    setSeconds(30);

    setStep('reset');

  }

  /* =======================================
     OTP INPUT FOCUS
  ======================================= */

  function focusOtp(index) {

    const nextIndex =
      Math.max(0, Math.min(5, index));

    otpRefs.current[nextIndex]?.focus();

  }

  /* =======================================
     HANDLE OTP INPUT
  ======================================= */

  function handleOtpChange(index, value) {

    const digits = value
      .replace(/[^0-9]/g, '')
      .slice(0, 6);

    setMessage('');

    if (!digits) {

      setOtp((previous) =>
        previous.map((digit, i) =>
          i === index ? '' : digit
        )
      );

      return;

    }

    const start =
      digits.length === 6 ? 0 : index;

    setOtp((previous) => {

      const next = [...previous];

      digits.split('').forEach((digit, i) => {

        if (start + i < 6) {
          next[start + i] = digit;
        }

      });

      return next;

    });

    focusOtp(start + digits.length);

  }

  /* =======================================
     OTP KEYBOARD NAVIGATION
  ======================================= */

  function handleOtpKey(event, index) {

    if (
      event.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {

      event.preventDefault();

      setOtp((previous) =>
        previous.map((digit, i) =>
          i === index - 1 ? '' : digit
        )
      );

      focusOtp(index - 1);

    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusOtp(index - 1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusOtp(index + 1);
    }

  }

  /* =======================================
     RESEND CODE
  ======================================= */

  function resendCode() {

    if (seconds > 0) return;

    setOtp(emptyCode());

    setDeadline(Date.now() + 30000);

    setSeconds(30);

    setMessage('');

    focusOtp(0);

  }

  /* =======================================
     CHANGE EMAIL ADDRESS
  ======================================= */

  function changeEmail() {

    setMessage('');

    setOtp(emptyCode());

    setPassword('');

    setConfirmPassword('');

    setShowPassword(false);

    setShowConfirmPassword(false);

    setStep('email');

  }

  /* =======================================
     RESET PASSWORD
  ======================================= */

  function handleResetPassword(event) {

    event.preventDefault();

    setMessage('');

    if (otp.join('').length !== 6) {

      setMessage(
        'Please enter all six verification digits.'
      );

      return;

    }

    if (otp.join('') !== DEMO_CODE) {

      setMessage(
        'Incorrect demo verification code.'
      );

      return;

    }

    if (!rules.every((rule) => rule.valid)) {

      setMessage(
        'Please meet all password requirements.'
      );

      return;

    }

    if (password !== confirmPassword) {

      setMessage(
        'The passwords do not match.'
      );

      return;

    }

    /*
      DEMO PASSWORD RESET ONLY.

      No actual account password is changed.
      Passwords are not stored in localStorage
      or sessionStorage.
    */

    setPassword('');

    setConfirmPassword('');

    setOtp(emptyCode());

    setStep('success');

  }

  return (

    <dialog
      ref={dialogRef}
      className="sportix-recovery"
      aria-labelledby="spr-title"
      onCancel={(event) => {

        event.preventDefault();

        closeModal();

      }}
    >

      {/* ==================================
          CLOSE BUTTON
      ================================== */}

      <button
        type="button"
        className="spr-close"
        aria-label="Close password recovery"
        onClick={closeModal}
      >

        <X size={23} />

      </button>

      {/* ==================================
          STEP 01 - FORGOT PASSWORD
      ================================== */}

      {step === 'email' && (

        <div className="spr-panel">

          <div className="spr-step-label">

            ACCOUNT RECOVERY · STEP 1 OF 2

          </div>

          <div className="spr-heading-icon">

            <KeyRound size={37} />

          </div>

          <h2 id="spr-title">

            Forgot Password?

          </h2>

          <p className="spr-description">

            No worries! Enter your registered email
            address to continue with password recovery.

          </p>

          <form
            className="spr-form"
            onSubmit={handleSendCode}
          >

            <div className="spr-field">

              <label htmlFor="recovery-email">

                Email Address

              </label>

              <div className="spr-input">

                <Mail size={22} />

                <input
                  ref={emailRef}
                  id="recovery-email"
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

            {message && (

              <p
                className="spr-error"
                role="alert"
              >
                {message}
              </p>

            )}

            <button
              type="submit"
              className="spr-primary"
            >

              <Send size={21} />

              Send Verification Code

              <ArrowRight size={21} />

            </button>

          </form>

          <div className="spr-divider">

            <span />

            <p>or</p>

            <span />

          </div>

          <button
            type="button"
            className="spr-secondary"
            onClick={closeModal}
          >

            <ArrowLeft size={20} />

            Back to Login

          </button>

          <EmailIllustration />

          <p className="spr-demo">

            Demo recovery only. No real email is sent.

          </p>

        </div>

      )}

      {/* ==================================
          STEP 02 - RESET PASSWORD
      ================================== */}

      {step === 'reset' && (

        <div className="spr-panel">

          <div className="spr-step-label">

            ACCOUNT RECOVERY · STEP 2 OF 2

          </div>

          <div className="spr-heading-icon">

            <LockKeyhole size={35} />

          </div>

          <h2 id="spr-title">

            Reset Password

          </h2>

          <p className="spr-description">

            Enter your verification code and
            create a new password.

          </p>

          {/* REGISTERED EMAIL */}

          <div className="spr-email-info">

            <Mail size={19} />

            <span>{email}</span>

            <button
              type="button"
              onClick={changeEmail}
            >
              Change
            </button>

          </div>

          <form
            className="spr-form"
            onSubmit={handleResetPassword}
          >

            {/* SIX OTP BOXES */}

            <fieldset className="spr-otp-field">

              <legend>

                Verification Code

              </legend>

              <div className="spr-otp-grid">

                {otp.map((digit, index) => (

                  <input
                    key={index}

                    ref={(element) => {
                      otpRefs.current[index] = element;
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

                    maxLength={6}

                    value={digit}

                    onFocus={(event) =>
                      event.target.select()
                    }

                    onChange={(event) =>
                      handleOtpChange(
                        index,
                        event.target.value
                      )
                    }

                    onKeyDown={(event) =>
                      handleOtpKey(event, index)
                    }

                    onPaste={(event) => {

                      event.preventDefault();

                      handleOtpChange(
                        index,
                        event.clipboardData.getData('text')
                      );

                    }}
                  />

                ))}

              </div>

            </fieldset>

            {/* RESEND CODE */}

            <div className="spr-resend">

              <button
                type="button"
                onClick={resendCode}
                disabled={seconds > 0}
              >

                Resend Code

              </button>

              {seconds > 0 && (
                <span>in {seconds}s</span>
              )}

            </div>

            {/* NEW PASSWORD */}

            <PasswordField
              id="recovery-password"
              label="New Password"
              placeholder="Enter new password"
              value={password}
              onChange={setPassword}
              visible={showPassword}
              onToggle={() =>
                setShowPassword(
                  (current) => !current
                )
              }
            />

            {/* PASSWORD REQUIREMENTS */}

            <div className="spr-rules">

              {rules.map((rule) => (

                <div
                  key={rule.label}
                  className={
                    rule.valid
                      ? 'spr-rule valid'
                      : 'spr-rule'
                  }
                >

                  {rule.valid
                    ? <Check size={16} />
                    : <span className="spr-rule-dot" />}

                  <span>{rule.label}</span>

                </div>

              ))}

            </div>

            {/* CONFIRM PASSWORD */}

            <PasswordField
              id="recovery-confirm-password"
              label="Confirm New Password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              visible={showConfirmPassword}
              onToggle={() =>
                setShowConfirmPassword(
                  (current) => !current
                )
              }
            />

            {/* PASSWORD MATCH */}

            {confirmPassword && (

              <p
                className={
                  password === confirmPassword
                    ? 'spr-match valid'
                    : 'spr-match invalid'
                }
              >

                {password === confirmPassword
                  ? 'Passwords match'
                  : 'Passwords do not match'}

              </p>

            )}

            {/* ERROR MESSAGE */}

            {message && (

              <p
                className="spr-error"
                role="alert"
              >

                {message}

              </p>

            )}

            {/* RESET BUTTON */}

            <button
              type="submit"
              className="spr-primary"
            >

              <RefreshCw size={22} />

              Reset Password

            </button>

          </form>

          <button
            type="button"
            className="spr-secondary"
            onClick={closeModal}
          >

            <ArrowLeft size={19} />

            Back to Login

          </button>

          <p className="spr-demo">

            Demo OTP: <strong>472916</strong>.
            No actual password is changed.

          </p>

        </div>

      )}

      {/* ==================================
          STEP 03 - SUCCESS MESSAGE
      ================================== */}

      {step === 'success' && (

        <div className="spr-panel spr-success">

          <div className="spr-success-icon">

            <ShieldCheck size={58} />

          </div>

          <h2 id="spr-title">

            Demo Reset Completed!

          </h2>

          <p className="spr-description">

            You have successfully completed the
            password recovery demonstration.
            You can now return to Login.

          </p>

          <button
            type="button"
            className="spr-primary"
            onClick={closeModal}
          >

            Back to Login

            <ArrowRight size={22} />

          </button>

          <p className="spr-demo">

            Actual password recovery requires
            backend authentication.

          </p>

        </div>

      )}

    </dialog>

  );

}
