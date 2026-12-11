
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import {
  CalendarDays,
  MapPin,
  Search,
  Heart,
  CreditCard,
  CheckCircle,
  Menu,
  User,
  LayoutDashboard,
  Building2,
  Settings,
  Bell,
  LogOut,
  Users,
  Trophy,
  BarChart3,
  Clock,
  ArrowRight,
  Plus,
  ClipboardList,
  Wallet,
  Layers,
  Smartphone,
  Landmark,
  ShieldCheck,
  UploadCloud,
  Copy,
  Mail,
  ChevronLeft,
  ExternalLink,
} from 'lucide-react';

/* ==========================================
   PAGE IMPORTS
========================================== */

import HomePage from './pages/Home.jsx';
import AboutPage from './pages/About.jsx';
import SportsPage from './pages/Sports.jsx';
import VenuesPage from './pages/Venues.jsx';
import ContactPage from './pages/Contact.jsx';
import LoginPage from './pages/authentication/Login.jsx';
import AdminLoginPage from './pages/authentication/AdminLogin.jsx';
import RegisterPage from './pages/authentication/Register.jsx';
import VerifyPage from './pages/authentication/Verify.jsx';
import SelectRolePage from './pages/authentication/SelectRole.jsx';
import VenueDetailPage from './pages/VenueDetail.jsx';
import CheckoutPage from './pages/checkout/Checkout.jsx';
import PaymentFlow from './pages/PaymentFlow.jsx';

import FooterComponent from './components/Footer.jsx';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { venues } from './constants/data.js';

/* ==========================================
   CSS IMPORTS
========================================== */

import './style.css';
import './about.css';
import './sports.css';
import './site-chrome.css';

/* ==========================================
   SPORTS DATA
========================================== */

const sports = [
  'Futsal',
  'Badminton',
  'Cricket Nets',
  'Tennis',
  'Basketball',
  'Table Tennis',
  'Bowling',
];

const imgs = [
  'futsal',
  'badminton',
  'cricket',
  'tennis',
  'basketball',
  'table-tennis',
  'bowling',
];

/* ==========================================
   UTILITY FUNCTIONS
========================================== */

const money = (n) =>
  'LKR ' + Number(n).toLocaleString('en-LK');

const photo = (name) =>
  '/images/' + name + '.jpg';

const go = (path) => {
  window.location.hash = path;
};

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '');

/* ==========================================
   USER ROLE CONFIGURATION
========================================== */

const roles = {
  customer: [
    'Dashboard',
    'Explore Sports',
    'Find Venues',
    'My Bookings',
    'Favourites',
    'Notifications',
    'My Account',
    'Account Settings',
    'Help & Support',
  ],

  owner: [
    'Dashboard',
    'My Venues',
    'Manage Courts',
    'Availability Calendar',
    'Bookings',
    'Manual Booking',
    'Pricing',
    'Payment Verification',
    'Earnings',
    'Reviews',
    'Reports',
    'Settings',
  ],

  admin: [
    'Dashboard',
    'Users Management',
    'Venues Management',
    'Bookings',
    'Payments & Transactions',
    'Reports & Analytics',
    'Content Management',
    'Region & Locations',
    'Settings',
    'System Logs',
  ],

  school: [
    'Dashboard',
    'Students',
    'Staff',
    'Achievements',
    'Verification',
    'Reports',
    'School Settings',
  ],

  coordinator: [
    'Dashboard',
    'Students',
    'Add Achievement',
    'Team Achievements',
    'Submission History',
    'Correction Requests',
    'Reports',
  ],

  student: [
    'Dashboard',
    'My Profile',
    'My Achievements',
    'Individual Achievements',
    'Team Achievements',
    'Settings',
  ],

  organizer: [
    'Dashboard',
    'My Events',
    'Create Event',
    'Participants',
    'Teams',
    'Match Schedule',
    'Scorekeepers',
    'Result Verification',
    'Standings',
    'Reports',
  ],

  scorekeeper: [
    'Live Scoring',
    'My Matches',
    'Score History',
    'Settings',
  ],
};

/* ==========================================
   ROLE DISPLAY NAMES
========================================== */

const roleNames = {
  customer: 'Customer',
  owner: 'Venue Owner',
  admin: 'Administrator',
  school: 'School Administrator',
  coordinator: 'Sports Coordinator',
  student: 'Student',
  organizer: 'Event Organizer',
  scorekeeper: 'Scorekeeper',
};

/* ==========================================
   SHARED BUTTON COMPONENT
========================================== */

function Button({
  children,
  onClick,
  outline = false,
  type = 'button',
}) {
  return (
    <button
      type={type}
      className={'btn ' + (outline ? 'outline' : '')}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/* ==========================================
   SHARED LOGO COMPONENT
========================================== */

function Logo() {
  return (
    <a className="logo" href="#/">
      <img
        src="/images/logo.png"
        alt="Sportix"
      />
    </a>
  );
}

/* ==========================================
   SHARED IMAGE COMPONENT
========================================== */

function Pic({ name, ...props }) {
  return (
    <img
      src={photo(name)}
      {...props}
    />
  );
}

/* ==========================================
   SHARED BANNER COMPONENT
========================================== */

function Banner({ title, sub }) {
  return (
    <div className="banner">
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  );
}

/* ==========================================
   MAIN APPLICATION
========================================== */

function App() {

  /* ========================================
     APPLICATION ROUTING
  ======================================== */

  const [path, setPath] = useState(
    window.location.hash.slice(1) || '/'
  );

  const [adminDemoSigned, setAdminDemoSigned] =
    useState(false);

  const adminRoute = path.split('?')[0];

  const isAdminRoute =
    adminRoute === '/admin' ||
    adminRoute.startsWith('/admin/');

  useEffect(() => {

    const handleHashChange = () => {
      setPath(
        window.location.hash.slice(1) || '/'
      );

      window.scrollTo(0, 0);
    };

    window.addEventListener(
      'hashchange',
      handleHashChange
    );

    return () => {
      window.removeEventListener(
        'hashchange',
        handleHashChange
      );
    };

  }, []);

  /* ========================================
     APPLICATION STATE
  ======================================== */

  const {
    sport,
    setSport,
    query,
    setQuery,
    date,
    setDate,
    slot,
    setSlot,
    court,
    setCourt,
    selected,
    setSelected,
    payment,
    setPayment,
    signed,
    setSigned,
    bookings,
    saveBookings: save,
    fav,
    notice,
    notify,
    tab,
    setTab,
    score,
    setScore,
    nav,
    setNav,
    toggleFav: toggle,
  } = useApp();

  useEffect(() => {
    if (
      isAdminRoute &&
      adminRoute !== '/admin/login' &&
      !adminDemoSigned
    ) {
      go('/admin/login');
    }
  }, [
    isAdminRoute,
    adminRoute,
    adminDemoSigned
  ]);

  const v = Number.isInteger(selected)
    ? venues[selected]
    : undefined;

  /* ========================================
     SELECT VENUE
  ======================================== */

  const pick = (index) => {

    setSelected(index);

    go('/venues/' + index);

  };

  /* ========================================
     NAVIGATION LINKS
  ======================================== */

  const links = [
    'Home',
    'Sports',
    'Venues',
    'About Us',
    'Contact',
  ];

  const urls = [
    '/',
    '/sports',
    '/venues',
    '/about',
    '/contact',
  ];

  /* ========================================
     WEBSITE HEADER
  ======================================== */

  const header = (

    <header className="site-header">

      <Logo />

      <nav className={nav ? 'open' : ''}>

        {links.map((link, index) => (

          <a
            key={link}
            className={
              path === urls[index]
                ? 'active'
                : ''
            }
            href={'#' + urls[index]}
            aria-current={
              path === urls[index]
                ? 'page'
                : undefined
            }
          >
            {link}
          </a>

        ))}

      </nav>

      <div className="headright">

        <span>
          ◉ EN / தமிழ்
        </span>

        <Button
          outline
          onClick={() =>
            go(
              signed
                ? '/customer/dashboard'
                : '/login'
            )
          }
        >
          {signed ? 'My Account' : 'Log In'}
        </Button>

        <Button onClick={() => go('/venues')}>

          Book a Court

          <ArrowRight />

        </Button>

        <button
          type="button"
          className="mobile"
          aria-label="Toggle navigation menu"
          aria-expanded={nav}
          onClick={() => setNav(!nav)}
        >

          <Menu />

        </button>

      </div>

    </header>

  );

  /* ========================================
     WEBSITE FOOTER
  ======================================== */

  const footer = <FooterComponent />;

  /* ========================================
     SPORTS SEARCH BAR
  ======================================== */

  function Searchbar() {

    return (

      <div className="searchbar">

        {/* LOCATION */}

        <label>

          <MapPin />

          Location

          <select>

            <option>Jaffna, Sri Lanka</option>
            <option>Nallur</option>
            <option>Kokuvil</option>

          </select>

        </label>

        {/* SPORT */}

        <label>

          Sport

          <select
            value={sport}
            onChange={(e) =>
              setSport(e.target.value)
            }
          >

            <option>All Sports</option>

            {sports.map((item) => (

              <option key={item}>
                {item}
              </option>

            ))}

          </select>

        </label>

        {/* DATE */}

        <label>

          Date

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

        </label>

        {/* TIME */}

        <label>

          Time

          <input
            type="time"
            value={slot}
            onChange={(e) =>
              setSlot(e.target.value)
            }
          />

        </label>

        {/* SEARCH BUTTON */}

        <Button onClick={() => go('/venues')}>

          <Search />

          Search Venues

        </Button>

      </div>

    );

  }

  /* ========================================
     VENUE CARDS
  ======================================== */

  function Cards({ list = venues }) {

    return (

      <div className="cards">

        {list.map((item) => {

          const index = venues.indexOf(item);

          return (

            <article
              className="venue"
              key={item.name}
            >

              <div className="imagewrap">

                <Pic
                  name={item.img}
                  alt={item.name}
                />

                <button
                  type="button"
                  className={
                    'heart ' +
                    (fav.includes(index)
                      ? 'liked'
                      : '')
                  }
                  aria-label={
                    fav.includes(index)
                      ? 'Remove from favourites'
                      : 'Add to favourites'
                  }
                  aria-pressed={fav.includes(index)}
                  onClick={() => toggle(index)}
                >

                  <Heart />

                </button>

              </div>

              <div className="pad">

                <h3>{item.name}</h3>

                <p>

                  <MapPin size={15} />

                  {item.loc}

                </p>

                <span className="pill">
                  {item.sport}
                </span>

                <p>
                  Indoor courts · Parking ·
                  Changing room
                </p>

                <div className="spread">

                  <strong>

                    From {money(item.price)} / hour

                  </strong>

                  <Button
                    onClick={() => pick(index)}
                  >

                    View Venue

                    <ArrowRight />

                  </Button>

                </div>

              </div>

            </article>

          );

        })}

      </div>

    );

  }

  /* ========================================
     PUBLIC WEBSITE ROUTES
  ======================================== */

  function Public() {

    /* ======================================
       01. HOME PAGE
    ====================================== */

    if (path === '/') {

      return (

        <HomePage
          path={path}
          header={header}
          footer={footer}
          searchbar={Searchbar()}
          venueCards={Cards({})}
          setSport={setSport}
          sports={sports}
          imgs={imgs}
          go={go}
          Button={Button}
        />

      );

    }

    /* ======================================
       02. ABOUT US PAGE
       NEW ABOUT PAGE CONNECTION
    ====================================== */

    if (path === '/about') {

      return (

        <AboutPage
          path={path}
          header={header}
          footer={footer}
        />

      );

    }

    /* ======================================
       03. CONTACT US PAGE
    ====================================== */

    if (path === '/contact') {

      return (

        <ContactPage
          path={path}
          header={header}
          footer={footer}
        />

      );

    }

    /* ======================================
       04. SPORTS PAGE
    ====================================== */

    if (path === '/sports') {

      return (

        <SportsPage
          path={path}
          header={header}
          footer={footer}
          venueCards={Cards({})}
          setSport={setSport}
          go={go}
        />

      );

    }

    /* ======================================
       05. VENUE LISTING PAGE
    ====================================== */

    if (path === '/venues') {

      return (

        <VenuesPage
          path={path}
          header={header}
          footer={footer}
          venueList={venues}
          sports={sports}
          sport={sport}
          setSport={setSport}
          query={query}
          setQuery={setQuery}
          date={date}
          setDate={setDate}
          slot={slot}
          setSlot={setSlot}
          favourites={fav}
          onToggleFavourite={toggle}
          onSelectVenue={pick}
          go={go}
        />

      );

    }

    /* ==========================================
       VENUE DETAILS AND COURT BOOKING PAGE
    ========================================== */

    if (/^\/venues\/\d/.test(path)) {
      return (
        <VenueDetailPage
          path={path}
          venueList={venues}
          header={header}
          footer={footer}
          go={go}
          bookingState={{
            date,
            setDate,
            slot,
            setSlot,
            court,
            setCourt,
            selected,
            setSelected,
            signed,
            sport,
            fav,
            toggleFav: toggle,
            bookings,
          }}
        />
      );
    }

    /* ======================================
       07. AUTHENTICATION PAGES
    ====================================== */

    if (path.split('?')[0] === '/login') {
      return (
        <LoginPage
          path={path}
          setSigned={setSigned}
          go={go}
        />
      );
    }

    if (path.split('?')[0] === '/register') {
      return (
        <RegisterPage
          path={path}
          go={go}
        />
      );
    }

    if (path.split('?')[0] === '/verify') {
      return (
        <VerifyPage
          path={path}
          go={go}
        />
      );
    }

    if (path.split('?')[0] === '/select-role') {
      return (
        <SelectRolePage
          path={path}
          go={go}
        />
      );
    }

    if (
      [
        '/forgot',
        '/reset',
      ].some((item) => path.startsWith(item))
    ) {

      const currentPath = path.split('?')[0];

      const forgot = currentPath === '/forgot';

      const reset = currentPath === '/reset';

      function handleAuthSubmit(event) {

        event.preventDefault();

        if (forgot) {

          go('/reset');

        } else if (reset) {

          go('/login');

        } else {

          setSigned(true);

          go(
            path.includes('?booking')
              ? '/checkout'
              : '/customer/dashboard'
          );

        }

      }

      return (

        <>

          {header}

          <main className="auth">

            {/* AUTHENTICATION IMAGE */}

            <div className="authphoto">

              <h1>

                Welcome Back to Sportix

              </h1>

              <p>
                Discover and book sports
                venues in Jaffna.
              </p>

            </div>

            {/* AUTHENTICATION FORM */}

            <form
              className="panel"
              onSubmit={handleAuthSubmit}
            >

              <h1>

                {forgot
                  ? 'Forgot Password?'
                  : reset
                  ? 'Reset Password'
                  : 'Log In to Your Account'}

              </h1>

              {/* EMAIL */}

              {!reset && (

                <label>

                  Email Address

                  <input
                    type="email"
                    required
                    placeholder="player@example.com"
                  />

                </label>

              )}

              {/* VERIFICATION CODE */}

              {reset && (

                <label>

                  Verification Code

                  <input
                    pattern="[0-9]{6}"
                    required
                    placeholder="000000"
                  />

                </label>

              )}

              {/* PASSWORD */}

              {!forgot && (

                <label>

                  {reset
                    ? 'New Password'
                    : 'Password'}

                  <input
                    type="password"
                    minLength={8}
                    required
                  />

                </label>

              )}

              {/* CONFIRM PASSWORD */}

              {reset && (

                <label>

                  Confirm Password

                  <input
                    type="password"
                    minLength={8}
                    required
                  />

                </label>

              )}

              {/* SUBMIT BUTTON */}

              <Button type="submit">

                {forgot
                  ? 'Send Verification Code'
                  : reset
                  ? 'Reset Password'
                  : 'Log In'}

              </Button>

              <p>

                <a href="#/forgot">

                  Forgot Password?

                </a>

              </p>

              <p>

                <a
                  href={
                    '#/register'
                  }
                >

                  New to Sportix? Register

                </a>

              </p>

              <small>
                Demo authentication only —
                no credentials are transmitted.
              </small>

            </form>

          </main>

          {footer}

        </>

      );

    }

    /* ======================================
       PAYMENT, BANK TRANSFER AND CONFIRMATION
    ====================================== */

    if (
      [
        '/payment',
        '/bank-transfer',
        '/confirmation',
      ].includes(path.split('?')[0])
    ) {
      return (
        <PaymentFlow
          path={path}
          header={header}
          footer={footer}
          signed={signed}
          bookings={bookings}
          payment={payment}
          setPayment={setPayment}
          go={go}
          onSave={(record) => {
            save([
              record,
              ...bookings.filter(
                (booking) => booking.id !== record.id
              ),
            ]);
          }}
        />
      );
    }

    /* ======================================
       BOOKING SUMMARY AND CHECKOUT
    ====================================== */

    if (path.split('?')[0] === '/checkout') {
      return (
        <CheckoutPage
          header={header}
          footer={footer}
          go={go}
        />
      );
    }

    /* ======================================
       09. FALLBACK PUBLIC PAGE
    ====================================== */

    return (

      <>

        {header}

        <main className="panel">

          <h1>

            {path.slice(1).replaceAll('-', ' ')}

          </h1>

          <p>
            Content pending approval.
          </p>

          <Button onClick={() => go('/')}>

            Back to Home

          </Button>

        </main>

        {footer}

      </>

    );

  }

  /* ========================================
     DASHBOARD APPLICATION
  ======================================== */

  function Dashboard() {

    const role = path.split('/')[1];

    const menu = roles[role];

    const page =
      path.split('/')[2] || 'dashboard';

    const title =
      menu.find(
        (item) => slug(item) === page
      ) || 'Dashboard';

    const home =
      page === 'dashboard' ||
      page === 'live-scoring';

    /* ======================================
       DASHBOARD METRICS
    ====================================== */

    const data =

      role === 'customer' ? [

        [
          'Upcoming Bookings',
          bookings.filter(
            (item) => item.status === 'Confirmed'
          ).length,
        ],

        ['Completed Bookings', 0],

        [
          'Cancelled Bookings',
          bookings.filter(
            (item) => item.status === 'Cancelled'
          ).length,
        ],

        ['Favourite Venues', fav.length],

      ] : role === 'owner' ? [

        ['Today’s Bookings', 18],
        ['Monthly Revenue', 'LKR 185,000'],
        ['Active Courts', 4],
        ['Occupancy Rate', '78%'],

      ] : role === 'admin' ? [

        ['Total Bookings', 1248],
        ['Total Users', 3560],
        ['Registered Venues', 42],
        ['Total Courts', 118],
        ['Total Revenue', 'LKR 4,985,000'],

      ] : role === 'school' ? [

        ['Total Students', 1284],
        ['Active Athletes', 382],
        ['Verified Achievements', 56],
        ['Pending Verification', 12],

      ] : role === 'coordinator' ? [

        ['Assigned Students', 382],
        ['Achievements', 56],
        ['Pending Verification', 12],
        ['Verified Records', 44],

      ] : role === 'student' ? [

        ['Sports', 3],
        ['Verified Achievements', 6],
        ['Gold', 2],
        ['Silver', 3],

      ] : [

        ['Total Events', 12],
        ['Participants', 382],
        ['Upcoming Events', 5],
        ['Completed Events', 4],

      ];

    /* ======================================
       DASHBOARD QUICK ACTIONS
    ====================================== */

    const actions =

      role === 'owner' ? [

        'Add Court',
        'Block Time Slot',
        'Verify Payment',
        'Edit Pricing',

      ] : role === 'admin' ? [

        'Add Venue',
        'Manage Courts',
        'Verify Payments',
        'Generate Report',

      ] : role === 'customer' ? [

        'Book a Court',
        'Find Venues',
        'My Bookings',
        'Help & Support',

      ] : role === 'organizer' ? [

        'Create Event',
        'Participants',
        'Match Schedule',
        'Result Verification',

      ] : [

        'Students',
        'Achievements',
        'Reports',
        'Settings',

      ];

    /* ======================================
       DASHBOARD ACTION HANDLER
    ====================================== */

    const action = (value) => {

      if (
        value === 'Book a Court' ||
        value === 'Find Venues'
      ) {

        go('/venues');

      } else {

        const matchingMenu = menu.find(
          (item) =>
            item === value ||
            item.toLowerCase().includes(
              value
                .toLowerCase()
                .split(' ')
                .at(-1)
            )
        );

        if (matchingMenu) {

          go(
            '/' +
            role +
            '/' +
            slug(matchingMenu)
          );

        } else {

          notify('Demo action: ' + value);

        }

      }

    };

    /* ======================================
       DASHBOARD RECORDS COMPONENT
    ====================================== */

    function Records() {

      const list =

        role === 'customer'

          ? bookings.filter(
              (booking) =>
                tab === 'All' ||
                booking.status === tab
            )

          : [

              {
                id: 'SPX-DEMO-001',
                venue: venues[0].name,
                date: '2026-12-05',
                slot: '12:00',
                price: 2500,
                status: 'Confirmed',
                payment: 'Demo paid',
              },

              {
                id: 'SPX-DEMO-002',
                venue: venues[1].name,
                date: '2026-12-06',
                slot: '15:00',
                price: 1500,
                status: 'Pending',
                payment: 'Pending verification',
              },

            ];

      return (

        <div className="panel">

          <div className="spread">

            <h2>

              {role === 'customer'
                ? 'My Bookings'
                : 'Recent Reservations'}

            </h2>

            <a
              href={
                '#/' +
                role +
                '/' +
                (
                  role === 'customer'
                    ? 'my-bookings'
                    : 'bookings'
                )
              }
            >

              View All →

            </a>

          </div>

          {/* BOOKING STATUS TABS */}

          <div className="tabs">

            {[
              'All',
              'Confirmed',
              'Pending',
              'Cancelled',
            ].map((item) => (

              <button
                type="button"
                key={item}
                className={
                  tab === item
                    ? 'selected'
                    : ''
                }
                onClick={() => setTab(item)}
              >

                {item}

              </button>

            ))}

          </div>

          {/* BOOKING TABLE */}

          {!list.length ? (

            <p>

              No demo bookings yet.{' '}

              <a href="#/venues">

                Book a court

              </a>.

            </p>

          ) : (

            <div className="tablewrap">

              <table>

                <thead>

                  <tr>

                    {[
                      'Reference',
                      'Venue',
                      'Date & Time',
                      'Amount',
                      'Payment',
                      'Status',
                      'Action',
                    ].map((item) => (

                      <th key={item}>

                        {item}

                      </th>

                    ))}

                  </tr>

                </thead>

                <tbody>

                  {list.map((booking) => (

                    <tr key={booking.id}>

                      <td>{booking.id}</td>

                      <td>{booking.venue}</td>

                      <td>

                        {booking.date} ·
                        {' '}{booking.slot}

                      </td>

                      <td>

                        {money(booking.price)}

                      </td>

                      <td>{booking.payment}</td>

                      <td>

                        <span className="pill">

                          {booking.status}

                        </span>

                      </td>

                      <td>

                        <Button
                          outline
                          onClick={() => {

                            if (role === 'customer') {

                              localStorage.setItem(
                                'sportix-current',
                                booking.id
                              );

                              go(
                                '/customer/booking-details'
                              );

                            } else {

                              notify(
                                'Demo record ' +
                                booking.id
                              );

                            }

                          }}
                        >

                          View Details

                        </Button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      );

    }

    /* ======================================
       DASHBOARD CHART COMPONENT
    ====================================== */

    function Chart() {

      return (

        <div className="panel">

          <h2>
            Booking & Revenue Trends
          </h2>

          <div className="chart">

            {[
              35, 43, 32, 56,
              49, 62, 52, 71,
              65, 80, 73, 91,
              85, 100,
            ].map((height, index) => (

              <div
                key={index}
                style={{
                  height: height + '%',
                }}
              />

            ))}

          </div>

          <div className="spread muted">

            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>

          </div>

        </div>

      );

    }

    /* ======================================
       DASHBOARD CALENDAR COMPONENT
    ====================================== */

    function Calendar() {

      return (

        <div className="panel">

          <h2>
            Court Availability Calendar
          </h2>

          <p>December 2026</p>

          <div className="calendar">

            {[
              'M',
              'T',
              'W',
              'T',
              'F',
              'S',
              'S',

              ...Array.from(
                { length: 31 },
                (_, index) => index + 1
              ),

            ].map((day, index) => (

              <button
                type="button"
                key={index}
                className={
                  day === 5
                    ? 'selected'
                    : ''
                }
                onClick={() => {

                  if (typeof day === 'number') {

                    setDate(
                      '2026-12-' +
                      String(day).padStart(2, '0')
                    );

                  }

                }}
              >

                {day}

              </button>

            ))}

          </div>

          <p>Selected: {date}</p>

        </div>

      );

    }

    /* ======================================
       QUICK ACTIONS COMPONENT
    ====================================== */

    function Quick() {

      return (

        <div className="panel">

          <h2>Quick Actions</h2>

          <div className="two">

            {actions.map((item) => (

              <button
                type="button"
                className="quick"
                key={item}
                onClick={() => action(item)}
              >

                <Plus />

                {item}

              </button>

            ))}

          </div>

        </div>

      );

    }

    /* ======================================
       SCOREKEEPER INTERFACE
    ====================================== */

    function Score() {

      return (

        <div className="panel">

          <div className="banner">

            <h2>Demo Futsal Match</h2>

            <h1>

              Team A {score[0]} – {score[1]} Team B

            </h1>

            <p>Second Half · Demo</p>

          </div>

          <div className="two">

            {score.map((value, index) => (

              <div
                className="panel"
                key={index}
              >

                <h2>

                  Team {index ? 'B' : 'A'}:
                  {' '}{value}

                </h2>

                <Button
                  onClick={() =>

                    setScore((current) =>
                      current.map(
                        (item, position) =>
                          position === index
                            ? item + 1
                            : item
                      )
                    )

                  }
                >

                  + Goal

                </Button>

                <Button
                  outline
                  onClick={() =>

                    setScore((current) =>
                      current.map(
                        (item, position) =>
                          position === index
                            ? Math.max(0, item - 1)
                            : item
                      )
                    )

                  }
                >

                  Undo

                </Button>

              </div>

            ))}

          </div>

          <Button
            onClick={() =>
              notify(
                'Demo result submitted for review'
              )
            }
          >

            Submit Final Result

          </Button>

        </div>

      );

    }

    /* ======================================
       DASHBOARD PAGE ROUTING
    ====================================== */

    function Page() {

      /* SCOREKEEPER HOME */

      if (role === 'scorekeeper' && home) {

        return <Score />;

      }

      /* DASHBOARD HOME */

      if (home) {

        return (

          <>

            {/* WELCOME BANNER */}

            <div className="dashbanner">

              <div>

                <h1>

                  {role === 'customer'
                    ? 'Welcome Back, Player!'
                    : role === 'owner'
                    ? 'Manage Your Venue with Confidence'
                    : role === 'admin'
                    ? 'Welcome to Sportix Admin Panel'
                    : roleNames[role] + ' Portal'}

                </h1>

                <p>

                  {role === 'customer'
                    ? 'Your next game is just a few clicks away.'
                    : 'Monitor and manage your authorized workspace.'}

                </p>

                <Button
                  onClick={() =>
                    action(actions[0])
                  }
                >

                  {actions[0]} →

                </Button>

              </div>

            </div>

            {/* DASHBOARD STATISTICS */}

            <div className="metrics">

              {data.map(([key, value], index) => {

                const Icon = [
                  CalendarDays,
                  Users,
                  Building2,
                  Trophy,
                  Wallet,
                ][index % 5];

                return (

                  <div
                    className="metric"
                    key={key}
                  >

                    <Icon />

                    <div>

                      <small>{key}</small>

                      <h2>{value}</h2>

                    </div>

                  </div>

                );

              })}

            </div>

            {/* DASHBOARD MAIN CONTENT */}

            <div className="dashcols">

              <div>

                {role === 'customer'
                  ? <Records />
                  : <Chart />}

              </div>

              <div>

                {role === 'owner'
                  ? <Calendar />
                  : <Quick />}

              </div>

            </div>

            {/* CUSTOMER DASHBOARD */}

            {role === 'customer' ? (

              <>

                <h2>
                  Recommended Venues in Jaffna
                </h2>

                {Cards({})}

              </>

            ) : (

              <>

                <Records />

                <div className="dashcols">

                  <Quick />

                  <div className="panel">

                    <h2>

                      {
                        role === 'owner' ||
                        role === 'admin'
                          ? 'Payment Verification'
                          : 'Recent Achievements'
                      }

                    </h2>

                    {[
                      'Pending review',
                      'Verified record',
                      'Recently updated',
                    ].map((item) => (

                      <p key={item}>

                        <CheckCircle />

                        {item}

                      </p>

                    ))}

                  </div>

                </div>

              </>

            )}

          </>

        );

      }

      /* ====================================
         MY BOOKINGS
      ==================================== */

      if (
        page === 'my-bookings' ||
        page === 'bookings'
      ) {

        return <Records />;

      }

      /* ====================================
         BOOKING DETAILS
      ==================================== */

      if (page === 'booking-details') {

        const booking =

          bookings.find(
            (item) =>
              item.id ===
              localStorage.getItem('sportix-current')
          ) || bookings[0];

        return (

          <div className="panel">

            <h2>Booking Details</h2>

            {booking ? (

              <>

                <p>

                  {booking.id} · {booking.status}

                </p>

                <h2>{booking.venue}</h2>

                <p>

                  {booking.date} ·
                  {' '}{booking.slot} ·
                  {' '}{booking.court}

                </p>

                <p>

                  {money(booking.price)} ·
                  {' '}{booking.payment}

                </p>

                <Button
                  onClick={() =>
                    go('/customer/cancellation')
                  }
                >

                  Cancel Booking

                </Button>

              </>

            ) : (

              <p>No booking selected.</p>

            )}

          </div>

        );

      }

      /* ====================================
         BOOKING CANCELLATION
      ==================================== */

      if (page === 'cancellation') {

        const booking =

          bookings.find(
            (item) =>
              item.id ===
              localStorage.getItem('sportix-current')
          ) || bookings[0];

        return (

          <div className="panel">

            <h2>
              Cancellation & Refund
            </h2>

            <p>
              Demo cancellation only. Refunds
              require backend policy validation.
            </p>

            <label>

              Reason

              <select>

                <option>Change in plan</option>
                <option>Other</option>

              </select>

            </label>

            <Button
              onClick={() => {

                if (booking) {

                  save(

                    bookings.map((item) =>

                      item.id === booking.id

                        ? {
                            ...item,
                            status: 'Cancelled',
                          }

                        : item

                    )

                  );

                }

                go('/customer/my-bookings');

              }}
            >

              Confirm Demo Cancellation

            </Button>

          </div>

        );

      }

      /* ====================================
         FAVOURITE VENUES
      ==================================== */

      if (page === 'favourites') {

        return Cards({

          list: venues.filter(
            (_, index) => fav.includes(index)
          ),

        });

      }

      /* ====================================
         AVAILABILITY CALENDAR
      ==================================== */

      if (page.includes('availability')) {

        return <Calendar />;

      }

      /* ====================================
         REPORTS AND EARNINGS
      ==================================== */

      if (
        page.includes('reports') ||
        page === 'earnings'
      ) {

        return <Chart />;

      }

      /* ====================================
         VENUE MANAGEMENT
      ==================================== */

      if (
        page === 'my-venues' ||
        page === 'venues-management'
      ) {

        return Cards({});

      }

      /* ====================================
         ACCOUNT AND SETTINGS
      ==================================== */

      if (
        page === 'my-account' ||
        page.includes('profile') ||
        page.includes('settings')
      ) {

        return (

          <form
            className="panel"
            onSubmit={(event) => {

              event.preventDefault();

              notify('Demo settings saved');

            }}
          >

            <h2>{title}</h2>

            <label>

              Full Name

              <input
                placeholder="Demo user"
              />

            </label>

            <label>

              Email

              <input
                type="email"
                placeholder="player@example.com"
              />

            </label>

            <label>

              Language

              <select>

                <option>English</option>
                <option>Tamil</option>

              </select>

            </label>

            <Button type="submit">

              Save Changes

            </Button>

          </form>

        );

      }

      /* ====================================
         PROPOSED DASHBOARD MODULES
      ==================================== */

      return (

        <div className="panel">

          <h2>{title}</h2>

          <p>
            Proposed module screen —
            detailed functionality requires
            implementation and approval.
          </p>

          <label>

            Search

            <input
              placeholder={
                'Search ' +
                title.toLowerCase()
              }
            />

          </label>

          <Button
            onClick={() =>
              notify(
                'Demo only — backend not connected'
              )
            }
          >

            Add / Manage Record

          </Button>

          <hr />

          <p>No connected records.</p>

        </div>

      );

    }

    /* ======================================
       DASHBOARD LAYOUT
    ====================================== */

    return (

      <div className="workspace">

        {/* DASHBOARD SIDEBAR */}

        <aside className="sidebar">

          <Logo />

          <span className="rolepill">

            {roleNames[role]}

          </span>

          {menu.map((item, index) => {

            const Icon = [

              LayoutDashboard,
              Users,
              Building2,
              CalendarDays,
              CreditCard,
              BarChart3,
              Layers,
              MapPin,
              Settings,
              ClipboardList,

            ][index % 10];

            return (

              <a
                key={item}
                className={
                  slug(item) === page
                    ? 'active'
                    : ''
                }
                href={
                  '#' +
                  (
                    item === 'Explore Sports'
                      ? '/sports'
                      : item === 'Find Venues'
                      ? '/venues'
                      : '/' + role + '/' + slug(item)
                  )
                }
              >

                <Icon />

                {item}

              </a>

            );

          })}

          {/* LOGOUT */}

          <a
            href="#/"
            onClick={event => {
              if (role === 'admin') {
                event.preventDefault();
                setAdminDemoSigned(false);
                go('/admin/login');
                return;
              }

              setSigned(false);
            }}
          >

            <LogOut />

            Logout

          </a>

          {/* SIDEBAR PROFILE */}

          <div className="sideprofile">

            <User />

            Demo {roleNames[role]}

          </div>

        </aside>

        {/* DASHBOARD MAIN CONTENT */}

        <div className="workmain">

          <div className="workheader">

            <div>

              <h2>

                {home
                  ? roleNames[role] + ' Dashboard'
                  : title}

              </h2>

              <small>

                Home › {title}

              </small>

            </div>

            <input
              placeholder="Search records..."
            />

            <Bell />

            <User />

            <Button onClick={() => go('/venues')}>

              Book a Court →

            </Button>

          </div>

          <div className="workcontent">

            {Page()}

          </div>

        </div>

      </div>

    );

  }

  /* ========================================
     FINAL APPLICATION ROUTING
  ======================================== */

  if (
    adminRoute === '/admin/login' ||
    (isAdminRoute && !adminDemoSigned)
  ) {
    return (
      <AdminLoginPage
        onDemoLogin={() => {
          setAdminDemoSigned(true);
          go('/admin/dashboard');
        }}
      />
    );
  }

  return (

    <>

      {/* NOTIFICATION TOAST */}

      {notice && (

        <div className="toast">

          {notice}

        </div>

      )}

      {/* DASHBOARD ROUTES */}

      {roles[path.split('/')[1]] ? (

        Dashboard()

      ) : path === '/scoreboard' ? (

        /* ==================================
           PUBLIC LIVE SCOREBOARD
        ================================== */

        <>

          {header}

          <main>

            <div className="banner">

              <h1>
                Sportix Live Scoreboard
              </h1>

              <h2>

                Team A {score[0]} – {score[1]} Team B

              </h2>

              <p>
                Illustrative match · not live data
              </p>

            </div>

          </main>

          {footer}

        </>

      ) : path === '/demo' ? (

        /* ==================================
           DEMO PORTALS
        ================================== */

        <>

          {header}

          <main>

            <h1>Explore Demo Portals</h1>

            <div className="three">

              {Object.keys(roles).map((role) => (

                <div
                  className="panel"
                  key={role}
                >

                  <h2>

                    {roleNames[role]}

                  </h2>

                  <Button
                    onClick={() =>

                      go(

                        '/' +
                        role +
                        '/' +

                        (
                          role === 'scorekeeper'
                            ? 'live-scoring'
                            : 'dashboard'
                        )

                      )

                    }
                  >

                    Open Demo

                  </Button>

                </div>

              ))}

            </div>

            <Button
              onClick={() =>
                go('/scoreboard')
              }
            >

              Public Scoreboard

            </Button>

          </main>

          {footer}

        </>

      ) : (

        /* ==================================
           PUBLIC WEBSITE PAGES
        ================================== */

        Public()

      )}

      {/* DEMO PORTALS SHORTCUT */}

      <a
        className="demolink"
        href="#/demo"
      >

        Demo portals

      </a>

    </>

  );

}

/* ==========================================
   APPLICATION ENTRY POINT
========================================== */

createRoot(
  document.getElementById('root')
).render(

  <AppProvider>

    <App />

  </AppProvider>

);

/* ==========================================
   END OF MAIN.JSX
========================================== */
