
import React, { useState } from 'react';

import {
  Home,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  CalendarDays,
  Clock,
  ArrowRight,
  Check,
  Car,
  Shirt,
  Droplets,
  Wifi,
  Coffee,
  Building2,
  Lightbulb,
  ShieldCheck,
  Armchair,
  Dumbbell,
  ExternalLink,
  Image as ImageIcon,
  Info,
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';

import { useApp } from '../context/AppContext';

import {
  venues,
  money,
  photo,
  go,
} from '../constants/data';

import './VenueDetail.css';

/* ==========================================
   TIME SLOT CONFIGURATION
========================================== */

const TIME_SLOTS = Array.from(
  { length: 12 },
  (_, index) =>
    `${String(index + 8).padStart(2, '0')}:00`
);

/* ==========================================
   DATE AND TIME HELPERS
========================================== */

function getLocalTime() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Colombo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value])
  );

  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

function formatDate(date) {
  if (!date) return 'Not selected';

  const value = new Date(`${date}T12:00:00`);

  if (Number.isNaN(value.getTime())) {
    return 'Not selected';
  }

  return value.toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatTime(time) {
  if (!time) return 'Not selected';

  const [hour, minute] = time.split(':').map(Number);

  return (
    `${String(hour % 12 || 12).padStart(2, '0')}:` +
    `${String(minute).padStart(2, '0')} ` +
    `${hour >= 12 ? 'PM' : 'AM'}`
  );
}

function getEndTime(time) {
  if (!time) return '';

  const [hour, minute] = time.split(':').map(Number);

  return (
    `${String(hour + 1).padStart(2, '0')}:` +
    `${String(minute).padStart(2, '0')}`
  );
}

function formatPrice(value) {
  return Number.isFinite(value) && value >= 0
    ? money(value)
    : 'Price unavailable';
}

/* ==========================================
   IMAGE HELPERS

   Supports existing image filenames,
   complete image paths and URLs.
========================================== */

function imageSource(image) {
  if (!image) return '';

  const value =
    typeof image === 'object'
      ? image.url || image.src || image.img
      : image;

  if (typeof value !== 'string') return '';

  if (/^(https?:\/\/|\/)/i.test(value)) {
    return value;
  }

  if (/\.(jpg|jpeg|png|webp|avif)$/i.test(value)) {
    return `/images/${value}`;
  }

  return photo(value);
}

function VenueImage({
  image,
  alt,
  className = '',
  loading = 'lazy',
}) {
  const src = imageSource(image);

  const [failedSource, setFailedSource] =
    useState(null);

  if (!src || failedSource === src) {
    return (
      <div className={`vd-image-placeholder ${className}`}>
        <ImageIcon size={32} />
        <span>Photo unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailedSource(src)}
    />
  );
}

function getGallery(venue) {
  const additionalImages =
    Array.isArray(venue.images)
      ? venue.images
      : Array.isArray(venue.gallery)
        ? venue.gallery
        : [];

  return [
    ...new Set(
      [
        venue.img || venue.image,
        ...additionalImages,
      ]
        .map(imageSource)
        .filter(Boolean)
    ),
  ];
}

/* ==========================================
   VENUE SPORTS
========================================== */

function getSports(venue) {
  const values = [
    ...(Array.isArray(venue.sports)
      ? venue.sports
      : []),
    venue.sport,
  ];

  return [
    ...new Set(
      values.filter(
        (value) =>
          typeof value === 'string' &&
          value.trim()
      )
    ),
  ];
}

/* ==========================================
   COURT CONFIGURATION

   Supports real court records when added
   to constants/data.js.

   Existing demo venues continue working
   with their original price and sport.
========================================== */

export function getCourtOptions(venue) {
  if (!venue) return [];

  const sports = getSports(venue);

  const defaultSport = sports[0] || 'Sport';

  const venuePrice = Number(venue.price ?? NaN);

  let records;

  if (
    Array.isArray(venue.courts) &&
    venue.courts.length > 0
  ) {
    records = venue.courts.map((court, index) => {
      const record =
        typeof court === 'string'
          ? { name: court }
          : court;

      return {
        name:
          record.name ||
          `Court ${String(index + 1).padStart(2, '0')}`,

        sport: record.sport || defaultSport,

        price: Number(record.price ?? venuePrice),

        img: record.img || record.image || venue.img,

        description:
          record.description ||
          record.type ||
          'Sports court',
      };
    });
  } else if (sports.length > 1) {
    // Demo fallback: one court per listed sport.

    records = sports.map((sport) => ({
      name: `${sport} Court 1`,
      sport,
      price: Number(
        venue.sportPrices?.[sport] ?? venuePrice
      ),
      img: venue.img,
      description: 'Sample court option',
    }));
  } else {
    // Existing three-court demo structure.

    records = ['Court 01', 'Court 02', 'Court 03']
      .map((name) => ({
        name,
        sport: defaultSport,
        price: venuePrice,
        img: venue.img,
        description: 'Sample court option',
      }));
  }

  // Keep court names unique for the existing
  // checkout's court selection state.

  const usedNames = new Set();

  return records.map((record) => {
    let name = record.name;
    let number = 2;

    while (usedNames.has(name)) {
      name = `${record.name} (${number++})`;
    }

    usedNames.add(name);

    return {
      ...record,
      name,
    };
  });
}

/* ==========================================
   FACILITY CONFIGURATION
========================================== */

const FACILITY_ICONS = {
  'parking': Car,
  'changing room': Shirt,
  'changing rooms': Shirt,
  'shower': Droplets,
  'showers': Droplets,
  'wi-fi': Wifi,
  'wifi': Wifi,
  'cafeteria': Coffee,
  'indoor courts': Building2,
  'led lighting': Lightbulb,
  'safety nets': ShieldCheck,
  'rest area': Armchair,
  'drinking water': Droplets,
  'equipment rental': Dumbbell,
};

const DEFAULT_AMENITIES = [
  'Parking',
  'Changing Room',
  'Drinking Water',
];

const DEFAULT_FACILITIES = [
  'Indoor Courts',
  'LED Lighting',
  'Safety Nets',
  'Rest Area',
];

function getList(value, fallback = []) {
  if (Array.isArray(value)) {
    return value.filter(
      (item) => typeof item === 'string'
    );
  }

  if (typeof value === 'string') {
    return value
      .split(/[,·]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return fallback;
}

function FacilityIcon({ name, size = 22 }) {
  const Icon =
    FACILITY_ICONS[name.toLowerCase()] ||
    ShieldCheck;

  return <Icon size={size} />;
}

/* ==========================================
   SECTION HEADING
========================================== */

function SectionTitle({ children, action }) {
  return (
    <div className="vd-section-heading">

      <h2>
        <span className="vd-heading-line" />
        {children}
      </h2>

      {action}

    </div>
  );
}

/* ==========================================
   STAR RATINGS
========================================== */

function Stars({ value = 0 }) {
  return (
    <div
      className="vd-stars"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((number) => (
        <Star
          key={number}
          size={16}
          fill={
            number <= Math.round(value)
              ? 'currentColor'
              : 'none'
          }
        />
      ))}
    </div>
  );
}

function getRating(venue) {
  const directRating = Number(venue.rating);

  if (
    directRating > 0 &&
    directRating <= 5
  ) {
    return directRating;
  }

  const reviews = Array.isArray(venue.reviews)
    ? venue.reviews
    : [];

  const ratings = reviews
    .map((review) => Number(review.rating))
    .filter((rating) => rating >= 1 && rating <= 5);

  return ratings.length
    ? ratings.reduce((sum, rating) => sum + rating, 0) /
      ratings.length
    : 0;
}

function getReviewCount(venue) {
  if (venue.reviewCount != null) {
    return Number(venue.reviewCount) || 0;
  }

  return Array.isArray(venue.reviews)
    ? venue.reviews.length
    : Number(venue.reviews) || 0;
}

/* ==========================================
   CHECK SLOT AVAILABILITY

   Local demonstration bookings only.
   Real availability requires the backend.
========================================== */

function getSlotStatus({
  venue,
  court,
  date,
  time,
  bookings,
}) {
  if (!date || !court) return 'unavailable';

  const now = getLocalTime();

  if (
    date < now.date ||
    (date === now.date && time <= now.time)
  ) {
    return 'past';
  }

  const inactiveStatuses = [
    'cancelled',
    'canceled',
    'expired',
    'rejected',
    'failed',
  ];

  const booked = bookings.some((booking) => {
    const status = String(
      booking.status || ''
    ).toLowerCase();

    return (
      !inactiveStatuses.includes(status) &&
      booking.venue === venue.name &&
      booking.court === court.name &&
      booking.date === date &&
      booking.slot === time
    );
  });

  return booked ? 'booked' : 'available';
}

/* ==========================================
   PHOTO GALLERY
========================================== */

function VenueGallery({
  venue,
  favourite,
  onFavourite,
}) {
  const gallery = getGallery(venue);

  const [activeImage, setActiveImage] =
    useState(0);

  function changeImage(direction) {
    if (gallery.length < 2) return;

    setActiveImage((current) =>
      (
        current +
        direction +
        gallery.length
      ) % gallery.length
    );
  }

  return (
    <div className="vd-gallery">

      <div className="vd-gallery-main">

        <VenueImage
          image={gallery[activeImage]}
          alt={`${venue.name} - venue photo ${activeImage + 1}`}
          className="vd-main-photo"
          loading="eager"
        />

        <button
          type="button"
          className={`vd-heart${favourite ? ' is-favourite' : ''}`}
          aria-label={
            favourite
              ? 'Remove from favourites'
              : 'Add to favourites'
          }
          aria-pressed={favourite}
          onClick={onFavourite}
        >
          <Heart
            size={24}
            fill={favourite ? 'currentColor' : 'none'}
          />
        </button>

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              className="vd-gallery-arrow vd-prev"
              aria-label="Previous photo"
              onClick={() => changeImage(-1)}
            >
              <ChevronLeft size={23} />
            </button>

            <button
              type="button"
              className="vd-gallery-arrow vd-next"
              aria-label="Next photo"
              onClick={() => changeImage(1)}
            >
              <ChevronRight size={23} />
            </button>
          </>
        )}

        {gallery.length > 0 && (
          <span className="vd-image-count">
            {activeImage + 1} / {gallery.length}
          </span>
        )}

      </div>

      {/* Gallery thumbnails */}

      <div className="vd-thumbnails">

        {gallery.map((image, index) => (
          <button
            key={image}
            type="button"
            className={
              `vd-thumbnail${activeImage === index ? ' active' : ''}`
            }
            aria-label={`View photo ${index + 1}`}
            aria-pressed={activeImage === index}
            onClick={() => setActiveImage(index)}
          >
            <VenueImage
              image={image}
              alt={`${venue.name} photo ${index + 1}`}
            />
          </button>
        ))}

      </div>

    </div>
  );
}

/* ==========================================
   VENUE REVIEWS
========================================== */

function Reviews({ venue }) {
  const reviews = Array.isArray(venue.reviews)
    ? venue.reviews.filter(
        (review) =>
          review &&
          typeof review === 'object'
      )
    : [];

  const rating = getRating(venue);
  const count = getReviewCount(venue);

  const [reviewIndex, setReviewIndex] =
    useState(0);

  const [showAll, setShowAll] =
    useState(false);

  const ratedReviews = reviews.filter(
    (review) =>
      Number(review.rating) >= 1 &&
      Number(review.rating) <= 5
  );

  const displayedReviews = showAll
    ? reviews
    : reviews.slice(reviewIndex, reviewIndex + 1);

  return (
    <section className="vd-location-review-item">

      <SectionTitle
        action={
          reviews.length > 1 && (
            <button
              type="button"
              className="vd-text-button"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Less' : 'View All'}
            </button>
          )
        }
      >
        Reviews ({count})
      </SectionTitle>

      <div className="vd-review-panel">

        <div className="vd-rating-overview">

          <div className="vd-rating-score">

            <strong>
              {rating ? rating.toFixed(1) : '—'}
            </strong>

            <span> / 5</span>

            <Stars value={rating} />

            <small>
              {count
                ? `${count} reviews`
                : 'No reviews yet'}
            </small>

          </div>

          <div className="vd-rating-bars">

            {[5, 4, 3, 2, 1].map((star) => {
              const total = ratedReviews.filter(
                (review) =>
                  Math.round(Number(review.rating)) === star
              ).length;

              const percentage =
                ratedReviews.length
                  ? Math.round(
                      total / ratedReviews.length * 100
                    )
                  : 0;

              return (
                <div
                  className="vd-rating-row"
                  key={star}
                >
                  <span>{star}</span>

                  <Star
                    size={12}
                    fill="currentColor"
                  />

                  <div className="vd-rating-track">
                    <div
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>

                  <small>
                    {ratedReviews.length
                      ? `${percentage}%`
                      : '—'}
                  </small>
                </div>
              );
            })}

          </div>

        </div>

        {ratedReviews.length > 0 && (
          <p className="vd-review-note">
            Breakdown based on loaded reviews.
          </p>
        )}

        {displayedReviews.length > 0 ? (

          displayedReviews.map((review, index) => {

            const name =
              review.name ||
              review.author ||
              'Player';

            return (
              <article
                className="vd-review"
                key={`${name}-${index}`}
              >

                <div className="vd-review-avatar">
                  {name.charAt(0).toUpperCase()}
                </div>

                <div className="vd-review-content">

                  <div className="vd-review-top">
                    <strong>{name}</strong>

                    <Stars
                      value={Number(review.rating) || 0}
                    />
                  </div>

                  {review.date && (
                    <small>{review.date}</small>
                  )}

                  <p>
                    {review.comment ||
                      review.text ||
                      'No written comment.'}
                  </p>

                </div>

              </article>
            );
          })

        ) : (

          <p className="vd-empty-reviews">
            Customer reviews will appear here
            when they become available.
          </p>

        )}

        {!showAll && reviews.length > 1 && (
          <div className="vd-review-navigation">

            <button
              type="button"
              aria-label="Previous review"
              onClick={() =>
                setReviewIndex((current) =>
                  (
                    current - 1 + reviews.length
                  ) % reviews.length
                )
              }
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Next review"
              onClick={() =>
                setReviewIndex((current) =>
                  (current + 1) % reviews.length
                )
              }
            >
              <ChevronRight size={18} />
            </button>

          </div>
        )}

      </div>

    </section>
  );
}

/* ==========================================
   VENUE LOCATION
========================================== */

function VenueLocation({ venue }) {
  const location =
    venue.address ||
    venue.loc ||
    venue.location ||
    'Jaffna';

  const query = encodeURIComponent(
    `${location}, Sri Lanka`
  );

  const mapUrl =
    `https://maps.google.com/maps?q=${query}&z=15&output=embed`;

  const directionsUrl =
    `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <section className="vd-location-review-item">

      <SectionTitle>Location</SectionTitle>

      <div className="vd-map-panel">

        <iframe
          src={mapUrl}
          title={`${venue.name} location area`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />

        <div className="vd-map-footer">

          <div className="vd-map-address">

            <MapPin size={17} />

            <span>{location}</span>

          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="vd-map-link"
          >
            View on Google Maps
            <ExternalLink size={13} />
          </a>

        </div>

        {!venue.address && (
          <small className="vd-map-note">
            Approximate location area
          </small>
        )}

      </div>

    </section>
  );
}

/* ==========================================
   SIMILAR VENUE CARD
========================================== */

function SimilarVenue({
  venue,
  index,
  favourite,
  onFavourite,
}) {
  const rating = getRating(venue);

  return (
    <article className="vd-similar-card">

      <div className="vd-similar-image">

        <a href={`#/venues/${index}`}>

          <VenueImage
            image={venue.img || venue.image}
            alt={venue.name}
          />

        </a>

        <button
          type="button"
          className={`vd-heart${favourite ? ' is-favourite' : ''}`}
          aria-label={
            favourite
              ? `Remove ${venue.name} from favourites`
              : `Add ${venue.name} to favourites`
          }
          aria-pressed={favourite}
          onClick={onFavourite}
        >
          <Heart
            size={19}
            fill={favourite ? 'currentColor' : 'none'}
          />
        </button>

      </div>

      <div className="vd-similar-body">

        <a
          href={`#/venues/${index}`}
          className="vd-similar-name"
        >
          {venue.name}
        </a>

        {rating > 0 && (
          <div className="vd-rating">
            <Star size={15} fill="currentColor" />
            <strong>{rating.toFixed(1)}</strong>
            <span>
              ({getReviewCount(venue)} reviews)
            </span>
          </div>
        )}

        <div className="vd-location">
          <MapPin size={15} />
          {venue.loc || venue.location}
        </div>

        <div className="vd-tags">

          {getSports(venue).map((sport) => (
            <span key={sport}>{sport}</span>
          ))}

        </div>

        <div className="vd-similar-bottom">

          <strong>
            {formatPrice(Number(venue.price ?? NaN))}
            <small> / hour</small>
          </strong>

          <a href={`#/venues/${index}`}>
            View Venue
            <ArrowRight size={15} />
          </a>

        </div>

      </div>

    </article>
  );
}

/* ==========================================
   MAIN VENUE BOOKING CONTENT
========================================== */

function BookingContent({
  venue,
  index,
  venueList,
  state,
  context,
  navigate,
}) {
  const courts = getCourtOptions(venue);

  const sports = [
    ...new Set(
      courts.map((court) => court.sport)
    ),
  ];

  const amenities = getList(
    venue.amenities,
    DEFAULT_AMENITIES
  );

  const facilities = getList(
    venue.facilities,
    DEFAULT_FACILITIES
  );

  const rating = getRating(venue);

  const bookings = Array.isArray(state.bookings)
    ? state.bookings
    : [];

  const favouriteIds = Array.isArray(state.fav)
    ? state.fav
    : [];

  const today = getLocalTime().date;

  const initialDate =
    /^\d{4}-\d{2}-\d{2}$/.test(state.date || '') &&
    state.date >= today
      ? state.date
      : today;

  const initialCourt =
    (
      state.selected === index &&
      courts.find(
        (court) => court.name === state.court
      )
    ) ||
    courts.find(
      (court) => court.sport === state.sport
    ) ||
    courts[0];

  /* Booking state */

  const [selectedCourt, setSelectedCourt] =
    useState(initialCourt?.name || '');

  const [date, setDate] =
    useState(initialDate);

  const [slot, setSlot] =
    useState(() => {
      if (!TIME_SLOTS.includes(state.slot)) {
        return '';
      }

      return getSlotStatus({
        venue,
        court: initialCourt,
        date: initialDate,
        time: state.slot,
        bookings,
      }) === 'available'
        ? state.slot
        : '';
    });

  const [message, setMessage] =
    useState('');

  const activeCourt = courts.find(
    (court) => court.name === selectedCourt
  );

  const activeSport =
    activeCourt?.sport || sports[0] || '';

  const availableCourts = courts.filter(
    (court) => court.sport === activeSport
  );

  const price = activeCourt?.price ?? NaN;

  /* ========================================
     CHANGE SPORT
  ======================================== */

  function changeSport(sport) {
    const firstCourt = courts.find(
      (court) => court.sport === sport
    );

    setSelectedCourt(firstCourt?.name || '');
    setSlot('');
    setMessage('');
  }

  /* ========================================
     CHANGE COURT
  ======================================== */

  function changeCourt(name) {
    setSelectedCourt(name);
    setSlot('');
    setMessage('');
  }

  /* ========================================
     CHANGE DATE
  ======================================== */

  function changeDate(value) {
    setDate(value);
    setSlot('');
    setMessage('');
  }

  function slotStatus(time) {
    return getSlotStatus({
      venue,
      court: activeCourt,
      date,
      time,
      bookings,
    });
  }

  /* ========================================
     BOOK NOW

     Save the selected details into the
     existing booking state before navigating.
  ======================================== */

  function handleBooking(event) {
    event.preventDefault();

    if (!activeCourt) {
      setMessage('Please select a court.');
      return;
    }

    if (!date || date < getLocalTime().date) {
      setMessage('Please select a valid booking date.');
      return;
    }

    if (!slot || slotStatus(slot) !== 'available') {
      setMessage('Please select an available time slot.');
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setMessage('The selected court price is unavailable.');
      return;
    }

    const updates = [
      ['setSelected', index],
      ['setCourt', activeCourt.name],
      ['setDate', date],
      ['setSlot', slot],
    ];

    // Synchronize legacy main.jsx and AppContext
    // state where they are still separate.

    updates.forEach(([setter, value]) => {
      state[setter]?.(value);

      if (context?.[setter] !== state[setter]) {
        context?.[setter]?.(value);
      }
    });

    navigate(
      state.signed
        ? '/checkout'
        : '/login?booking'
    );
  }

  /* ========================================
     SIMILAR VENUES

     Retain the original array index so
     clicking another venue loads correctly.
  ======================================== */

  const similarVenues = venueList
    .map((item, itemIndex) => ({
      venue: item,
      index: itemIndex,
      sameSport: getSports(item).some(
        (sport) => sports.includes(sport)
      ),
    }))
    .filter((item) => item.index !== index)
    .sort(
      (a, b) =>
        Number(b.sameSport) - Number(a.sameSport)
    )
    .slice(0, 4);

  return (

    <main className="sportix-venue-detail">

      <div className="vd-container">

        {/* ==================================
            01. BREADCRUMB
        ================================== */}

        <nav
          className="vd-breadcrumb"
          aria-label="Breadcrumb"
        >
          <a href="#/" aria-label="Home">
            <Home size={18} />
          </a>

          <ChevronRight size={15} />

          <a href="#/venues">Venues</a>

          <ChevronRight size={15} />

          <strong>{venue.name}</strong>
        </nav>

        {/* ==================================
            02. MAIN TWO-COLUMN LAYOUT
        ================================== */}

        <div className="vd-layout">

          {/* LEFT SIDE - VENUE DETAILS */}

          <div className="vd-information">

            {/* VENUE PHOTO AND INFORMATION */}

            <section className="vd-overview">

              <VenueGallery
                venue={venue}
                favourite={favouriteIds.includes(index)}
                onFavourite={() =>
                  state.toggleFav?.(index)
                }
              />

              <div className="vd-venue-info">

                <h1>{venue.name}</h1>

                {rating > 0 ? (
                  <div className="vd-rating">

                    <Star
                      size={20}
                      fill="currentColor"
                    />

                    <strong>
                      {rating.toFixed(1)}
                    </strong>

                    <span>
                      ({getReviewCount(venue)} reviews)
                    </span>

                  </div>
                ) : (
                  <p className="vd-not-rated">
                    No rating available yet
                  </p>
                )}

                <div className="vd-location">

                  <MapPin size={19} />

                  <span>
                    {venue.loc || venue.location}
                  </span>

                </div>

                {/* AVAILABLE SPORTS */}

                <div className="vd-tags">

                  {sports.map((sport) => (

                    <span key={sport}>
                      {sport}
                    </span>

                  ))}

                </div>

                <p className="vd-description">

                  {venue.description ||
                    `Explore ${venue.name} and select a court for your next sports session.`}

                </p>

                {/* VENUE AMENITIES */}

                <div className="vd-amenities">

                  {amenities.map((name) => (

                    <div
                      className="vd-amenity"
                      key={name}
                    >

                      <FacilityIcon
                        name={name}
                        size={24}
                      />

                      <span>{name}</span>

                    </div>

                  ))}

                </div>

                {!venue.amenities && (
                  <small className="vd-data-note">
                    Sample amenities
                  </small>
                )}

              </div>

            </section>

            {/* ==================================
                03. COURT OPTIONS AND PRICING
            ================================== */}

            <section className="vd-section">

              <SectionTitle>
                Court Options &amp; Pricing
              </SectionTitle>

              <div className="vd-courts">

                {courts.map((court) => {

                  const active =
                    selectedCourt === court.name;

                  return (

                    <button
                      key={court.name}
                      type="button"
                      className={
                        `vd-court-card${active ? ' active' : ''}`
                      }
                      aria-pressed={active}
                      onClick={() =>
                        changeCourt(court.name)
                      }
                    >

                      <div className="vd-court-image">

                        <VenueImage
                          image={court.img}
                          alt={`${court.sport} court preview`}
                        />

                        <span className="vd-court-check">
                          {active && <Check size={15} />}
                        </span>

                      </div>

                      <div className="vd-court-body">

                        <h3>{court.name}</h3>

                        <p>
                          {court.sport} · {court.description}
                        </p>

                        <div className="vd-court-price">

                          From{' '}

                          <strong>
                            {formatPrice(court.price)}
                          </strong>

                          {' '}/ hour

                        </div>

                      </div>

                    </button>

                  );
                })}

              </div>

            </section>

            {/* ==================================
                04. VENUE FACILITIES
            ================================== */}

            <section className="vd-section">

              <SectionTitle>
                Venue Facilities
              </SectionTitle>

              <div className="vd-facilities">

                {facilities.map((name) => (

                  <div
                    className="vd-facility"
                    key={name}
                  >

                    <FacilityIcon
                      name={name}
                      size={20}
                    />

                    <span>{name}</span>

                  </div>

                ))}

              </div>

              {!venue.facilities && (
                <small className="vd-data-note">
                  Sample facility details
                </small>
              )}

            </section>

            {/* ==================================
                05. LOCATION AND REVIEWS
            ================================== */}

            <div className="vd-location-reviews">

              <VenueLocation venue={venue} />

              <Reviews venue={venue} />

            </div>

          </div>

          {/* ==================================
              RIGHT SIDE - BOOKING PANEL
          ================================== */}

          <aside className="vd-booking-column">

            <div className="vd-booking-card">

              <div className="vd-booking-header">

                <CalendarDays
                  className="vd-booking-watermark"
                  size={90}
                  aria-hidden="true"
                />

                <h2>Book a Court</h2>

                <p>
                  Select your sport, date and time
                  to reserve your slot.
                </p>

              </div>

              <form
                className="vd-booking-form"
                onSubmit={handleBooking}
              >

                {/* SELECT SPORT */}

                <div className="vd-field">

                  <label htmlFor="vd-sport">
                    Select Sport
                  </label>

                  <div className="vd-input-wrapper">

                    <ShieldCheck size={19} />

                    <select
                      id="vd-sport"
                      value={activeSport}
                      onChange={(event) =>
                        changeSport(event.target.value)
                      }
                      required
                    >
                      {sports.map((sport) => (
                        <option
                          value={sport}
                          key={sport}
                        >
                          {sport}
                        </option>
                      ))}
                    </select>

                  </div>

                </div>

                {/* SELECT COURT */}

                <div className="vd-field">

                  <label htmlFor="vd-court">
                    Select Court
                  </label>

                  <div className="vd-input-wrapper">

                    <Building2 size={19} />

                    <select
                      id="vd-court"
                      value={selectedCourt}
                      onChange={(event) =>
                        changeCourt(event.target.value)
                      }
                      required
                    >
                      {availableCourts.map((court) => (
                        <option
                          value={court.name}
                          key={court.name}
                        >
                          {court.name}
                        </option>
                      ))}
                    </select>

                  </div>

                </div>

                {/* SELECT DATE */}

                <div className="vd-field">

                  <label htmlFor="vd-date">
                    Select Date
                  </label>

                  <div className="vd-input-wrapper">

                    <CalendarDays size={19} />

                    <input
                      id="vd-date"
                      type="date"
                      min={today}
                      value={date}
                      onChange={(event) =>
                        changeDate(event.target.value)
                      }
                      required
                    />

                  </div>

                </div>

                {/* ==================================
                    SELECT TIME SLOT
                ================================== */}

                <fieldset className="vd-time-fieldset">

                  <legend>Select Time Slot</legend>

                  <div className="vd-slot-legend">

                    <span>
                      <i className="vd-dot available" />
                      Available
                    </span>

                    <span>
                      <i className="vd-dot unavailable" />
                      Unavailable
                    </span>

                    <span>
                      <i className="vd-dot selected" />
                      Selected
                    </span>

                  </div>

                  <div className="vd-slots">

                    {TIME_SLOTS.map((time) => {

                      const status = slotStatus(time);

                      const disabled =
                        status !== 'available';

                      const selected =
                        slot === time && !disabled;

                      return (

                        <button
                          key={time}
                          type="button"
                          disabled={disabled}
                          aria-pressed={selected}
                          aria-label={
                            `${formatTime(time)}, ${status}`
                          }
                          className={
                            `vd-slot${selected ? ' active' : ''}`
                          }
                          onClick={() => {
                            setSlot(time);
                            setMessage('');
                          }}
                        >
                          {formatTime(time)}
                        </button>

                      );
                    })}

                  </div>

                  {!TIME_SLOTS.some(
                    (time) =>
                      slotStatus(time) === 'available'
                  ) && (
                    <p className="vd-no-slots">
                      No available slots. Please select
                      another date or court.
                    </p>
                  )}

                </fieldset>

                {/* ==================================
                    LIVE BOOKING SUMMARY
                ================================== */}

                <section className="vd-summary">

                  <h3>Booking Summary</h3>

                  <dl>

                    <dt>Sport</dt>
                    <dd>{activeSport || 'Not selected'}</dd>

                    <dt>Court</dt>
                    <dd>{activeCourt?.name || 'Not selected'}</dd>

                    <dt>Date</dt>
                    <dd>{formatDate(date)}</dd>

                    <dt>Time</dt>
                    <dd>
                      {slot && slotStatus(slot) === 'available'
                        ? `${formatTime(slot)} – ${formatTime(
                            getEndTime(slot)
                          )} (1 hour)`
                        : 'Not selected'}
                    </dd>

                    <dt>Duration</dt>
                    <dd>1 Hour</dd>

                  </dl>

                  <div className="vd-total">

                    <span>Total</span>

                    <strong>
                      {formatPrice(price)}
                    </strong>

                  </div>

                </section>

                {/* VALIDATION MESSAGE */}

                {message && (
                  <div
                    className="vd-error"
                    role="alert"
                  >
                    <Info size={17} />
                    {message}
                  </div>
                )}

                {/* BOOK NOW BUTTON */}

                <button
                  type="submit"
                  className="vd-book-now"
                >
                  Book Now
                  <ArrowRight size={21} />
                </button>

                <p className="vd-booking-note">

                  <Clock size={14} />

                  Demo availability and pricing.
                  No real reservation is held yet.

                </p>

              </form>

            </div>

          </aside>

        </div>

        {/* ==================================
            06. SIMILAR VENUES
        ================================== */}

        <section className="vd-similar-section">

          <SectionTitle
            action={
              <a
                href="#/venues"
                className="vd-view-all"
              >
                View All Venues
                <ArrowRight size={17} />
              </a>
            }
          >
            Similar Venues Near You
          </SectionTitle>

          {similarVenues.length > 0 ? (

            <div className="vd-similar-grid">

              {similarVenues.map((item) => (

                <SimilarVenue
                  key={item.index}
                  venue={item.venue}
                  index={item.index}
                  favourite={
                    favouriteIds.includes(item.index)
                  }
                  onFavourite={() =>
                    state.toggleFav?.(item.index)
                  }
                />

              ))}

            </div>

          ) : (

            <p className="vd-empty-reviews">
              More venues will appear here
              when they are added.
            </p>

          )}

        </section>

      </div>

    </main>

  );
}

/* ==========================================
   MAIN EXPORTED PAGE

   Loads the venue from the current URL.
========================================== */

export default function VenueDetail({
  path = '/venues/0',
  venueList = venues,
  header,
  footer,
  bookingState = {},
  go: navigate = go,
}) {
  const app = useApp();

  const match = path.match(
    /^\/venues\/(\d+)(?:\?.*)?$/
  );

  const index = match
    ? Number(match[1])
    : -1;

  const venue = venueList[index];

  const state = {
    ...app,
    ...bookingState,
  };

  return (
    <>

      {header ?? <Header path="/venues" />}

      {venue ? (

        <BookingContent
          key={index}
          venue={venue}
          index={index}
          venueList={venueList}
          state={state}
          context={app}
          navigate={navigate}
        />

      ) : (

        <main className="sportix-venue-detail">

          <div className="vd-not-found">

            <MapPin size={45} />

            <h1>Venue Not Found</h1>

            <p>
              This sports venue is no longer available
              or the link is incorrect.
            </p>

            <button
              type="button"
              className="vd-book-now"
              onClick={() => navigate('/venues')}
            >
              Explore Venues
              <ArrowRight size={19} />
            </button>

          </div>

        </main>

      )}

      {footer ?? <Footer />}

    </>
  );
}
