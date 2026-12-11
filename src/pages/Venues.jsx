
import React, { useState } from 'react';

import {
  ArrowRight,
  MapPin,
  Search,
  CalendarDays,
  Clock3,
  Filter,
  RotateCcw,
  Layers,
  Tag,
  LayoutGrid,
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Trophy,
  ParkingSquare,
  Wifi,
  Coffee,
  ShowerHead,
  Shirt,
  Dumbbell,
  SlidersHorizontal,
  X,
  ImageOff,
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';

import { useApp } from '../context/AppContext';

import {
  venues as defaultVenues,
  sports as defaultSports,
  go,
} from '../constants/data';

import './Venues.css';

/* ==========================================
   AMENITIES
========================================== */

const amenityOptions = [
  'Parking',
  'Changing Room',
  'Shower',
  'Equipment Rental',
  'Cafeteria',
  'Wi-Fi',
];

const amenityIcons = {
  Parking: ParkingSquare,
  'Changing Room': Shirt,
  Shower: ShowerHead,
  'Equipment Rental': Dumbbell,
  Cafeteria: Coffee,
  'Wi-Fi': Wifi,
};

const PAGE_SIZE = 6;

/* ==========================================
   HELPER FUNCTIONS
========================================== */

function money(value) {
  return Number(value).toLocaleString('en-LK');
}

function getSports(venue) {
  return Array.isArray(venue.sports) &&
    venue.sports.length
    ? venue.sports
    : venue.sport
    ? [venue.sport]
    : [];
}

function getLocation(venue) {
  return venue.loc || venue.location || '';
}

function getAmenities(venue) {
  if (Array.isArray(venue.amenities)) {
    return venue.amenities;
  }

  if (typeof venue.amenities === 'string') {
    return venue.amenities
      .split(/[,·]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  // Existing demo venue facilities.
  return ['Parking', 'Changing Room'];
}

function imagePath(image) {
  if (!image) return '';

  if (
    image.startsWith('/') ||
    image.startsWith('https://') ||
    image.startsWith('http://')
  ) {
    return image;
  }

  return `/images/${image}${
    /\.(jpg|jpeg|png|webp)$/i.test(image)
      ? ''
      : '.jpg'
  }`;
}

/* ==========================================
   REUSABLE VENUE CARD
========================================== */

function VenueCard({
  venue,
  favourite,
  onFavourite,
  onBook,
}) {

  const images = Array.isArray(venue.images) &&
    venue.images.length
    ? venue.images
    : [venue.img || venue.image].filter(Boolean);

  const [activeImage, setActiveImage] = useState(0);
  const [failedImage, setFailedImage] = useState('');

  const currentImage = imagePath(images[activeImage]);

  const amenities = getAmenities(venue);

  const rating = Number(venue.rating) || 0;

  const reviews =
    venue.reviewCount ??
    (Array.isArray(venue.reviews)
      ? venue.reviews.length
      : Number(venue.reviews) || 0);

  return (

    <article className="sv-venue-card">

      {/* VENUE IMAGE */}

      <div className="sv-card-image">

        {currentImage &&
        failedImage !== currentImage ? (

          <img
            src={currentImage}
            alt={venue.name}
            loading="lazy"
            onError={() =>
              setFailedImage(currentImage)
            }
          />

        ) : (

          <div className="sv-image-placeholder">

            <ImageOff size={32} />

            <span>Venue photograph unavailable</span>

          </div>

        )}

        {/* OPTIONAL VENUE BADGE */}

        {venue.badge && (

          <span className="sv-card-badge">

            <Star size={13} />

            {venue.badge}

          </span>

        )}

        {/* FAVOURITE BUTTON */}

        <button
          type="button"
          className={`sv-favourite ${
            favourite ? 'is-favourite' : ''
          }`}
          aria-label={
            favourite
              ? 'Remove from favourites'
              : 'Add to favourites'
          }
          aria-pressed={favourite}
          onClick={onFavourite}
        >

          <Heart size={21} />

        </button>

        {/* IMAGE CAROUSEL DOTS */}

        {images.length > 1 && (

          <div className="sv-image-dots">

            {images.map((image, index) => (

              <button
                key={`${image}-${index}`}
                type="button"
                aria-label={`View photograph ${index + 1}`}
                aria-pressed={activeImage === index}
                className={
                  activeImage === index
                    ? 'active'
                    : ''
                }
                onClick={() => {

                  setActiveImage(index);
                  setFailedImage('');

                }}
              />

            ))}

          </div>

        )}

      </div>

      {/* VENUE INFORMATION */}

      <div className="sv-card-body">

        <h3>{venue.name}</h3>

        <div className="sv-card-location">

          <MapPin size={15} />

          <span>{getLocation(venue)}</span>

        </div>

        {/* RATINGS */}

        <div className="sv-card-rating">

          <Star size={17} />

          {rating > 0 ? (

            <>

              <strong>{rating.toFixed(1)}</strong>

              <span>({reviews} reviews)</span>

            </>

          ) : (

            <span>No rating data yet</span>

          )}

        </div>

        {/* SPORTS TAGS */}

        <div className="sv-card-tags">

          {getSports(venue).map((sport) => (

            <span key={sport}>

              <Trophy size={12} />

              {sport}

            </span>

          ))}

        </div>

        {/* AMENITIES */}

        <div className="sv-card-amenities">

          {amenities.slice(0, 3).map((amenity) => {

            const Icon =
              amenityIcons[amenity] || LayoutGrid;

            return (

              <span key={amenity}>

                <Icon size={13} />

                {amenity}

              </span>

            );

          })}

        </div>

        {/* PRICE AND BOOKING BUTTON */}

        <div className="sv-card-bottom">

          <div className="sv-price">

            <small>From</small>

            <div>

              <strong>
                LKR {money(venue.price)}
              </strong>

              <span> / hour</span>

            </div>

          </div>

          <button
            type="button"
            className="sv-btn"
            onClick={onBook}
          >

            Book Now

            <ArrowRight size={15} />

          </button>

        </div>

      </div>

    </article>

  );
}

/* ==========================================
   MAIN VENUES PAGE
========================================== */

export default function Venues({
  path = '/venues',
  header,
  footer,
  venueList = defaultVenues,
  sports = defaultSports,

  sport: externalSport,
  setSport: externalSetSport,

  query: externalQuery,
  setQuery: externalSetQuery,

  date: externalDate,
  setDate: externalSetDate,

  slot: externalSlot,
  setSlot: externalSetSlot,

  favourites,
  onToggleFavourite,
  onSelectVenue,

  go: navigate = go,
}) {

  const app = useApp();

  const list = Array.isArray(venueList)
    ? venueList
    : [];

  const initialSport =
    externalSport ?? app?.sport ?? 'All Sports';

  const initialQuery =
    externalQuery ?? app?.query ?? '';

  const sportOptions = [
    ...new Set([
      ...sports,
      ...list.flatMap(getSports),
    ]),
  ].filter(
    (item) => item && item !== 'All Sports'
  );

  const locations = [
    ...new Set(
      list.map((venue) =>
        getLocation(venue).split(',')[0].trim()
      ).filter(Boolean)
    ),
  ];

  const minPrice = Math.max(
    0,
    Math.min(
      500,
      ...list.map((venue) =>
        Math.floor(Number(venue.price || 0) / 500) * 500
      )
    )
  );

  const maxPrice = Math.max(
    5000,
    ...list.map((venue) =>
      Math.ceil(Number(venue.price || 0) / 500) * 500
    )
  );

  function emptyFilters() {
    return {
      location: 'All Locations',
      sports: [],
      query: '',
      min: minPrice,
      max: maxPrice,
      amenities: [],
      availableToday: false,
    };
  }

  const [draft, setDraft] = useState(() => ({
    ...emptyFilters(),
    sports:
      initialSport === 'All Sports'
        ? []
        : [initialSport],
    query: initialQuery,
  }));

  const [applied, setApplied] = useState(draft);

  const [searchDate, setSearchDate] = useState(
    externalDate ?? app?.date ?? ''
  );

  const [searchTime, setSearchTime] = useState(
    externalSlot ?? app?.slot ?? ''
  );

  const [sort, setSort] = useState('recommended');

  const [page, setPage] = useState(1);

  const [showFilters, setShowFilters] =
    useState(false);

  const [localFavourites, setLocalFavourites] =
    useState([]);

  const activeFavourites =
    favourites ?? localFavourites;

  const hasAvailabilityData = list.some(
    (venue) =>
      typeof venue.availableToday === 'boolean'
  );

  /* ========================================
     UPDATE FILTER VALUES
  ======================================== */

  function updateFilter(key, value) {

    setDraft((current) => ({
      ...current,
      [key]: value,
    }));

  }

  function toggleFilter(key, value) {

    setDraft((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter(
            (item) => item !== value
          )
        : [...current[key], value],
    }));

  }

  /* ========================================
     SYNCHRONIZE BOOKING DATE AND TIME
  ======================================== */

  function syncBookingTime() {

    const setDate =
      externalSetDate || app?.setDate;

    const setSlot =
      externalSetSlot || app?.setSlot;

    if (searchDate) {
      setDate?.(searchDate);
    }

    if (searchTime) {
      setSlot?.(searchTime);
    }

  }

  /* ========================================
     APPLY FILTERS
  ======================================== */

  function applyFilters(event) {

    event?.preventDefault();

    setApplied({
      ...draft,
      sports: [...draft.sports],
      amenities: [...draft.amenities],
    });

    const setSport =
      externalSetSport || app?.setSport;

    const setQuery =
      externalSetQuery || app?.setQuery;

    setSport?.(
      draft.sports.length === 1
        ? draft.sports[0]
        : 'All Sports'
    );

    setQuery?.(draft.query);

    syncBookingTime();

    setPage(1);
    setShowFilters(false);

  }

  /* ========================================
     RESET ALL FILTERS
  ======================================== */

  function resetFilters() {

    const reset = emptyFilters();

    setDraft(reset);
    setApplied(reset);

    const setSport =
      externalSetSport || app?.setSport;

    const setQuery =
      externalSetQuery || app?.setQuery;

    setSport?.('All Sports');
    setQuery?.('');

    setSort('recommended');
    setPage(1);

  }

  /* ========================================
     FILTER VENUES
  ======================================== */

  const filtered = list
    .map((venue, index) => ({
      venue,
      index,
    }))
    .filter(({ venue }) => {

      const matchLocation =
        applied.location === 'All Locations' ||
        getLocation(venue)
          .toLowerCase()
          .includes(
            applied.location.toLowerCase()
          );

      const matchSport =
        applied.sports.length === 0 ||
        getSports(venue).some((sport) =>
          applied.sports.includes(sport)
        );

      const matchName =
        venue.name.toLowerCase().includes(
          applied.query.toLowerCase().trim()
        );

      const matchPrice =
        Number(venue.price) >= applied.min &&
        Number(venue.price) <= applied.max;

      const matchAmenities =
        applied.amenities.every((amenity) =>
          getAmenities(venue).some(
            (value) =>
              value.toLowerCase() ===
              amenity.toLowerCase()
          )
        );

      const matchAvailability =
        !applied.availableToday ||
        venue.availableToday === true;

      return (
        matchLocation &&
        matchSport &&
        matchName &&
        matchPrice &&
        matchAmenities &&
        matchAvailability
      );

    });

  /* ========================================
     SORT VENUES
  ======================================== */

  if (sort === 'price-low') {

    filtered.sort(
      (a, b) =>
        a.venue.price - b.venue.price
    );

  } else if (sort === 'price-high') {

    filtered.sort(
      (a, b) =>
        b.venue.price - a.venue.price
    );

  } else if (sort === 'rating') {

    filtered.sort(
      (a, b) =>
        Number(b.venue.rating || 0) -
        Number(a.venue.rating || 0)
    );

  } else if (sort === 'name') {

    filtered.sort(
      (a, b) =>
        a.venue.name.localeCompare(b.venue.name)
    );

  }

  /* ========================================
     PAGINATION
  ======================================== */

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const currentPage = Math.min(
    page,
    totalPages
  );

  const visibleVenues = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function changePage(number) {

    setPage(number);

    document
      .getElementById('sv-results')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

  }

  /* ========================================
     FAVOURITES
  ======================================== */

  function toggleFavourite(index) {

    if (onToggleFavourite) {

      onToggleFavourite(index);

      return;

    }

    setLocalFavourites((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );

  }

  /* ========================================
     OPEN VENUE DETAILS
  ======================================== */

  function openVenue(index) {

    syncBookingTime();

    if (onSelectVenue) {

      onSelectVenue(index);

    } else {

      app?.setSelected?.(index);

      navigate(`/venues/${index}`);

    }

  }

  return (

    <div className="sportix-venues">

      {/* ==================================
          01. NAVIGATION HEADER
      ================================== */}

      {header ?? <Header path={path} />}

      <main className="sv-page">

        {/* ================================
            02. HERO BANNER
        ================================ */}

        <section className="sv-hero">

          <img
            className="sv-hero-image"
            src="/images/venue1.jpg"
            alt=""
            fetchPriority="high"
          />

          <div className="sv-hero-overlay" />

          <div className="sv-hero-decoration-left" />

          <div className="sv-hero-decoration-right" />

          <div className="sv-hero-inner">

            <div className="sv-hero-copy">

              <div className="sv-eyebrow">

                <span />

                Explore Venues

              </div>

              <h1>

                Sports <em>Venues</em>

              </h1>

              <p>

                Discover and book top sports venues
                in Jaffna and the Northern Province.

              </p>

            </div>

          </div>

        </section>

        {/* ============================
            03. FLOATING SEARCH BAR
        ============================ */}

        <form
          className="sv-searchbar"
          onSubmit={applyFilters}
        >

          {/* LOCATION */}

          <div className="sv-search-field">

            <MapPin size={23} />

            <select
              aria-label="Select location"
              value={draft.location}
              onChange={(event) =>
                updateFilter(
                  'location',
                  event.target.value
                )
              }
            >

              <option value="All Locations">
                Select Location
              </option>

              {locations.map((location) => (

                <option key={location}>
                  {location}
                </option>

              ))}

            </select>

          </div>

          {/* SPORT */}

          <div className="sv-search-field">

            <Trophy size={23} />

            <select
              aria-label="Select sport"
              value={
                draft.sports.length > 1
                  ? '__multiple'
                  : draft.sports[0] || ''
              }
              onChange={(event) =>
                updateFilter(
                  'sports',
                  event.target.value
                    ? [event.target.value]
                    : []
                )
              }
            >

              <option value="">
                Select Sport
              </option>

              <option
                value="__multiple"
                disabled
              >
                Multiple Sports
              </option>

              {sportOptions.map((sport) => (

                <option key={sport}>
                  {sport}
                </option>

              ))}

            </select>

          </div>

          {/* DATE */}

          <div className="sv-search-field">

            <CalendarDays size={23} />

            <div className="sv-date-field">

              <label htmlFor="sv-date">

                Select Date

              </label>

              <input
                id="sv-date"
                type="date"
                value={searchDate}
                onChange={(event) =>
                  setSearchDate(event.target.value)
                }
              />

            </div>

          </div>

          {/* TIME */}

          <div className="sv-search-field">

            <Clock3 size={23} />

            <div className="sv-date-field">

              <label htmlFor="sv-time">

                Select Time

              </label>

              <input
                id="sv-time"
                type="time"
                value={searchTime}
                onChange={(event) =>
                  setSearchTime(event.target.value)
                }
              />

            </div>

          </div>

          {/* SEARCH BUTTON */}

          <button
            type="submit"
            className="sv-btn sv-search-btn"
          >

            <Search size={21} />

            Search Venues

          </button>

        </form>

        {/* =================================
            04. VENUE LISTING
        ================================= */}

        <div className="sv-container">

          {/* MOBILE FILTER BUTTON */}

          <button
            type="button"
            className="sv-mobile-filter"
            onClick={() =>
              setShowFilters(!showFilters)
            }
          >

            <SlidersHorizontal size={19} />

            Filters

            <ChevronDown size={17} />

          </button>

          <div className="sv-listing">

            {/* ==============================
                05. SIDEBAR FILTERS
            ============================== */}

            <aside
              className={`sv-filter-panel ${
                showFilters ? 'sv-filter-open' : ''
              }`}
            >

              <div className="sv-filter-heading">

                <h2>

                  <Filter size={23} />

                  Filters

                </h2>

                <button
                  type="button"
                  className="sv-reset"
                  onClick={resetFilters}
                >

                  Reset All

                  <RotateCcw size={13} />

                </button>

              </div>

              {/* VENUE NAME SEARCH */}

              <div className="sv-filter-group">

                <h3>

                  <Search size={19} />

                  Search

                </h3>

                <input
                  type="search"
                  aria-label="Search venue name"
                  placeholder="Search venue name"
                  value={draft.query}
                  onChange={(event) =>
                    updateFilter(
                      'query',
                      event.target.value
                    )
                  }
                />

              </div>

              {/* LOCATION FILTER */}

              <div className="sv-filter-group">

                <h3>

                  <MapPin size={19} />

                  Location

                </h3>

                <select
                  aria-label="Filter by location"
                  value={draft.location}
                  onChange={(event) =>
                    updateFilter(
                      'location',
                      event.target.value
                    )
                  }
                >

                  <option>All Locations</option>

                  {locations.map((location) => (

                    <option key={location}>

                      {location}

                    </option>

                  ))}

                </select>

              </div>

              {/* SPORTS FILTER */}

              <div className="sv-filter-group">

                <h3>

                  <Layers size={19} />

                  Sport

                </h3>

                {sportOptions.map((sport) => (

                  <label
                    className="sv-checkbox"
                    key={sport}
                  >

                    <input
                      type="checkbox"
                      checked={
                        draft.sports.includes(sport)
                      }
                      onChange={() =>
                        toggleFilter('sports', sport)
                      }
                    />

                    <span>{sport}</span>

                    <small>

                      (
                      {list.filter((venue) =>
                        getSports(venue).includes(sport)
                      ).length}
                      )

                    </small>

                  </label>

                ))}

              </div>

              {/* PRICE RANGE */}

              <div className="sv-filter-group">

                <h3>

                  <Tag size={19} />

                  Price Range (per hour)

                </h3>

                <p className="sv-range-value">

                  LKR {money(draft.min)}
                  {' – '}
                  LKR {money(draft.max)}

                </p>

                <div
                  className="sv-range"
                  style={{
                    '--range-start':
                      `${
                        (draft.min - minPrice) /
                        (maxPrice - minPrice) * 100
                      }%`,
                    '--range-end':
                      `${
                        (draft.max - minPrice) /
                        (maxPrice - minPrice) * 100
                      }%`,
                  }}
                >

                  <input
                    type="range"
                    aria-label="Minimum hourly price"
                    min={minPrice}
                    max={maxPrice}
                    step={100}
                    value={draft.min}
                    onChange={(event) =>
                      updateFilter(
                        'min',
                        Math.min(
                          Number(event.target.value),
                          draft.max - 100
                        )
                      )
                    }
                  />

                  <input
                    type="range"
                    aria-label="Maximum hourly price"
                    min={minPrice}
                    max={maxPrice}
                    step={100}
                    value={draft.max}
                    onChange={(event) =>
                      updateFilter(
                        'max',
                        Math.max(
                          Number(event.target.value),
                          draft.min + 100
                        )
                      )
                    }
                  />

                </div>

              </div>

              {/* AMENITIES FILTER */}

              <div className="sv-filter-group">

                <h3>

                  <LayoutGrid size={19} />

                  Amenities

                </h3>

                {amenityOptions.map((amenity) => (

                  <label
                    className="sv-checkbox"
                    key={amenity}
                  >

                    <input
                      type="checkbox"
                      checked={
                        draft.amenities.includes(amenity)
                      }
                      onChange={() =>
                        toggleFilter(
                          'amenities',
                          amenity
                        )
                      }
                    />

                    <span>{amenity}</span>

                    <small>

                      (
                      {list.filter((venue) =>
                        getAmenities(venue).some(
                          (value) =>
                            value.toLowerCase() ===
                            amenity.toLowerCase()
                        )
                      ).length}
                      )

                    </small>

                  </label>

                ))}

              </div>

              {/* AVAILABILITY FILTER */}

              <div className="sv-filter-group">

                <h3>

                  <CalendarDays size={19} />

                  Availability

                </h3>

                <label className="sv-checkbox">

                  <input
                    type="checkbox"
                    disabled={!hasAvailabilityData}
                    checked={draft.availableToday}
                    onChange={(event) =>
                      updateFilter(
                        'availableToday',
                        event.target.checked
                      )
                    }
                  />

                  <span>Available Today</span>

                  <small>

                    (
                    {list.filter(
                      (venue) =>
                        venue.availableToday === true
                    ).length}
                    )

                  </small>

                </label>

                {!hasAvailabilityData && (

                  <p className="sv-filter-note">

                    Live availability is not connected.

                  </p>

                )}

              </div>

              {/* APPLY FILTERS */}

              <button
                type="button"
                className="sv-btn sv-apply-btn"
                onClick={applyFilters}
              >

                <Filter size={18} />

                Apply Filters

              </button>

            </aside>

            {/* ==============================
                06. VENUE RESULTS
            ============================== */}

            <section
              className="sv-results"
              id="sv-results"
            >

              {/* RESULTS HEADING */}

              <div className="sv-results-header">

                <h2>

                  <strong>{filtered.length}</strong>

                  {' '}Venues Found

                </h2>

                <div className="sv-sort">

                  <label htmlFor="sv-sort">

                    Sort By:

                  </label>

                  <select
                    id="sv-sort"
                    value={sort}
                    onChange={(event) => {

                      setSort(event.target.value);
                      setPage(1);

                    }}
                  >

                    <option value="recommended">
                      Recommended
                    </option>

                    <option value="price-low">
                      Price: Low to High
                    </option>

                    <option value="price-high">
                      Price: High to Low
                    </option>

                    <option value="rating">
                      Highest Rated
                    </option>

                    <option value="name">
                      Name: A to Z
                    </option>

                  </select>

                </div>

              </div>

              {/* ACTIVE FILTER TAGS */}

              {(applied.sports.length > 0 ||
                applied.location !== 'All Locations') && (

                <div className="sv-active-filters">

                  {applied.location !==
                    'All Locations' && (

                    <span>{applied.location}</span>

                  )}

                  {applied.sports.map((sport) => (

                    <span key={sport}>{sport}</span>

                  ))}

                  <button
                    type="button"
                    onClick={resetFilters}
                  >

                    Clear Filters

                    <X size={13} />

                  </button>

                </div>

              )}

              {/* VENUE CARDS */}

              {visibleVenues.length > 0 ? (

                <div className="sv-venue-grid">

                  {visibleVenues.map(
                    ({ venue, index }) => (

                      <VenueCard
                        key={venue.id ?? index}
                        venue={venue}
                        favourite={
                          activeFavourites.includes(index)
                        }
                        onFavourite={() =>
                          toggleFavourite(index)
                        }
                        onBook={() =>
                          openVenue(index)
                        }
                      />

                    )
                  )}

                </div>

              ) : (

                <div className="sv-empty">

                  <Search size={48} />

                  <h3>No venues found</h3>

                  <p>

                    Try changing your location, sport
                    or price range.

                  </p>

                  <button
                    type="button"
                    className="sv-btn"
                    onClick={resetFilters}
                  >

                    Reset Filters

                  </button>

                </div>

              )}

              {/* DEMO DATA NOTICE */}

              <p className="sv-demo-note">

                Venue information is based on demo data.
                Dates and times are carried to booking;
                live availability requires backend integration.

              </p>

              {/* ============================
                  07. PAGINATION
              ============================ */}

              {filtered.length > 0 && (

                <div className="sv-pagination">

                  <button
                    type="button"
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() =>
                      changePage(currentPage - 1)
                    }
                  >

                    <ChevronLeft size={19} />

                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((number) => (

                    <button
                      type="button"
                      key={number}
                      className={
                        currentPage === number
                          ? 'active'
                          : ''
                      }
                      aria-current={
                        currentPage === number
                          ? 'page'
                          : undefined
                      }
                      onClick={() =>
                        changePage(number)
                      }
                    >

                      {number}

                    </button>

                  ))}

                  <button
                    type="button"
                    aria-label="Next page"
                    disabled={
                      currentPage === totalPages
                    }
                    onClick={() =>
                      changePage(currentPage + 1)
                    }
                  >

                    <ChevronRight size={19} />

                  </button>

                </div>

              )}

            </section>

          </div>

        </div>

      </main>

      {/* ==================================
          08. FOOTER
      ================================== */}

      {footer ?? <Footer />}

    </div>

  );
}