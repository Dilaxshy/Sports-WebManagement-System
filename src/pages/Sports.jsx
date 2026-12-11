
import React, { useState } from 'react';

import {
  ArrowRight,
  MapPin,
  Search,
  Sun,
  CalendarDays,
  Users,
  Building2,
  Trees,
  Zap,
  Layers,
  PlayCircle,
  Trophy,
  Dumbbell,
  Goal,
  Target,
  CircleDot,
  Dribbble,
  Tag,
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Cards from '../components/Cards';

import { useApp } from '../context/AppContext';
import { go } from '../constants/data';

import '../sports.css';

/* ==========================================
   SPORTS DATA
========================================== */

const sportsData = [
  {
    name: 'Futsal',
    image: 'futsal.jpg',
    icon: Goal,
    description: 'Fast-paced, fun and perfect for teams.',
    popularDescription:
      'A team sport with great indoor courts.',
    price: 3000,
    venues: 12,
  },
  {
    name: 'Badminton',
    image: 'badminton.jpg',
    icon: Trophy,
    description:
      'A popular indoor sport for all skill levels.',
    popularDescription:
      'A great choice for recreational and competitive play.',
    price: 2000,
    venues: 8,
  },
  {
    name: 'Cricket Nets',
    image: 'cricket.jpg',
    icon: Target,
    description:
      'Practice, train and improve your game.',
    popularDescription:
      'Practice and sharpen your cricket skills.',
    price: 2500,
    venues: 7,
  },
  {
    name: 'Tennis',
    image: 'tennis.jpg',
    icon: CircleDot,
    description:
      'A great sport for fitness and friendly matches.',
    popularDescription:
      'Courts for casual and serious players.',
    price: 2500,
    venues: 5,
  },
  {
    name: 'Basketball',
    image: 'basketball.jpg',
    icon: Dribbble,
    description:
      'Team play, fitness and high-energy action.',
  },
  {
    name: 'Table Tennis',
    image: 'table-tennis.jpg',
    icon: Target,
    description:
      'A quick and exciting sport for everyone.',
  },
  {
    name: 'Bowling',
    image: 'bowling.jpg',
    icon: CircleDot,
    description:
      'A fun and social game for friends and families.',
  },
  {
    name: 'Volleyball',
    image: 'volleyball.jpg',
    icon: Dribbble,
    description:
      'A dynamic team sport for all ages.',
  },
];

/* ==========================================
   BROWSE BY EXPERIENCE
========================================== */

const experiences = [
  {
    icon: Building2,
    title: 'Indoor Courts',
    description:
      'Comfortable, all-weather venues for uninterrupted play.',
  },
  {
    icon: Trees,
    title: 'Outdoor Courts',
    description:
      'Open-air courts with a great playing atmosphere.',
  },
  {
    icon: Users,
    title: 'Group Play',
    description:
      'Perfect for friends, teams and office groups.',
  },
  {
    icon: Dumbbell,
    title: 'Training Sessions',
    description:
      'Book for practice, coaching or skill development.',
  },
  {
    icon: CalendarDays,
    title: 'Weekend Games',
    description:
      'Plan and book your next game for the weekend.',
  },
];

/* ==========================================
   BOOKING BENEFITS
========================================== */

const benefits = [
  {
    icon: Search,
    title: 'Easier Discovery',
    description:
      'Find venues tailored to your sport.',
  },
  {
    icon: CalendarDays,
    title: 'Real-Time Availability',
    description:
      'Check court availability and book instantly.',
  },
  {
    icon: Layers,
    title: 'Better Comparison',
    description:
      'Compare venues, prices and facilities easily.',
  },
  {
    icon: Zap,
    title: 'Faster Booking',
    description:
      'Secure your slot in just a few clicks.',
  },
];

/* ==========================================
   REUSABLE SECTION HEADING
========================================== */

function SectionHeading({
  title,
  highlight,
  description,
}) {
  return (
    <div className="sp-section-heading">

      <div className="sp-heading-row">

        <span className="sp-heading-line" />

        <h2>
          {title}{' '}
          <strong>{highlight}</strong>
        </h2>

        <span className="sp-heading-line" />

      </div>

      {description && (
        <p>{description}</p>
      )}

    </div>
  );
}

/* ==========================================
   REUSABLE SPORTS IMAGE

   Prevents broken image icons when an
   image file is not available.
========================================== */

function SportPhoto({
  sport,
  eager = false,
}) {
  const [failed, setFailed] = useState(false);

  const Icon = sport.icon || Trophy;

  if (failed) {
    return (
      <div
        className="sp-image-missing"
        role="img"
        aria-label={`${sport.name} photograph unavailable`}
      >
        <Icon size={38} />
      </div>
    );
  }

  return (
    <img
      src={`/images/${sport.image}`}
      alt={sport.name}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  );
}

/* ==========================================
   MAIN SPORTS PAGE
========================================== */

export default function Sports({
  path = '/sports',
  header,
  footer,
  venueCards,
  setSport: externalSetSport,
  go: navigate = go,
}) {

  const app = useApp();

  const [selectedSport, setSelectedSport] =
    useState('All Sports');

  const [location, setLocation] =
    useState('Jaffna, Sri Lanka');

  const [courtType, setCourtType] =
    useState('Any Type');

  /* ========================================
     OPEN VENUE LISTING
  ======================================== */

  function openVenues(sport = 'All Sports') {

    // Synchronize the existing application state.

    app?.setSport?.(sport);

    externalSetSport?.(sport);

    app?.setQuery?.('');

    navigate('/venues');
  }

  /* ========================================
     SEARCH FUNCTION
  ======================================== */

  function handleSearch(event) {

    event.preventDefault();

    app?.setLocation?.(location);

    app?.setCourtType?.(courtType);

    openVenues(selectedSport);
  }

  /* ========================================
     SCROLL TO BOOKING BENEFITS
  ======================================== */

  function scrollToBenefits() {

    document
      .getElementById('why-book-sport')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
  }

  return (

    <div className="sportix-sports">

      {/* ==================================
          01. NAVIGATION HEADER
      ================================== */}

      {header ?? <Header path={path} />}

      <main className="sp-page">

        {/* ================================
            02. HERO SECTION
        ================================ */}

        <section className="sp-hero">

          {/* SLANTED SPORTS PHOTOGRAPHS */}

          <div className="sp-hero-images">

            {sportsData
              .slice(0, 6)
              .map((sport) => (

                <div
                  className="sp-hero-image"
                  key={sport.name}
                >

                  <SportPhoto
                    sport={sport}
                    eager
                  />

                </div>

              ))}

          </div>

          {/* NAVY BACKGROUND OVERLAY */}

          <div
            className="sp-hero-overlay"
            aria-hidden="true"
          />

          {/* DECORATIVE ORANGE SHAPE */}

          <div
            className="sp-hero-decoration"
            aria-hidden="true"
          />

          {/* HERO CONTENT */}

          <div className="sp-hero-content">

            <div className="sp-hero-copy">

              <div className="sp-eyebrow">

                SPORTS AT SPORTIX

                <span />

              </div>

              <h1>
                Find the Right Sport
                <br />
                for Your <em>Game</em>
              </h1>

              <p>
                Discover a wide range of sports
                facilities across Jaffna and the
                Northern Province. Explore,
                compare and book the perfect
                venue for your next game.
              </p>

              <div className="sp-hero-actions">

                <button
                  type="button"
                  className="sp-btn sp-btn-orange"
                  onClick={() => openVenues()}
                >

                  Explore Venues

                  <ArrowRight size={17} />

                </button>

                <button
                  type="button"
                  className="sp-btn sp-btn-outline"
                  onClick={scrollToBenefits}
                >

                  <PlayCircle size={18} />

                  How It Works

                </button>

              </div>

            </div>

          </div>

        </section>

        <div className="sp-container">

          {/* ==============================
              03. FLOATING SEARCH BAR
          ============================== */}

          <form
            className="sp-search"
            onSubmit={handleSearch}
          >

            {/* LOCATION */}

            <div className="sp-search-field">

              <MapPin />

              <div>

                <label htmlFor="sport-location">
                  Location
                </label>

                <select
                  id="sport-location"
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value)
                  }
                >

                  <option>Jaffna, Sri Lanka</option>
                  <option>Nallur</option>
                  <option>Kokuvil</option>
                  <option>Kopay</option>
                  <option>Chunnakam</option>
                  <option>Ariyalai</option>

                </select>

              </div>

            </div>

            {/* SPORT TYPE */}

            <div className="sp-search-field">

              <Trophy />

              <div>

                <label htmlFor="sport-type">
                  Sport Type
                </label>

                <select
                  id="sport-type"
                  value={selectedSport}
                  onChange={(e) =>
                    setSelectedSport(e.target.value)
                  }
                >

                  <option>All Sports</option>

                  {sportsData.map((sport) => (

                    <option key={sport.name}>

                      {sport.name}

                    </option>

                  ))}

                </select>

              </div>

            </div>

            {/* INDOOR / OUTDOOR */}

            <div className="sp-search-field">

              <Sun />

              <div>

                <label htmlFor="court-type">

                  Indoor / Outdoor

                </label>

                <select
                  id="court-type"
                  value={courtType}
                  onChange={(e) =>
                    setCourtType(e.target.value)
                  }
                >

                  <option>Any Type</option>
                  <option>Indoor</option>
                  <option>Outdoor</option>

                </select>

              </div>

            </div>

            {/* SEARCH BUTTON */}

            <button
              className="sp-btn sp-btn-primary"
              type="submit"
            >

              Search Venues

              <ArrowRight size={18} />

            </button>

          </form>

          {/* ==============================
              04. EXPLORE SPORTS
          ============================== */}

          <section className="sp-section">

            <SectionHeading
              title="Explore"
              highlight="Sports"
              description="Discover sports, facilities and venues available across Jaffna and the Northern Province."
            />

            <div className="sp-sport-grid">

              {sportsData.map((sport) => {

                const Icon = sport.icon;

                return (

                  <article
                    className="sp-sport-card"
                    key={sport.name}
                  >

                    <SportPhoto sport={sport} />

                    <div
                      className="sp-card-shade"
                      aria-hidden="true"
                    />

                    <div className="sp-sport-info">

                      <div className="sp-sport-copy">

                        <h3>

                          <Icon size={21} />

                          {sport.name}

                        </h3>

                        <p>
                          {sport.description}
                        </p>

                      </div>

                      <button
                        type="button"
                        className="sp-small-btn"
                        onClick={() =>
                          openVenues(sport.name)
                        }
                      >

                        View Venues

                        <ArrowRight size={13} />

                      </button>

                    </div>

                  </article>

                );

              })}

            </div>

          </section>

          {/* ==============================
              05. POPULAR SPORTS IN JAFFNA
          ============================== */}

          <section className="sp-section">

            <SectionHeading
              title="Popular Sports in"
              highlight="Jaffna"
              description="Explore popular sports and facilities across Jaffna and nearby areas."
            />

            <div className="sp-popular-grid">

              {sportsData
                .slice(0, 4)
                .map((sport) => {

                  const Icon = sport.icon;

                  return (

                    <article
                      className="sp-popular-card"
                      key={sport.name}
                    >

                      <div className="sp-popular-photo">

                        <SportPhoto sport={sport} />

                      </div>

                      <div className="sp-popular-info">

                        <h3>

                          <Icon size={18} />

                          {sport.name}

                        </h3>

                        <p>
                          {sport.popularDescription}
                        </p>

                        <div className="sp-popular-meta">

                          <CalendarDays size={14} />

                          <span>

                            {sport.venues} Venues

                          </span>

                        </div>

                        <div className="sp-popular-meta">

                          <Tag size={14} />

                          <span>

                            From{' '}

                            <strong>
                              LKR{' '}
                              {sport.price.toLocaleString('en-LK')}
                            </strong>

                            {' / hour'}

                          </span>

                        </div>

                        <button
                          type="button"
                          className="sp-btn sp-btn-primary"
                          onClick={() =>
                            openVenues(sport.name)
                          }
                        >

                          View Venues

                          <ArrowRight size={14} />

                        </button>

                      </div>

                    </article>

                  );

                })}

            </div>

            <p className="sp-demo-note">
              Illustrative venue counts and starting prices.
            </p>

          </section>

          {/* ==============================
              06. BROWSE BY EXPERIENCE
          ============================== */}

          <section className="sp-section">

            <SectionHeading
              title="Browse by"
              highlight="Experience"
              description="Find sports venues that match the way you play."
            />

            <div className="sp-experience-grid">

              {experiences.map((item) => {

                const Icon = item.icon;

                return (

                  <button
                    type="button"
                    className="sp-experience-card"
                    key={item.title}
                    onClick={() => openVenues()}
                  >

                    <Icon
                      className="sp-experience-icon"
                      size={32}
                    />

                    <div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>

                    </div>

                    <ArrowRight
                      className="sp-experience-arrow"
                      size={14}
                    />

                  </button>

                );

              })}

            </div>

          </section>

          {/* ==============================
              07. WHY BOOK BY SPORT
          ============================== */}

          <section
            className="sp-why"
            id="why-book-sport"
          >

            {/* LEFT SPORTS IMAGE */}

            <div className="sp-why-intro">

              <div>

                <h2>Why Book by Sport?</h2>

                <p>
                  A smarter way to find and book
                  the right venue for your
                  favourite sport.
                </p>

              </div>

            </div>

            {/* RIGHT BENEFITS */}

            <div className="sp-benefits">

              {benefits.map((item) => {

                const Icon = item.icon;

                return (

                  <article
                    className="sp-benefit"
                    key={item.title}
                  >

                    <Icon size={28} />

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </article>

                );

              })}

            </div>

          </section>

          {/* ==============================
              08. FEATURED VENUES BY SPORT
          ============================== */}

          <section className="sp-section">

            <SectionHeading
              title="Featured Venues by"
              highlight="Sport"
              description="Discover sports venues in Jaffna and surrounding areas, curated for your game."
            />

            <div className="sp-featured">

              {venueCards ?? <Cards />}

            </div>

          </section>

          {/* ==============================
              09. VENUE PARTNERSHIP BANNER
          ============================== */}

          <section className="sp-partner-banner">

            <div className="sp-banner-copy">

              <h2>
                List Your Sports Facility on Sportix
              </h2>

              <p>
                Reach more players, increase bookings
                and grow your sports venue with
                Jaffna's sports booking platform.
              </p>

            </div>

            <div className="sp-banner-actions">

              <button
                type="button"
                className="sp-btn sp-btn-orange"
                onClick={() =>
                  navigate('/become-a-partner')
                }
              >

                Become a Venue Partner

                <ArrowRight size={15} />

              </button>

              <button
                type="button"
                className="sp-btn sp-btn-outline"
                onClick={() => navigate('/about')}
              >

                Learn More

              </button>

            </div>

          </section>

          {/* ==============================
              10. FINAL BOOKING BANNER
          ============================== */}

          <section className="sp-final-banner">

            <h2>
              Ready to Play Your Favourite Sport?
            </h2>

            <p>
              Explore sports venues across Jaffna
              and the Northern Province and book
              a court in minutes.
            </p>

            <button
              type="button"
              className="sp-btn sp-btn-orange"
              onClick={() => openVenues()}
            >

              Explore Venues & Book a Court

              <ArrowRight size={17} />

            </button>

          </section>

        </div>

      </main>

      {/* ==================================
          11. WEBSITE FOOTER
      ================================== */}

      {footer ?? <Footer />}

    </div>

  );
}
