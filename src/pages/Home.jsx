
import React from 'react';

import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  CreditCard,
  Trophy,
  Search,
  LayoutDashboard,
  ClipboardList,
  Users,
  BarChart3,
  Zap,
  Tag,
  CalendarCheck,
  CircleX,
  GraduationCap,
  PlayCircle,
  Dribbble,
  Target,
  CircleDot,
  Goal,
  ChevronRight,
  CheckSquare,
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Searchbar from '../components/Searchbar';
import Cards from '../components/Cards';

import { useApp } from '../context/AppContext';

import {
  go as navigate,
  sports as defaultSports,
  imgs as defaultImages,
} from '../constants/data';

import './Home.css';

/* =========================================
   REUSABLE BUTTON
========================================= */

function HomeButton({
  children,
  onClick,
  outline = false,
}) {
  return (
    <button
      type="button"
      className={`spx-btn ${outline ? 'spx-outline' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionTitle({
  title,
  sub,
  center = false,
}) {
  return (
    <div
      className={`spx-heading ${
        center ? 'spx-heading-center' : ''
      }`}
    >
      <div className="spx-heading-line">

        <span className="spx-line" />

        <h2>{title}</h2>

        {center && <span className="spx-line" />}

      </div>

      {sub && <p>{sub}</p>}

    </div>
  );
}

/* =========================================
   HOME PAGE DATA
========================================= */

const benefits = [
  [
    CalendarDays,
    'Real-Time Availability',
    'Check and book instantly',
  ],
  [
    ShieldCheck,
    'Verified Venues',
    'Trusted and quality facilities',
  ],
  [
    CreditCard,
    'Secure Payments',
    'Multiple payment options',
  ],
  [
    Zap,
    'Instant Confirmation',
    'Get booking details right away',
  ],
];

const sportIcons = [
  Goal,
  Trophy,
  Target,
  CircleDot,
  Dribbble,
  Target,
  CircleDot,
];

const steps = [
  [
    Search,
    '01',
    'Discover',
    'Find a sports venue based on your preferred sport.',
  ],
  [
    CalendarDays,
    '02',
    'Reserve',
    'Select your court, date and available time slot.',
  ],
  [
    Trophy,
    '03',
    'Play',
    'Complete your reservation and enjoy your game.',
  ],
];

const whyFeatures = [
  [
    CalendarDays,
    'Real-Time Court Availability',
    'Check live slots and book instantly.',
  ],
  [
    Tag,
    'Transparent Pricing',
    'Clear and upfront venue rates.',
  ],
  [
    ShieldCheck,
    'Verified Venue Listings',
    'Trusted and approved sports facilities.',
  ],
  [
    CalendarCheck,
    'Convenient Booking Management',
    'View, modify or cancel your bookings easily.',
  ],
  [
    CreditCard,
    'Secure Payment Options',
    'Pay safely with multiple methods.',
  ],
  [
    CircleX,
    'Clear Cancellation Policies',
    'Flexible and fair cancellation terms.',
  ],
];

const partnerFeatures = [
  [
    CalendarDays,
    'Manage court availability',
  ],
  [
    Users,
    'Organize reservations',
  ],
  [
    BarChart3,
    'Reach more customers',
  ],
];

const futureModules = [
  {
    icon: CalendarDays,
    title: 'Sports Facility Booking',
    desc: 'Discover, reserve and play at sports venues.',
    badge: 'Core Platform',
    type: 'core',
  },
  {
    icon: GraduationCap,
    title: 'Student Sports Achievements',
    desc: 'Digitally record and manage student sports achievements.',
    badge: 'Proposed Module',
    type: 'proposed',
  },
  {
    icon: Trophy,
    title: 'Sports Event Score Tracking',
    desc: 'Organize sports events and track match scores in real time.',
    badge: 'Proposed Module',
    type: 'proposed',
  },
];

const faqItems = [
  [
    'How do I book a sports venue?',
    'Choose a venue, select your court, date and time slot, and proceed to checkout.',
  ],
  [
    'Can I check court availability before booking?',
    'Available slots are displayed in the booking panel before you confirm.',
  ],
  [
    'What payment methods are supported?',
    'Payment options depend on the selected venue and its supported payment methods.',
  ],
  [
    'How can I cancel my reservation?',
    'Open My Bookings, select an eligible reservation and choose Cancel.',
  ],
  [
    'How can I register my sports venue?',
    'Submit a venue partner application through the Become a Partner page once available.',
  ],
  [
    'Can I use Sportix on my mobile phone?',
    'Yes. Sportix is designed to work on mobile phones, tablets and desktop computers.',
  ],
];

/* =========================================
   VENUE DASHBOARD PREVIEW
========================================= */

function DashboardPreview() {
  return (
    <div
      className="spx-dashboard-preview"
      aria-label="Illustrative venue dashboard"
    >

      <aside className="spx-preview-sidebar">

        <div className="spx-preview-logo">
          <span>S</span> Sportix
        </div>

        <div className="spx-preview-active">
          <LayoutDashboard />
          Dashboard
        </div>

        <div>
          <CalendarDays />
          Bookings
        </div>

        <div>
          <Target />
          Venues
        </div>

        <div>
          <ClipboardList />
          Availability
        </div>

        <div>
          <BarChart3 />
          Reports
        </div>

      </aside>

      <div className="spx-preview-content">

        <div className="spx-preview-header">

          <strong>Venue Dashboard</strong>

          <small>Preview</small>

        </div>

        <div className="spx-preview-stats">

          <div>
            <small>Today's Bookings</small>
            <strong>24</strong>
          </div>

          <div>
            <small>Upcoming</small>
            <strong>18</strong>
          </div>

          <div>
            <small>Revenue</small>
            <strong>LKR 72,000</strong>
          </div>

        </div>

        <div
          className="spx-preview-chart"
          aria-hidden="true"
        >

          {[
            30, 45, 35, 60, 48, 72,
            58, 85, 70, 92, 80, 100,
          ].map((height, index) => (
            <div
              key={index}
              style={{ height: `${height}%` }}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

/* =========================================
   MAIN HOME PAGE
========================================= */

export default function Home({
  path = '/',
  header,
  footer,
  searchbar,
  venueCards,
  setSport: externalSetSport,
  sports = defaultSports,
  imgs = defaultImages,
  go = navigate,
}) {

  const app = useApp();

  const setSport =
    externalSetSport || app?.setSport;

  function browseVenues(
    selectedSport = 'All Sports'
  ) {
    setSport?.(selectedSport);

    if (!externalSetSport) {
      app?.setQuery?.('');
      app?.setLocation?.('Jaffna, Sri Lanka');
    }

    go('/venues');
  }

  function scrollToHow() {
    document
      .getElementById('how')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
  }

  function handlePageClick(event) {
    const link = event.target.closest?.(
      'a[href="#/#how"]'
    );

    if (link) {
      event.preventDefault();
      scrollToHow();
    }
  }

  return (
    <div
      className="sportix-home"
      onClick={handlePageClick}
    >

      {/* ==================================
          01. NAVIGATION HEADER
      ================================== */}

      {header ?? <Header path={path} />}

      {/* ==================================
          02. HERO SECTION
      ================================== */}

      <section className="spx-hero">

        <img
          src="/images/hero.jpg"
          alt="Badminton racket and shuttlecock on a sports court"
          className="spx-hero-photo"
          fetchPriority="high"
        />

        <div
          className="spx-hero-overlay"
          aria-hidden="true"
        />

        <div
          className="spx-hero-shape"
          aria-hidden="true"
        />

        <div className="spx-hero-inner">

          <div className="spx-hero-content">

            <span className="spx-hero-label">
              THE SMARTER WAY TO PLAY
            </span>

            <h1>
              Book Sports
              <br />
              Venues Online
            </h1>

            <p>
              Discover and book badminton, futsal,
              cricket, and more at the best venues
              near you.
            </p>

            <div className="spx-hero-buttons">

              <HomeButton
                onClick={() => browseVenues()}
              >
                Explore Venues
                <ArrowRight size={16} />
              </HomeButton>

              <HomeButton
                outline
                onClick={scrollToHow}
              >
                <PlayCircle size={17} />
                How It Works
              </HomeButton>

            </div>

          </div>

        </div>

      </section>

      <main className="spx-main">

        {/* ================================
            03. SEARCH BAR
        ================================ */}

        <div className="spx-search">

          {searchbar ?? <Searchbar />}

        </div>

        {/* ================================
            04. BENEFITS BAR
        ================================ */}

        <div className="spx-benefits">

          {benefits.map(([Icon, title, desc]) => (

            <div
              className="spx-benefit"
              key={title}
            >

              <Icon />

              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>

            </div>

          ))}

        </div>

        {/* ================================
            05. FIND YOUR GAME
        ================================ */}

        <section className="spx-section">

          <SectionTitle
            center
            title={
              <>
                Find Your{' '}
                <span className="spx-accent">
                  Game
                </span>
              </>
            }
            sub="Explore sports facilities that match your passion."
          />

          <div className="spx-sports-grid">

            {sports.map((sport, index) => {

              const Icon =
                sportIcons[index] || Trophy;

              return (

                <button
                  type="button"
                  className="spx-sport-card"
                  key={sport}
                  onClick={() =>
                    browseVenues(sport)
                  }
                >

                  <img
                    src={`/images/${imgs[index]}.jpg`}
                    alt={sport}
                    loading="lazy"
                  />

                  <div className="spx-sport-label">

                    <Icon size={20} />

                    <strong>{sport}</strong>

                  </div>

                </button>

              );
            })}

          </div>

        </section>

        {/* ================================
            06. FEATURED VENUES
        ================================ */}

        <section className="spx-section">

          <div className="spx-section-row">

            <SectionTitle
              title={
                <>
                  Exceptional{' '}
                  <span className="spx-accent">
                    Places to Play
                  </span>
                </>
              }
              sub="Discover participating sports venues in Jaffna and the Northern Province."
            />

            <button
              type="button"
              className="spx-view-all"
              onClick={() => browseVenues()}
            >
              View All Venues
              <ArrowRight size={15} />
            </button>

          </div>

          <div className="spx-venues">

            {venueCards ?? <Cards />}

          </div>

        </section>

        {/* ================================
            07. HOW IT WORKS
        ================================ */}

        <section
          className="spx-section"
          id="how"
        >

          <SectionTitle
            title="From Search to Game Time"
          />

          <div className="spx-steps">

            {steps.map(
              ([Icon, number, title, desc], index) => (

                <React.Fragment key={number}>

                  <div className="spx-step">

                    <div className="spx-step-icon">
                      <Icon />
                    </div>

                    <span className="spx-step-number">
                      {number}
                    </span>

                    <div className="spx-step-copy">

                      <h3>{title}</h3>

                      <p>{desc}</p>

                    </div>

                  </div>

                  {index < steps.length - 1 && (

                    <ChevronRight
                      className="spx-step-arrow"
                    />

                  )}

                </React.Fragment>

              )
            )}

          </div>

        </section>

        {/* ================================
            08. WHY CHOOSE SPORTIX
        ================================ */}

        <section className="spx-section spx-why">

          <img
            src="/images/court.jpg"
            alt="Sports court"
            className="spx-why-image"
            loading="lazy"
          />

          <div className="spx-why-content">

            <SectionTitle
              title={
                <>
                  Why Choose{' '}
                  <span className="spx-accent">
                    Sportix?
                  </span>
                </>
              }
            />

            <div className="spx-why-grid">

              {whyFeatures.map(
                ([Icon, title, desc]) => (

                  <div
                    className="spx-why-item"
                    key={title}
                  >

                    <Icon />

                    <div>
                      <strong>{title}</strong>
                      <p>{desc}</p>
                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </section>

        {/* ================================
            09. VENUE PARTNER BANNER
        ================================ */}

        <section className="spx-section spx-partner">

          <div className="spx-partner-content">

            <h2>
              Your Venue.{' '}
              <span>More Opportunities.</span>
            </h2>

            <p>
              Connect your sports facility with local
              players and manage reservations through
              one centralized platform.
            </p>

            <div className="spx-partner-features">

              {partnerFeatures.map(
                ([Icon, title]) => (

                  <div key={title}>

                    <Icon />

                    <span>{title}</span>

                  </div>

                )
              )}

            </div>

            <div className="spx-partner-buttons">

              <HomeButton
                onClick={() =>
                  go('/become-a-partner')
                }
              >
                Become a Venue Partner
                <ArrowRight size={15} />
              </HomeButton>

              <HomeButton
                outline
                onClick={() => go('/about')}
              >
                Learn More
              </HomeButton>

            </div>

          </div>

          <DashboardPreview />

        </section>

        {/* ================================
            10. FUTURE SPORTS MODULES
        ================================ */}

        <section className="spx-section spx-future">

          <SectionTitle
            title="Building the Future of Sports"
            sub="A growing digital sports ecosystem for players, schools and sports organizers."
          />

          <div className="spx-future-grid">

            {futureModules.map((item) => {

              const Icon = item.icon;

              return (

                <article
                  className="spx-future-card"
                  key={item.title}
                >

                  <Icon className="spx-future-icon" />

                  <div className="spx-future-copy">

                    <div className="spx-future-title">

                      <h3>{item.title}</h3>

                      <span
                        className={`spx-module-badge ${item.type}`}
                      >
                        {item.badge}
                      </span>

                    </div>

                    <p>{item.desc}</p>

                  </div>

                </article>

              );

            })}

          </div>

        </section>

        {/* ================================
            11. FREQUENTLY ASKED QUESTIONS
        ================================ */}

        <section className="spx-section spx-faq">

          <div className="spx-faq-left">

            <SectionTitle
              title="Frequently Asked Questions"
              sub="Quick answers to common questions about Sportix."
            />

            <img
              src="/images/badminton.jpg"
              className="spx-faq-image"
              alt="Badminton"
              loading="lazy"
            />

          </div>

          <div className="spx-faq-right">

            {faqItems.map(([question, answer]) => (

              <details
                className="spx-faq-item"
                key={question}
              >

                <summary>{question}</summary>

                <p>{answer}</p>

              </details>

            ))}

          </div>

        </section>

      </main>

      {/* ==================================
          12. FINAL CALL TO ACTION
      ================================== */}

      <section className="spx-ready">

        <img
          src="/images/tennis.jpg"
          alt=""
          className="spx-ready-image"
          loading="lazy"
        />

        <div
          className="spx-ready-overlay"
          aria-hidden="true"
        />

        <div className="spx-ready-content">

          <h2>Ready for Your Next Game?</h2>

          <p>
            Find the right venue and make every
            game count.
          </p>

        </div>

        <HomeButton
          onClick={() => browseVenues()}
        >
          Find a Court
          <ArrowRight size={15} />
        </HomeButton>

      </section>

      {/* ==================================
          13. FOOTER
      ================================== */}

      {footer ?? <Footer />}

    </div>
  );
}
