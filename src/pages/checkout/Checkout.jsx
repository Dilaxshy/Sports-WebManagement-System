import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  Info,
  Layers,
  MapPin,
  Pencil,
  ShieldCheck,
  Trophy,
  UserRound,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { money, photo, venues } from '../../constants/data.js';
import { getCourtOptions } from '../VenueDetail.jsx';
import { beginPayment } from '../PaymentFlow.jsx';
import './Checkout.css';

function formatDate(value) {
  if (!value) return 'Not selected';

  const date = new Date(`${value}T00:00:00`);

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
}

function getCustomerEmail() {
  return (
    sessionStorage.getItem('sportix-authenticated-email') ||
    localStorage.getItem('sportix-remembered-email') ||
    sessionStorage.getItem('sportix-demo-verification-email') ||
    ''
  );
}

function ProgressSteps() {
  const steps = [
    { title: 'Select Slot', icon: CalendarDays, state: 'complete' },
    { title: 'Review Booking', icon: Layers, state: 'active' },
    { title: 'Payment', icon: CreditCard, state: 'upcoming' },
  ];

  return (
    <ol className="ck-steps" aria-label="Booking progress">
      {steps.map(({ title, icon: Icon, state }, index) => (
        <li className={`ck-step ck-step-${state}`} key={title}>
          <span className="ck-step-marker">
            {state === 'complete' ? <Check size={19} /> : <Icon size={20} />}
          </span>
          <span className="ck-step-title">{title}</span>
          {index < steps.length - 1 && (
            <span className="ck-step-line" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="ck-detail">
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value || 'Not selected'}</strong>
    </div>
  );
}

export default function Checkout({ header, footer, go: navigate }) {
  const {
    selected,
    court,
    date,
    slot,
    signed,
    setPayment,
    notify,
    bookings,
  } = useApp();

  const venue = Number.isInteger(selected) ? venues[selected] : undefined;
  const selectedCourt = venue
    ? getCourtOptions(venue).find((item) => item.name === court)
    : undefined;
  const sport = selectedCourt?.sport || venue?.sport || '';
  const courtPrice = selectedCourt?.price ?? venue?.price ?? 0;
  const serviceFee = 0;
  const total = Number(courtPrice) + serviceFee;
  const duration = 1;
  const email = getCustomerEmail();
  const hasBooking = Boolean(
    venue &&
    selectedCourt &&
    date &&
    slot &&
    Number.isFinite(Number(courtPrice)) &&
    Number(courtPrice) > 0
  );
  const existingBooking = hasBooking
    ? bookings.find((booking) =>
        booking.venue === venue.name &&
        booking.court === selectedCourt.name &&
        booking.date === date &&
        booking.slot === slot &&
        booking.status !== 'Cancelled'
      )
    : undefined;

  function continueToPayment() {
    if (!signed) {
      navigate('/login?booking');
      return;
    }

    if (existingBooking) {
      navigate(`/confirmation?ref=${encodeURIComponent(existingBooking.id)}`);
      return;
    }

    if (!hasBooking) {
      notify('Select a venue, court, date and time before continuing.');
      navigate('/venues');
      return;
    }

    try {
      beginPayment({
        venue,
        sport,
        court: selectedCourt.name,
        date,
        slot,
        price: courtPrice,
      });
      setPayment('Online payment');
      navigate('/payment');
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Unable to start payment.');
    }
  }

  const venuePath = Number.isInteger(selected)
    ? `/venues/${selected}`
    : '/venues';

  return (
    <>
      {header}

      <main className="sportix-checkout">
        <section className="ck-hero">
          <div className="ck-hero-inner">
            <p className="ck-eyebrow"><span /> BOOK A COURT</p>
            <h1>Booking Summary <span>&amp;</span> Checkout</h1>
            <p>Review your court, schedule and total before you continue.</p>
          </div>
        </section>

        <div className="ck-container">
          <ProgressSteps />

          {!hasBooking ? (
            <section className="ck-card ck-empty">
              <CalendarDays size={34} aria-hidden="true" />
              <h2>No booking selected</h2>
              <p>Choose a venue, court, date and available time slot to review your booking.</p>
              <button type="button" className="ck-primary" onClick={() => navigate('/venues')}>
                Explore Venues <ArrowRight size={18} />
              </button>
            </section>
          ) : (
            <div className="ck-layout">
              <div className="ck-main-column">
                <section className="ck-card">
                  <div className="ck-card-heading">
                    <div>
                      <p className="ck-kicker">YOUR RESERVATION</p>
                      <h2>Venue &amp; Court Details</h2>
                    </div>
                    <button
                      type="button"
                      className="ck-edit"
                      onClick={() => navigate(venuePath)}
                    >
                      <Pencil size={16} /> Edit Booking
                    </button>
                  </div>

                  <div className="ck-venue">
                    <img src={photo(venue.img)} alt={venue.name} />
                    <div className="ck-venue-copy">
                      <h3>{venue.name}</h3>
                      <p><MapPin size={16} /> {venue.loc}</p>
                    </div>
                  </div>

                  <div className="ck-details">
                    <DetailRow icon={Trophy} label="Sport" value={sport} />
                    <DetailRow icon={Layers} label="Court" value={selectedCourt.name} />
                    <DetailRow icon={CalendarDays} label="Date" value={formatDate(date)} />
                    <DetailRow icon={Clock3} label="Time" value={slot} />
                    <DetailRow icon={Clock3} label="Duration" value={`${duration} hour`} />
                  </div>
                </section>

                <section className="ck-card ck-customer">
                  <div className="ck-card-heading">
                    <div>
                      <p className="ck-kicker">ACCOUNT DETAILS</p>
                      <h2>Your Information</h2>
                    </div>
                    <span className="ck-customer-icon"><UserRound size={20} /></span>
                  </div>
                  <div className="ck-customer-details">
                    <div>
                      <span>Full name</span>
                      <strong>{signed ? 'Not provided' : 'Sign in to view'}</strong>
                    </div>
                    <div>
                      <span>Email address</span>
                      <strong>{signed ? (email || 'Not available') : 'Sign in to view'}</strong>
                    </div>
                    <div>
                      <span>Phone number</span>
                      <strong>{signed ? 'Not provided' : 'Sign in to view'}</strong>
                    </div>
                  </div>
                </section>
              </div>

              <aside className="ck-card ck-summary">
                <p className="ck-kicker">ORDER SUMMARY</p>
                <h2>Price Breakdown</h2>

                <div className="ck-price-row">
                  <span>Court price · {duration} hour</span>
                  <strong>{money(courtPrice)}</strong>
                </div>
                <div className="ck-price-row">
                  <span>Booking duration</span>
                  <strong>{duration} hour</strong>
                </div>
                <div className="ck-price-row">
                  <span>Service fee</span>
                  <strong>{money(serviceFee)}</strong>
                </div>
                <div className="ck-total">
                  <span>Total amount</span>
                  <strong>{money(total)}</strong>
                </div>

                <div className="ck-policy">
                  <div className="ck-policy-heading">
                    <ShieldCheck size={19} />
                    <strong>Cancellation policy</strong>
                  </div>
                  <p>More than 24 hours: full refund</p>
                  <p>12–24 hours: 50% refund</p>
                  <p>Less than 12 hours: no refund</p>
                  <small>Proposed policy for demonstration only.</small>
                </div>

                <div className="ck-demo-note">
                  <Info size={17} />
                  <p>
                    {existingBooking
                      ? 'This selected slot already has a saved booking.'
                      : 'Demo checkout only. No slot hold is active and no payment will be charged.'}
                  </p>
                </div>

                <button type="button" className="ck-primary ck-continue" onClick={continueToPayment}>
                  {existingBooking ? 'View Existing Booking' : 'Continue to Payment'}
                  <ArrowRight size={19} />
                </button>
                <button type="button" className="ck-back" onClick={() => navigate(venuePath)}>
                  <ArrowLeft size={17} /> Back to Venue
                </button>
              </aside>
            </div>
          )}
        </div>
      </main>

      {footer}
    </>
  );
}
