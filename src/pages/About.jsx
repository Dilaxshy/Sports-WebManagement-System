
import React from 'react';

import {
  ArrowRight,
  Target,
  Eye,
  Gem,
  Check,
  CalendarDays,
  ShieldCheck,
  Users,
  TrendingUp,
  Flag,
  Rocket,
  Layers,
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';

import { go } from '../constants/data';

import '../about.css';

/* ==========================================
   OUR VALUES
========================================== */

const values = [
  {
    title: 'Accessibility',
    description: 'Sports for everyone',
  },
  {
    title: 'Reliability',
    description: 'A trusted and seamless experience',
  },
  {
    title: 'Community',
    description: 'Empowering local sports',
  },
  {
    title: 'Growth',
    description: 'Supporting a stronger sports culture',
  },
];

/* ==========================================
   WHAT WE DO
========================================== */

const services = [
  {
    icon: CalendarDays,
    title: 'Venue Booking',
    description:
      'Discover and book sports venues with ease.',
  },
  {
    icon: ShieldCheck,
    title: 'Venue Management',
    description:
      'Help venue owners manage reservations and availability.',
  },
  {
    icon: Users,
    title: 'Sports Community',
    description:
      'Connect players, schools and sports organizers.',
  },
  {
    icon: TrendingUp,
    title: 'Future Sports Services',
    description:
      'Expand into achievements, events and score tracking.',
  },
];

/* ==========================================
   OUR JOURNEY
========================================== */

const journey = [
  {
    icon: Flag,
    title: 'The Idea',
    description:
      'A vision to connect sports and technology.',
  },
  {
    icon: Rocket,
    title: 'Platform Development',
    description:
      'Building a reliable and user-friendly booking platform.',
  },
  {
    icon: Layers,
    title: 'Initial Launch',
    description:
      'Venue booking in Jaffna and surrounding areas.',
  },
  {
    icon: Layers,
    title: 'Future Expansion',
    description:
      'Student achievements, event management and score tracking.',
  },
];

/* ==========================================
   MAIN ABOUT PAGE
========================================== */

export default function About({
  path = '/about',
  header,
  footer,
}) {

  function scrollToJourney() {
    document
      .getElementById('about-journey')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
  }

  return (
    <div className="sportix-about">

      {/* ==================================
          01. HEADER
      ================================== */}

      {header ?? <Header path={path} />}

      <main className="about-page">

        {/* ================================
            02. HERO SECTION
        ================================ */}

        <section className="about-hero">

          <img
            src="/images/hero.jpg"
            alt=""
            className="about-hero-image"
            fetchPriority="high"
          />

          <div
            className="about-hero-overlay"
            aria-hidden="true"
          />

          <div className="about-hero-inner">

            <div className="about-eyebrow">
              ABOUT US
              <span />
            </div>

            <h1>
              The Story Behind
              <br />
              <em>Sportix</em>
            </h1>

            <p>
              A centralized sports platform to
              discover, book and
              <br className="desktop-break" />
              manage sports venues in Jaffna and
              the Northern Province.
            </p>

          </div>

        </section>

        <div className="about-content">

          {/* ==============================
              03. ABOUT SPORTIX
          ============================== */}

          <section className="about-intro">

            <div className="about-copy">

              <h2>
                <span className="about-rule" />

                <span>
                  About <strong>Sportix</strong>
                </span>
              </h2>

              <p>
                Sportix is a digital sports platform
                designed to make sports venue
                discovery, booking and management
                simple, convenient and accessible
                for everyone in Jaffna and the
                Northern Province.
              </p>

              <p>
                We connect players, venue owners,
                schools and sports organizers
                through one unified platform,
                creating a more active and
                connected sports community.
              </p>

              <Button onClick={scrollToJourney}>
                Our Vision
                <ArrowRight size={17} />
              </Button>

            </div>

            <div className="about-intro-photo">

              <img
                src="/images/about.jpg"
                alt="Football on an indoor sports field"
                loading="lazy"
              />

            </div>

          </section>

          {/* ==============================
              04. MISSION, VISION AND VALUES
          ============================== */}

          <section className="about-pillars">

            {/* OUR MISSION */}

            <article className="about-pillar">

              <Target className="pillar-icon" />

              <h3>Our Mission</h3>

              <p>
                To provide a reliable and
                user-friendly platform that
                simplifies sports venue booking
                and helps grow a vibrant sports
                community.
              </p>

            </article>

            {/* OUR VISION */}

            <article className="about-pillar vision">

              <Eye className="pillar-icon" />

              <h3>Our Vision</h3>

              <p>
                To become the leading digital
                sports ecosystem in the Northern
                Province, empowering individuals,
                schools and organizations
                through sports.
              </p>

            </article>

            {/* OUR VALUES */}

            <article className="about-pillar">

              <Gem className="pillar-icon" />

              <h3>Our Values</h3>

              <ul>

                {values.map((item) => (

                  <li key={item.title}>

                    <Check aria-hidden="true" />

                    <span>
                      <strong>{item.title}</strong>
                      {' – '}
                      {item.description}
                    </span>

                  </li>

                ))}

              </ul>

            </article>

          </section>

          {/* ==============================
              05. WHAT WE DO
          ============================== */}

          <section className="about-services">

            <div className="about-section-heading">

              <h2>
                <span className="about-rule" />
                What We Do
              </h2>

              <p>
                Sportix brings together the key tools
                and services needed to
                <br className="desktop-break" />
                play, manage and grow sports in one
                place.
              </p>

            </div>

            <div className="about-service-grid">

              {services.map(
                ({ icon: Icon, title, description }) => (

                  <article
                    className="about-service"
                    key={title}
                  >

                    <Icon aria-hidden="true" />

                    <h3>{title}</h3>

                    <p>{description}</p>

                  </article>

                )
              )}

            </div>

          </section>

        </div>

        {/* ================================
            06. OUR JOURNEY
        ================================ */}

        <section
          className="about-journey-section"
          id="about-journey"
        >

          <div className="about-journey">

            <div className="about-journey-photo">

              <img
                src="/images/hero.jpg"
                alt="Badminton shuttlecock on an indoor court"
                loading="lazy"
              />

            </div>

            <div className="journey-content">

              <h2>
                <span className="about-rule" />
                Our Journey
              </h2>

              <p>
                Sportix began with a simple idea —
                to make sports more accessible through
                technology. From a venue booking
                platform, we are growing into a
                complete digital sports ecosystem
                for the Northern Province.
              </p>

              <div className="journey-timeline">

                {journey.map(
                  ({ icon: Icon, title, description }) => (

                    <article key={title}>

                      <div className="journey-marker">

                        <Icon aria-hidden="true" />

                      </div>

                      <h3>{title}</h3>

                      <p>{description}</p>

                    </article>

                  )
                )}

              </div>

            </div>

          </div>

        </section>

        {/* ================================
            07. SPORTS COMMUNITY BANNER
        ================================ */}

        <div className="about-bottom">

          <section className="about-cta">

            <img
              src="/images/about.jpg"
              alt=""
              className="about-cta-image"
              loading="lazy"
            />

            <div
              className="about-cta-overlay"
              aria-hidden="true"
            />

            <div className="about-cta-copy">

              <h2>
                Be Part of Our
                <br />
                <em>Sports</em> Community
              </h2>

              <p>
                Discover venues, book your court
                and play your favorite sports
                with Sportix.
              </p>

            </div>

            <div className="about-cta-action">

              <Button onClick={() => go('/venues')}>

                Book a Venue

                <ArrowRight size={18} />

              </Button>

            </div>

          </section>

        </div>

      </main>

      {/* ==================================
          08. FOOTER
      ================================== */}

      {footer ?? <Footer />}

    </div>
  );
}
