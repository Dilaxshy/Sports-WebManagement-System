
import React, { useState } from 'react';

import {
  UserRound,
  Building2,
  School,
  Trophy,
  Check,
  ArrowRight,
  Ticket,
} from 'lucide-react';

import { go } from '../../constants/data';
import { BRAND_NAME } from '../../constants/brand';

import './SelectRole.css';

/* =========================================
   AVAILABLE PUBLIC USER ROLES
========================================= */

const roles = [
  {
    id: 'customer',
    title: 'Player / Customer',
    description:
      'Find sports venues and book courts.',
    icon: UserRound,
    route: '/onboarding/customer',
  },
  {
    id: 'owner',
    title: 'Venue Owner',
    description:
      'List facilities and manage bookings.',
    icon: Building2,
    route: '/onboarding/owner',
  },
  {
    id: 'school',
    title: 'School Administrator',
    description:
      'Manage school sports and student achievements.',
    icon: School,
    route: '/onboarding/school',
  },
  {
    id: 'organizer',
    title: 'Event Organizer',
    description:
      'Organize tournaments and competitions.',
    icon: Trophy,
    route: '/onboarding/organizer',
  },
];

/* =========================================
   DECORATIVE CORNER CURVES

   No brand names or logos.
   Created using SVG.
========================================= */

function CornerDecoration({ position }) {

  return (

    <svg
      className={`srole-corner srole-corner-${position}`}
      viewBox="0 0 400 260"
      aria-hidden="true"
    >

      <defs>

        <linearGradient
          id={`srole-orange-${position}`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >

          <stop
            offset="0%"
            stopColor="#FF9B24"
          />

          <stop
            offset="48%"
            stopColor="#F56600"
          />

          <stop
            offset="100%"
            stopColor="#A83C00"
          />

        </linearGradient>

      </defs>

      {/* DARK ORANGE CURVE */}

      <path
        d="M0 0 H400
           C230 12 112 101 0 260 Z"
        fill="#A83C00"
      />

      {/* MAIN ORANGE CURVE */}

      <path
        d="M0 0 H280
           C152 32 64 121 0 218 Z"
        fill={`url(#srole-orange-${position})`}
      />

      {/* LIGHT ORANGE BORDER */}

      <path
        d="M0 218
           C82 111 166 26 280 0"
        fill="none"
        stroke="#FFB45F"
        strokeWidth="2.5"
      />

      {/* SUBTLE DECORATIVE LINE */}

      <path
        d="M0 257
           C115 105 238 15 400 0"
        fill="none"
        stroke="#F56600"
        strokeWidth="1"
        opacity="0.7"
      />

    </svg>

  );

}

/* =========================================
   MAIN ROLE SELECTION PAGE
========================================= */

export default function SelectRole({

  path = '/select-role',

  go: navigate = go,

}) {

  /* =======================================
     SELECTED ROLE STATE
  ======================================= */

  const [selectedRole, setSelectedRole] =
    useState('customer');

  const [message, setMessage] =
    useState('');

  const currentRole = roles.find(
    (role) => role.id === selectedRole
  );

  const isBooking = new URLSearchParams(
    path.split('?')[1] || ''
  ).has('booking');

  const bookingSuffix =
    isBooking ? '?booking' : '';

  /* =======================================
     HANDLE ROLE SELECTION
  ======================================= */

  function handleRoleChange(roleId) {

    setSelectedRole(roleId);

    setMessage('');

  }

  /* =======================================
     CONTINUE TO ROLE-SPECIFIC ONBOARDING
  ======================================= */

  function handleContinue(event) {

    event.preventDefault();

    if (!currentRole) {

      setMessage(
        'Please select a role before continuing.'
      );

      return;

    }

    /*
      DEMO ONLY:

      Store the selected onboarding preference.

      This does not grant any role permissions
      or provide access to privileged dashboards.

      Actual role assignment must be performed
      by the backend after verification.
    */

    try {

      sessionStorage.setItem(
        'sportix-demo-selected-role',
        currentRole.id
      );

    } catch {

      setMessage(
        'Browser storage is unavailable. Please enable it and try again.'
      );

      return;

    }

    /*
      Preserve the booking destination when
      a customer registers during checkout.
    */

    const suffix =
      currentRole.id === 'customer'
        ? bookingSuffix
        : '';

    navigate(currentRole.route + suffix);

  }

  /* =======================================
     INVITATION CODE
  ======================================= */

  function handleInvitation() {

    navigate(
      '/accept-invitation' + bookingSuffix
    );

  }

  return (

    <main className="sportix-role-selection">

      {/* ==================================
          01. SPORTS BACKGROUND
      ================================== */}

      <div
        className="srole-background"
        aria-hidden="true"
      />

      <div
        className="srole-background-overlay"
        aria-hidden="true"
      />

      {/* ORANGE CORNER DECORATIONS */}

      <CornerDecoration position="top" />

      <CornerDecoration position="bottom" />

      {/* ==================================
          02. GLASS EFFECT MAIN PANEL
      ================================== */}

      <section
        className="srole-panel"
        aria-labelledby="srole-title"
      >

        {/* SUBTLE GRID DECORATION */}

        <div
          className="srole-grid-decoration"
          aria-hidden="true"
        />

        {/* ==================================
            03. EDITABLE BRAND NAME
        ================================== */}

        <a
          href="#/"
          className="srole-brand"
          aria-label={`${BRAND_NAME} home`}
        >

          {BRAND_NAME}

        </a>

        {/* ==================================
            04. REGISTRATION PROGRESS
        ================================== */}

        <div className="srole-progress">

          <p>

            <span>STEP 3 OF 4</span>

            {' — ACCOUNT SETUP'}

          </p>

          <div
            className="srole-progress-track"
            role="progressbar"
            aria-label="Account setup progress"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={3}
          >

            {[1, 2, 3, 4].map((step) => (

              <span
                key={step}
                className={
                  step <= 3
                    ? 'srole-progress-active'
                    : ''
                }
              />

            ))}

          </div>

        </div>

        {/* ==================================
            05. PAGE HEADING
        ================================== */}

        <div className="srole-heading">

          <h1 id="srole-title">

            Choose Your <span>Role</span>

          </h1>

          <p>

            How would you like to use our platform?

          </p>

        </div>

        {/* ==================================
            06. ROLE SELECTION FORM
        ================================== */}

        <form
          className="srole-form"
          onSubmit={handleContinue}
        >

          <fieldset className="srole-fieldset">

            <legend className="srole-sr-only">

              Select your preferred role

            </legend>

            <div className="srole-cards">

              {roles.map((role) => {

                const Icon = role.icon;

                const active =
                  selectedRole === role.id;

                return (

                  <label
                    key={role.id}
                    className={
                      `srole-card${active ? ' is-active' : ''}`
                    }
                  >

                    {/* ACCESSIBLE RADIO INPUT */}

                    <input
                      type="radio"
                      name="selectedRole"
                      value={role.id}
                      checked={active}
                      onChange={() =>
                        handleRoleChange(role.id)
                      }
                      className="srole-native-radio"
                    />

                    {/* TOP RIGHT CHECK MARK */}

                    {active && (

                      <span
                        className="srole-selected-check"
                        aria-hidden="true"
                      >

                        <Check
                          size={22}
                          strokeWidth={3}
                        />

                      </span>

                    )}

                    {/* ROLE ICON */}

                    <div className="srole-icon">

                      <Icon
                        size={53}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />

                    </div>

                    {/* ROLE TITLE */}

                    <h2>

                      {role.title}

                    </h2>

                    {/* ROLE DESCRIPTION */}

                    <p>

                      {role.description}

                    </p>

                    {/* BOTTOM RADIO INDICATOR */}

                    <span
                      className="srole-radio"
                      aria-hidden="true"
                    >

                      {active && <span />}

                    </span>

                  </label>

                );

              })}

            </div>

          </fieldset>

          {/* VALIDATION MESSAGE */}

          {message && (

            <p
              className="srole-message"
              role="alert"
            >

              {message}

            </p>

          )}

          {/* ==================================
              07. CONTINUE BUTTON
          ================================== */}

          <div className="srole-actions">

            <button
              type="submit"
              className="srole-continue"
            >

              <span>

                Continue as {currentRole?.title || 'Selected Role'}

              </span>

              <ArrowRight
                size={27}
                strokeWidth={2.5}
              />

            </button>

            {/* OR DIVIDER */}

            <div className="srole-divider">

              <span />

              <p>or</p>

              <span />

            </div>

            {/* ==================================
                08. INVITATION CODE BUTTON
            ================================== */}

            <button
              type="button"
              className="srole-invitation"
              onClick={handleInvitation}
            >

              <Ticket
                size={26}
                strokeWidth={1.8}
              />

              <span>

                Use Invitation Code

              </span>

            </button>

          </div>

        </form>

      </section>

    </main>

  );

}