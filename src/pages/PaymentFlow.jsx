import React, { useState, useRef, useEffect } from 'react';

import {
  CalendarDays,
  CalendarPlus,
  ClipboardList,
  CreditCard,
  Smartphone,
  Landmark,
  Wallet,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle,
  Clock,
  MapPin,
  Star,
  Trophy,
  Layers,
  FileText,
  UploadCloud,
  Copy,
  Send,
  Info,
  Eye,
  Mail,
  Home,
  LockKeyhole,
  X
} from 'lucide-react';

import './PaymentFlow.css';

const DRAFT_KEY = 'sportix-payment-draft';
const demoSlips = new Map();

const BANK_DETAILS = {
  'Bank Name': 'Not configured',
  'Account Name': 'Demo recipient (not payable)',
  'Account Number': 'Not configured',
  'Branch': 'Not configured'
};

const DEMO_CARD = {
  holder: 'DEMO PLAYER',
  successNumber: '4242424242424242',
  failureNumber: '4000000000000002',
  expiry: '12/30',
  cvv: '123'
};

const DEMO_MOBILE = {
  successNumber: '770000001',
  failureNumber: '770000000'
};

const walletProviders = [
  'Genie (Demo)',
  'eZ Cash (Demo)',
  'mCash (Demo)',
  'FriMi (Demo)'
];

const money = (amount) =>
  'LKR ' + Number(amount || 0).toLocaleString('en-LK');

export function validateCardDetails(card) {
  const errors = {};
  const cardNumber = String(card.cardNumber || '').replace(/\D/g, '');

  if (String(card.cardholder || '').trim().toUpperCase() !== DEMO_CARD.holder) {
    errors.cardholder = `Enter the demo cardholder name: ${DEMO_CARD.holder}.`;
  }

  if (![DEMO_CARD.successNumber, DEMO_CARD.failureNumber].includes(cardNumber)) {
    errors.cardNumber = 'Use one of the displayed demo card numbers.';
  }

  if (String(card.expiry || '').trim() !== DEMO_CARD.expiry) {
    errors.expiry = `Use the demo expiry date ${DEMO_CARD.expiry}.`;
  }

  if (String(card.cvv || '').trim() !== DEMO_CARD.cvv) {
    errors.cvv = `Use the demo security code ${DEMO_CARD.cvv}.`;
  }

  return errors;
}

export function validateMobilePayment({ provider, number }) {
  const errors = {};

  if (!walletProviders.includes(provider)) {
    errors.provider = 'Select a listed demo wallet.';
  }

  if (![DEMO_MOBILE.successNumber, DEMO_MOBILE.failureNumber].includes(String(number || '').replace(/\D/g, ''))) {
    errors.number = 'Use one of the displayed demo mobile numbers.';
  }

  return errors;
}

export function validatePaymentSlip(file) {
  if (!file) return 'Please select a sample payment slip.';

  if (
    !/\.(jpg|jpeg|png|pdf)$/i.test(file.name) ||
    (file.type && ![
      'image/jpeg',
      'image/png',
      'application/pdf'
    ].includes(file.type))
  ) {
    return 'Please select a JPG, PNG or PDF file.';
  }

  if (file.size === 0 || file.size > 5 * 1024 * 1024) {
    return 'Please select a non-empty file no larger than 5 MB.';
  }

  return '';
}

export function validateDemoBankReference(value) {
  return /^DEMO-[A-Z0-9-]{3,30}$/i.test(String(value || '').trim());
}

export function sanitizePaymentNote(value) {
  return String(value || '')
    .replace(/\b(?:\d[ -]?){13,19}\b/g, '[redacted card number]')
    .replace(/\b(?:cvv|cvc|security code)\s*[:#-]?\s*\d{3,4}\b/gi, '[redacted security code]')
    .slice(0, 500);
}

function formatCardNumber(value) {
  return String(value || '')
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
    .trim();
}

function formatExpiry(value) {
  const digits = String(value || '').replace(/\D/g, '').slice(0, 4);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
}

function photo(name = 'venue1') {
  if (name.startsWith('/') || name.startsWith('https://')) {
    return name;
  }

  return '/images/' + name +
    (/\.(jpg|jpeg|png|webp)$/i.test(name) ? '' : '.jpg');
}

function formatDate(value) {
  if (!value) return 'Not selected';

  const date = new Date(value + 'T00:00:00');

  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
}

function formatSlot(value) {
  if (!value) return 'Not selected';

  const match = String(value).match(
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i
  );

  if (!match) return value;

  let hour = Number(match[1]);

  if (match[3]) {
    hour = hour % 12 +
      (match[3].toUpperCase() === 'PM' ? 12 : 0);
  }

  const start = hour * 60 + Number(match[2]);

  function formatTime(minutes) {
    const h = Math.floor(minutes / 60) % 24;
    const m = minutes % 60;

    return `${String(h % 12 || 12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
  }

  return `${formatTime(start)} – ${formatTime(start + 60)} (1 Hour)`;
}

/* SAVE BOOKING DETAILS */

export function beginPayment({
  venue,
  sport,
  court,
  date,
  slot,
  price
}) {
  if (!venue?.name || !court || !date || !slot) {
    throw new Error('Please complete your booking details.');
  }

  const amount = Number(price ?? venue.price);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('Invalid court price.');
  }

  const existingDraft = getDraft();
  const sameBooking = existingDraft?.id &&
    existingDraft.venue === venue.name &&
    existingDraft.sport === (sport || venue.sport) &&
    existingDraft.court === court &&
    existingDraft.date === date &&
    existingDraft.slot === slot &&
    Number(existingDraft.price) === amount;

  const draft = {
    id: sameBooking
      ? existingDraft.id
      : 'SPX-DEMO-' + (
          globalThis.crypto?.randomUUID?.() ||
          Date.now().toString()
        ),
    venue: venue.name,
    loc: venue.loc || venue.location || '',
    img: venue.img || venue.image || 'venue1',
    sport: sport || venue.sport,
    court,
    date,
    slot,
    duration: 1,
    price: amount,
    serviceFee: 0,
    rating: venue.rating ?? null,
    reviews: venue.reviewCount ??
      (typeof venue.reviews === 'number'
        ? venue.reviews
        : null)
  };

  sessionStorage.setItem(
    DRAFT_KEY,
    JSON.stringify(draft)
  );

  return draft;
}

function getDraft() {
  try {
    return JSON.parse(
      sessionStorage.getItem(DRAFT_KEY) || 'null'
    );
  } catch {
    return null;
  }
}

/* PAYMENT METHODS */

const methods = [
  {
    id: 'Online payment',
    title: 'Pay Online (Card)',
    description: 'Pay using Visa or Mastercard.',
    icon: CreditCard,
    brands: ['VISA', 'Mastercard']
  },
  {
    id: 'Mobile payment',
    title: 'Mobile Payment',
    description: 'Pay using your mobile wallet.',
    icon: Smartphone,
    brands: ['Mobile Wallet']
  },
  {
    id: 'Bank transfer',
    title: 'Bank Transfer',
    description: 'Provide a bank transfer payment slip.',
    icon: Landmark
  },
  {
    id: 'Pay at venue',
    title: 'Pay at Venue',
    description: 'Pay in cash before your game.',
    icon: Wallet
  }
];

/* HERO BANNER */

function Banner({ title, accent, description }) {
  return (
    <section className="pf-banner">
      <div className="pf-banner-inner">
        <div className="pf-eyebrow">
          BOOK A COURT <span />
        </div>

        <h1>
          {title} <span>{accent}</span>
        </h1>

        <p>{description}</p>
      </div>
    </section>
  );
}

/* PROGRESS STEPS */

function Steps() {
  const steps = [
    [CalendarDays, 'Select Slot'],
    [ClipboardList, 'Review Booking'],
    [CreditCard, 'Payment']
  ];

  return (
    <div className="pf-steps">
      {steps.map(([Icon, title], i) => (
        <div className="pf-step" key={title}>
          <div className={`pf-step-icon ${i === 2 ? 'active' : ''}`}>
            <Icon size={24} />

            {i < 2 && (
              <span className="pf-step-check">
                <Check size={12} />
              </span>
            )}
          </div>

          <strong>{title}</strong>
        </div>
      ))}
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="pf-section-title">
      <span /> {children}
    </h2>
  );
}

/* BOOKING DETAILS */

function BookingDetails({ booking }) {
  const details = [
    [Trophy, 'Sport', booking.sport],
    [Layers, 'Court', booking.court],
    [CalendarDays, 'Date', formatDate(booking.date)],
    [Clock, 'Time', formatSlot(booking.slot)]
  ];

  return (
    <>
      <div className="pf-venue">
        <img
          src={photo(booking.img)}
          alt={booking.venue}
        />

        <div>
          <h3>{booking.venue}</h3>

          <p>
            <MapPin size={17} />
            {booking.loc}
          </p>

          {booking.rating != null && (
            <p className="pf-rating">
              <Star size={17} fill="#F5A623" />
              <strong>{booking.rating}</strong>
              {booking.reviews != null &&
                ` (${booking.reviews} reviews)`}
            </p>
          )}
        </div>
      </div>

      <div className="pf-details">
        {details.map(([Icon, label, value]) => (
          <div className="pf-detail-row" key={label}>
            <Icon size={19} />
            <span>{label}</span>
            <strong>{value || 'Not selected'}</strong>
          </div>
        ))}
      </div>
    </>
  );
}

function BookingSummary({ booking }) {
  return (
    <section className="pf-card">
      <SectionTitle>Booking Summary</SectionTitle>

      <BookingDetails booking={booking} />

      <div className="pf-price">
        <SectionTitle>Price Details</SectionTitle>

        <div className="pf-row">
          <span>Court Price (1 Hour)</span>
          <strong>{money(booking.price)}</strong>
        </div>

        <div className="pf-row">
          <span>Service Fee</span>
          <strong>{money(booking.serviceFee)}</strong>
        </div>

        <div className="pf-total">
          <span>Total Amount</span>
          <strong>
            {money(booking.price + booking.serviceFee)}
          </strong>
        </div>
      </div>
    </section>
  );
}

/* CANCELLATION POLICY */

function RefundPolicy() {
  const rules = [
    ['More than 24 hours', 'Full refund'],
    ['12 to 24 hours', '50% refund'],
    ['Less than 12 hours', 'No refund']
  ];

  return (
    <section className="pf-card pf-refund">
      <h3>
        <ShieldCheck size={23} />
        Cancellation &amp; Refund Policy
      </h3>

      {rules.map(([label, value]) => (
        <div className="pf-policy-row" key={label}>
          <Check size={16} />
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}

      <small>
        Proposed policy for demonstration only.
      </small>
    </section>
  );
}

function BackButton({ onClick, children }) {
  return (
    <button
      type="button"
      className="pf-back"
      onClick={onClick}
    >
      <ArrowLeft size={20} />
      {children}
    </button>
  );
}

/* ========================================
   PAGE 01 — PAYMENT METHOD
======================================== */

function PaymentResult({ status, message }) {
  if (!status) return null;

  return (
    <p
      className={`pf-payment-result ${status}`}
      role={status === 'failed' ? 'alert' : 'status'}
    >
      {status === 'processing' && <Clock size={18} />}
      {status === 'processing'
        ? 'Processing demo payment…'
        : message || 'Payment could not be completed. Retry or choose another demo method.'}
    </p>
  );
}

function CardPaymentForm({ booking, total, complete, navigate }) {
  const [card, setCard] = useState({
    cardholder: DEMO_CARD.holder,
    cardNumber: formatCardNumber(DEMO_CARD.successNumber),
    expiry: DEMO_CARD.expiry,
    cvv: DEMO_CARD.cvv
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function updateField(name, value) {
    setCard(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
    setStatus('');
  }

  function updateDemoField(name, value, formatter, allowed, errorMessage) {
    const formatted = formatter(value);
    const candidate = name === 'cardholder'
      ? formatted.toUpperCase()
      : name === 'cardNumber'
        ? formatted.replace(/\D/g, '')
        : formatted;
    const matchesDemoValue = allowed.some(sample => sample.startsWith(candidate));

    if (!matchesDemoValue) {
      setCard(current => ({ ...current, [name]: '' }));
      setErrors(current => ({ ...current, [name]: errorMessage }));
      setStatus('');
      return;
    }

    updateField(name, formatted);
  }

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateCardDetails(card);
    setErrors(nextErrors);
    setStatus('');

    if (Object.keys(nextErrors).length) return;

    setStatus('processing');
    timerRef.current = setTimeout(() => {
      const cardNumber = card.cardNumber.replace(/\D/g, '');

      if (cardNumber === DEMO_CARD.failureNumber) {
        setStatus('failed');
        navigate(
          `/confirmation?ref=${encodeURIComponent(booking.id)}&status=failed&method=${encodeURIComponent('Online payment')}`
        );
        return;
      }

      if (!complete('Online payment')) {
        setStatus('failed');
      }
    }, 500);
  }

  function fieldError(name) {
    return errors[name] ? (
      <small className="pf-field-error" id={`card-${name}-error`}>
        {errors[name]}
      </small>
    ) : null;
  }

  return (
    <form className="pf-demo-payment-form" onSubmit={submit} noValidate>
      <div className="pf-form-heading">
        <div>
          <h3>Card details</h3>
          <p>Demo only. No real card details are accepted or sent.</p>
        </div>
        <CreditCard size={24} />
      </div>

      <div className="pf-demo-card-preview" aria-label="Demo bank card preview">
        <div className="pf-demo-card-top">
          <span>DEMO CARD</span>
          <CreditCard size={25} />
        </div>
        <strong>{card.cardNumber || '•••• •••• •••• ••••'}</strong>
        <div className="pf-demo-card-bottom">
          <span>{card.cardholder || 'DEMO PLAYER'}</span>
          <span>{card.expiry || 'MM/YY'}</span>
        </div>
      </div>

      <div className="pf-form-grid">
        <label className="pf-form-field pf-field-full" htmlFor="pf-cardholder">
          Cardholder name
          <input
            id="pf-cardholder"
            autoComplete="off"
            maxLength={40}
            value={card.cardholder}
            aria-invalid={Boolean(errors.cardholder)}
            aria-describedby={errors.cardholder ? 'card-cardholder-error' : undefined}
            onChange={event => updateDemoField(
              'cardholder',
              event.target.value,
              value => value.slice(0, 40),
              [DEMO_CARD.holder],
              `Use the demo cardholder name ${DEMO_CARD.holder}.`
            )}
          />
          {fieldError('cardholder')}
        </label>

        <label className="pf-form-field pf-field-full" htmlFor="pf-card-number">
          Card number
          <input
            id="pf-card-number"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={19}
            value={card.cardNumber}
            aria-invalid={Boolean(errors.cardNumber)}
            aria-describedby={errors.cardNumber ? 'card-cardNumber-error' : undefined}
            onChange={event => updateDemoField(
              'cardNumber',
              event.target.value,
              formatCardNumber,
              [DEMO_CARD.successNumber, DEMO_CARD.failureNumber],
              'Only the documented demo card numbers are accepted.'
            )}
          />
          {fieldError('cardNumber')}
        </label>

        <label className="pf-form-field" htmlFor="pf-card-expiry">
          Expiry date
          <input
            id="pf-card-expiry"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="MM/YY"
            maxLength={5}
            value={card.expiry}
            aria-invalid={Boolean(errors.expiry)}
            aria-describedby={errors.expiry ? 'card-expiry-error' : undefined}
            onChange={event => updateDemoField(
              'expiry',
              event.target.value,
              formatExpiry,
              [DEMO_CARD.expiry],
              `Use the demo expiry date ${DEMO_CARD.expiry}.`
            )}
          />
          {fieldError('expiry')}
        </label>

        <label className="pf-form-field" htmlFor="pf-card-cvv">
          CVV
          <input
            id="pf-card-cvv"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={card.cvv}
            aria-invalid={Boolean(errors.cvv)}
            aria-describedby={errors.cvv ? 'card-cvv-error' : undefined}
            onChange={event => updateDemoField(
              'cvv',
              event.target.value.replace(/\D/g, '').slice(0, 3),
              value => value,
              [DEMO_CARD.cvv],
              `Use the demo security code ${DEMO_CARD.cvv}.`
            )}
          />
          {fieldError('cvv')}
        </label>
      </div>

      <div className="pf-demo-guidance">
        <strong>Test card details only</strong>
        <span>Success: 4242 4242 4242 4242</span>
        <span>Failure: 4000 0000 0000 0002</span>
        <span>Use DEMO PLAYER · 12/30 · 123</span>
      </div>

      <div className="pf-form-total">
        <span>Total amount</span>
        <strong>{money(total)}</strong>
      </div>

      <PaymentResult status={status} />

      <button className="pf-primary" type="submit" disabled={status === 'processing'}>
        <LockKeyhole size={19} />
        {status === 'processing' ? 'Processing…' : `Pay Now · ${money(total)}`}
      </button>
    </form>
  );
}

function MobilePaymentForm({ booking, total, complete, navigate }) {
  const [provider, setProvider] = useState(walletProviders[0]);
  const [number, setNumber] = useState(DEMO_MOBILE.successNumber);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function submit(event) {
    event.preventDefault();
    const nextErrors = validateMobilePayment({ provider, number });
    setErrors(nextErrors);
    setStatus('');

    if (Object.keys(nextErrors).length) return;

    setStatus('processing');
    timerRef.current = setTimeout(() => {
      if (number === DEMO_MOBILE.failureNumber) {
        setStatus('failed');
        navigate(
          `/confirmation?ref=${encodeURIComponent(booking.id)}&status=failed&method=${encodeURIComponent('Mobile payment')}`
        );
        return;
      }

      if (!complete('Mobile payment')) {
        setStatus('failed');
      }
    }, 500);
  }

  return (
    <form className="pf-demo-payment-form" onSubmit={submit} noValidate>
      <div className="pf-form-heading">
        <div>
          <h3>Mobile wallet</h3>
          <p>Select a demo provider and use a test number only.</p>
        </div>
        <Smartphone size={24} />
      </div>

      <div className="pf-form-grid">
        <label className="pf-form-field pf-field-full" htmlFor="pf-wallet-provider">
          Wallet provider
          <select
            id="pf-wallet-provider"
            value={provider}
            onChange={event => {
              setProvider(event.target.value);
              setErrors(current => ({ ...current, provider: '' }));
              setStatus('');
            }}
          >
            {walletProviders.map(item => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          {errors.provider && <small className="pf-field-error">{errors.provider}</small>}
        </label>

        <label className="pf-form-field pf-field-full" htmlFor="pf-mobile-number">
          Mobile number
          <span className="pf-phone-field">
            <span aria-label="Country code">+94</span>
            <input
              id="pf-mobile-number"
              type="tel"
              inputMode="numeric"
              autoComplete="off"
              maxLength={9}
              value={number}
              aria-invalid={Boolean(errors.number)}
              aria-describedby={errors.number ? 'pf-mobile-number-error' : undefined}
              onChange={event => {
                const nextNumber = event.target.value.replace(/\D/g, '').slice(0, 9);
                const accepted = [
                  DEMO_MOBILE.successNumber,
                  DEMO_MOBILE.failureNumber
                ].some(sample => sample.startsWith(nextNumber));

                setNumber(accepted ? nextNumber : '');
                setErrors(current => ({
                  ...current,
                  number: accepted ? '' : 'Only the documented demo mobile numbers are accepted.'
                }));
                setStatus('');
              }}
            />
          </span>
          {errors.number && (
            <small className="pf-field-error" id="pf-mobile-number-error">
              {errors.number}
            </small>
          )}
        </label>
      </div>

      <div className="pf-demo-guidance">
        <strong>Demo numbers only</strong>
        <span>Approved: +94 770000001</span>
        <span>Declined: +94 770000000</span>
        <span>No wallet request or real authorization is sent.</span>
      </div>

      <div className="pf-form-total">
        <span>Booking amount</span>
        <strong>{money(total)}</strong>
      </div>

      <PaymentResult status={status} />

      <button className="pf-primary" type="submit" disabled={status === 'processing'}>
        <Smartphone size={19} />
        {status === 'processing' ? 'Processing…' : 'Continue to Mobile Payment'}
      </button>
    </form>
  );
}

function PayAtVenueForm({ total, complete }) {
  const [accepted, setAccepted] = useState(false);

  return (
    <form
      className="pf-demo-payment-form pf-cash-form"
      onSubmit={event => {
        event.preventDefault();
        if (accepted) complete('Pay at venue');
      }}
    >
      <div className="pf-form-heading">
        <div>
          <h3>Pay at the venue</h3>
          <p>Reserve now and pay the venue staff before your game.</p>
        </div>
        <Wallet size={24} />
      </div>

      <div className="pf-cash-instructions">
        <strong>Payment amount: {money(total)}</strong>
        <span>Bring the exact amount or confirm accepted payment methods with the venue.</span>
        <span>This demo does not collect or process money.</span>
      </div>

      <label className="pf-terms-check">
        <input
          type="checkbox"
          checked={accepted}
          onChange={event => setAccepted(event.target.checked)}
        />
        <span>
          I understand payment is due at the venue and agree to the booking conditions.
        </span>
      </label>

      <button className="pf-primary" type="submit" disabled={!accepted}>
        <CheckCircle size={19} />
        Confirm Booking
      </button>
    </form>
  );
}

function PaymentPage({
  booking,
  payment,
  setPayment,
  navigate,
  complete
}) {
  const total = booking.price + booking.serviceFee;

  return (
    <>
      <Banner
        title="Payment"
        accent="Method"
        description="Choose your preferred payment method to confirm your booking."
      />

      <div className="pf-container">
        <Steps />

        <div className="pf-layout">

          <section className="pf-card">
            <SectionTitle>
              Choose Payment Method
            </SectionTitle>

            <fieldset className="pf-methods">
              <legend className="pf-sr-only">
                Payment method
              </legend>

              {methods.map((method) => {
                const Icon = method.icon;
                const active = payment === method.id;

                return (
                  <React.Fragment key={method.id}>
                    <label className={`pf-method ${active ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="payment"
                        checked={active}
                        onChange={() => setPayment(method.id)}
                      />

                      <div className="pf-method-icon">
                        <Icon size={30} />
                      </div>

                      <div className="pf-method-text">
                        <h3>{method.title}</h3>
                        <p>{method.description}</p>
                      </div>

                      {method.brands && (
                        <div className="pf-brands">
                          {method.brands.map(brand => (
                            <span key={brand}>{brand}</span>
                          ))}
                        </div>
                      )}

                      {method.id === 'Bank transfer' && (
                        <ArrowRight
                          className="pf-method-arrow"
                          size={20}
                        />
                      )}
                    </label>

                    {active && (
                      <div className="pf-method-panel">
                        {method.id === 'Online payment' && (
                          <CardPaymentForm
                            booking={booking}
                            total={total}
                            complete={complete}
                            navigate={navigate}
                          />
                        )}

                        {method.id === 'Mobile payment' && (
                          <MobilePaymentForm
                            booking={booking}
                            total={total}
                            complete={complete}
                            navigate={navigate}
                          />
                        )}

                        {method.id === 'Bank transfer' && (
                          <div className="pf-method-handoff">
                            <Landmark size={22} />
                            <p>
                              Continue to the dedicated bank transfer page to provide a
                              demo transaction reference and payment slip.
                            </p>
                          </div>
                        )}

                        {method.id === 'Pay at venue' && (
                          <PayAtVenueForm total={total} complete={complete} />
                        )}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </fieldset>

            <BackButton
              onClick={() => navigate('/checkout')}
            >
              Back to Booking Summary
            </BackButton>
          </section>

          <aside className="pf-sidebar">
            <BookingSummary booking={booking} />
            <RefundPolicy />

            {payment === 'Bank transfer' && (
              <button
                type="button"
                className="pf-primary"
                onClick={() => navigate('/bank-transfer')}
              >
                <Landmark size={20} />
                Continue to Bank Transfer
                <ArrowRight size={21} />
              </button>
            )}

            <small className="pf-center-note">
              Demo only. No real payment authorization or charge occurs.
            </small>
          </aside>

        </div>
      </div>
    </>
  );
}

/* ========================================
   PAGE 02 — BANK TRANSFER
======================================== */

function BankTransferPage({
  booking,
  navigate,
  complete
}) {
  const [file, setFile] = useState(null);
  const [note, setNote] = useState('');
  const [transactionReference, setTransactionReference] = useState('');
  const [referenceError, setReferenceError] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef(null);
  const referenceRef = useRef(null);

  function chooseFile(value) {
    setError('');
    setFile(null);

    if (!value) return;

    const fileError = validatePaymentSlip(value);
    if (fileError) {
      setError(fileError);
      return;
    }

    setFile(value);
  }

  async function copyDetails() {
    try {
      await navigator.clipboard.writeText(
        Object.entries(BANK_DETAILS)
          .map(([key, value]) => `${key}: ${value}`)
          .join('\n')
      );

      setCopied('Demo details copied');
    } catch {
      setCopied('Unable to copy details');
    }
  }

  function submitProof() {
    setReferenceError('');

    if (!file) {
      setError('Please select a sample payment slip.');
      inputRef.current?.focus();
      return;
    }

    if (!validateDemoBankReference(transactionReference)) {
      setReferenceError('Enter a demo reference such as DEMO-TRANSFER-001.');
      referenceRef.current?.focus();
      return;
    }

    complete(
      'Bank transfer',
      file,
      note.trim(),
      transactionReference.trim()
    );
  }

  const instructions = [
    [
      'Transfer the total amount',
      `Booking amount: ${money(booking.price + booking.serviceFee)}. Do not transfer real money in demo mode.`
    ],
    [
      'Keep the payment slip',
      'Prepare a sample transaction receipt.'
    ],
    [
      'Upload the payment slip',
      'Select a test file using the form below.'
    ]
  ];

  return (
    <>
      <Banner
        title="Bank Transfer"
        accent="Payment"
        description="Provide your payment proof to complete your booking request."
      />

      <div className="pf-container">
        <Steps />

        <div className="pf-layout">

          <section className="pf-card">
            <div className="pf-icon-heading">
              <Landmark size={38} />

              <div>
                <h2>Pay via Bank Transfer</h2>
                <p>Follow these steps to complete your booking.</p>
              </div>
            </div>

            <div className="pf-instructions">
              {instructions.map(([title, text], i) => (
                <div className="pf-instruction" key={title}>
                  <span>{i + 1}</span>

                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pf-bank">
              <h3>
                <Landmark size={23} />
                Recipient Bank Details
              </h3>

              <div className="pf-bank-grid">
                <div className="pf-bank-table">
                  {Object.entries(BANK_DETAILS).map(
                    ([label, value]) => (
                      <div className="pf-bank-row" key={label}>
                        <strong>{label}</strong>
                        <span>{value}</span>
                      </div>
                    )
                  )}
                </div>

                <div className="pf-bank-copy">
                  <Landmark size={38} />

                  <button
                    type="button"
                    className="pf-outline"
                    onClick={copyDetails}
                  >
                    <Copy size={16} />
                    Copy Bank Details
                  </button>

                  <small role="status">{copied}</small>
                </div>
              </div>

              <small>
                Non-payable demo placeholders. Do not transfer money.
                Verified recipient details must be configured by an authorized administrator.
              </small>
            </div>

            <div className="pf-upload-section">
              <label className="pf-form-field" htmlFor="pf-transaction-reference">
                Transaction reference number
                <input
                  ref={referenceRef}
                  id="pf-transaction-reference"
                  type="text"
                  autoComplete="off"
                  maxLength={35}
                  placeholder="DEMO-TRANSFER-001"
                  value={transactionReference}
                  aria-invalid={Boolean(referenceError)}
                  aria-describedby={referenceError ? 'pf-transaction-reference-error' : undefined}
                  onChange={event => {
                    const nextReference = event.target.value
                      .toUpperCase()
                      .replace(/[^A-Z0-9-]/g, '')
                      .slice(0, 35);
                    const demoPrefix = 'DEMO-';
                    const demoOnly = demoPrefix.startsWith(nextReference) ||
                      nextReference.startsWith(demoPrefix);

                    setTransactionReference(demoOnly ? nextReference : '');
                    setReferenceError(demoOnly
                      ? ''
                      : 'Only demo references starting with DEMO- are accepted.');
                  }}
                />
                {referenceError && (
                  <small className="pf-field-error" id="pf-transaction-reference-error">
                    {referenceError}
                  </small>
                )}
                <small className="pf-field-hint">
                  Use a demo reference only; do not enter a real transfer reference.
                </small>
              </label>

              <h3>Upload Payment Slip *</h3>

              <label
                className={`pf-upload ${dragging ? 'dragging' : ''}`}
                onDragOver={e => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={e => {
                  e.preventDefault();
                  setDragging(false);
                  chooseFile(e.dataTransfer.files[0]);
                }}
              >
                <input
                  ref={inputRef}
                  type="file"
                  className="pf-sr-only"
                  accept=".jpg,.jpeg,.png,.pdf"
                  aria-label="Select payment slip"
                  onChange={e => {
                    chooseFile(e.target.files[0]);
                    e.target.value = '';
                  }}
                />

                <UploadCloud size={38} />

                <strong>
                  Drag &amp; drop your payment slip here
                </strong>

                <p>or <span>click to browse</span></p>

                <small>JPG, PNG, PDF · Maximum 5 MB</small>
              </label>

              {file && (
                <div className="pf-file">
                  <FileText size={24} />

                  <div>
                    <strong>{file.name}</strong>
                    <small>
                      {(file.size / 1024).toFixed(1)} KB
                    </small>
                  </div>

                  <CheckCircle size={20} />

                  <button
                    type="button"
                    aria-label="Remove payment slip"
                    onClick={() => setFile(null)}
                  >
                    <X size={19} />
                  </button>
                </div>
              )}

              {error && (
                <p className="pf-error" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div className="pf-note">
              <label htmlFor="payment-note">
                Additional Note (Optional)
              </label>

              <textarea
                id="payment-note"
                rows={3}
                maxLength={500}
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Add a demo-only note. Do not enter card numbers, CVV or banking PINs."
              />
            </div>
          </section>

          <aside className="pf-sidebar">
            <BookingSummary booking={booking} />

            <div className="pf-info">
              <Info size={27} />

              <p>
                Bank transfers require payment verification.
                In this demo, your sample file remains in the browser
                and is not uploaded to a server.
              </p>
            </div>

            <button
              type="button"
              className="pf-primary"
              onClick={submitProof}
            >
              <Send size={21} />
              Submit Payment Proof
              <ArrowRight size={21} />
            </button>

            <BackButton
              onClick={() => navigate('/payment')}
            >
              Back to Payment Methods
            </BackButton>
          </aside>

        </div>
      </div>
    </>
  );
}

/* PAYMENT SLIP PREVIEW */

function SlipPreview({ booking }) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    const file = demoSlips.get(booking.id);

    if (!file) {
      setUrl('');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [booking.id]);

  return (
    <div className="pf-slip">
      <span>{booking.slipName || 'Not provided'}</span>

      {url ? (
        <a
          className="pf-outline"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Eye size={16} /> View Slip
        </a>
      ) : booking.slipName ? (
        <small>Preview unavailable after refresh.</small>
      ) : null}
    </div>
  );
}

/* ========================================
   PAGE 03 — BOOKING CONFIRMATION
======================================== */

function ConfirmationPage({
  booking,
  navigate,
  paymentFailed = false,
  paymentMethod
}) {
  const [copied, setCopied] = useState('');

  const pending = !paymentFailed && booking.payment === 'Pending verification';
  const unpaid = !paymentFailed && booking.payment === 'Unpaid';
  const cancelled = booking.status === 'Cancelled';

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(booking.id);
      setCopied('Reference copied!');
    } catch {
      setCopied('Unable to copy reference.');
    }
  }

  return (
    <>
      <Banner
        title={paymentFailed ? 'Payment' : 'Booking'}
        accent={paymentFailed ? 'Failed' : 'Confirmation'}
        description="View your booking reference and payment status."
      />

      <div className="pf-container">

        <section className={`pf-confirm-banner ${paymentFailed ? 'pf-confirm-failed' : ''}`}>
          <div className="pf-success-icon">
            {paymentFailed || cancelled
              ? <X size={40} />
              : pending
                ? <Clock size={40} />
                : <Check size={42} />}
          </div>

          <h2>
            {paymentFailed
              ? 'Demo Payment Failed'
              : cancelled
              ? 'Booking Cancelled'
              : pending
                ? 'Booking Request Submitted!'
                : unpaid
                  ? 'Booking Confirmed'
                  : 'Demo Payment Successful'}
          </h2>

          <p>
            {paymentFailed
              ? 'No booking was created or confirmed. Retry with a successful demo payment.'
              : cancelled
              ? 'This booking has been cancelled.'
              : pending
                ? 'Your demo booking is awaiting payment verification.'
                : unpaid
                  ? 'Your demo booking is confirmed. Payment is due at the venue.'
                  : 'The demo payment succeeded. No real money was charged.'}
          </p>

          {!paymentFailed && (
            <div className="pf-reference">
              <span>Booking Reference</span>
              <strong>{booking.id}</strong>

              <button
                type="button"
                aria-label="Copy booking reference"
                onClick={copyReference}
              >
                <Copy size={20} />
              </button>
            </div>
          )}

          {copied && <small role="status">{copied}</small>}
        </section>

        <div className={`pf-confirm-grid ${paymentFailed ? 'pf-failed-grid' : ''}`}>

          {!paymentFailed && (
            <section className="pf-card">
              <h2 className="pf-icon-title">
                <CalendarDays size={27} />
                Booking Details
              </h2>

              <BookingDetails booking={booking} />
            </section>
          )}

          <section className="pf-card">
            <h2 className="pf-icon-title">
              <CreditCard size={27} />
              Payment Status
            </h2>

            <div className={`pf-status ${paymentFailed ? 'failed' : pending || unpaid ? 'pending' : ''}`}>
              {paymentFailed || cancelled
                ? <X size={33} />
                : pending || unpaid
                ? <Clock size={33} />
                : <CheckCircle size={33} />}

              <div>
                <h3>
                  {paymentFailed
                    ? 'Payment Failed'
                    : pending
                    ? 'Payment Verification Pending'
                    : unpaid
                      ? 'Payment Due at Venue'
                      : booking.payment === 'Demo paid'
                        ? 'Demo Payment Successful'
                        : booking.payment || 'Payment Status'}
                </h3>

                <p>
                  {paymentFailed
                    ? 'This attempt was simulated as declined. It is not stored as a booking or payment.'
                    : pending
                    ? 'Your sample payment proof has been recorded locally.'
                    : unpaid
                      ? 'Payment is due at the venue in the intended booking workflow.'
                      : 'No real payment has been processed.'}
                </p>
              </div>
            </div>

            <h3 className="pf-payment-title">
              <FileText size={21} />
              Payment Details
            </h3>

            <div className="pf-row">
              <span>Payment Method</span>
              <strong>{paymentMethod || booking.paymentMethod}</strong>
            </div>

            <div className="pf-row">
              <span>Amount</span>
              <strong>
                {money(booking.price + (booking.serviceFee || 0))}
              </strong>
            </div>

            {booking.paymentMethod === 'Bank transfer' && (
              <>
                <div className="pf-row">
                  <span>Transaction Reference</span>
                  <strong>{booking.transactionReference || 'Not provided'}</strong>
                </div>
              <div className="pf-row">
                <span>Payment Slip</span>
                <SlipPreview booking={booking} />
              </div>
              </>
            )}
          </section>

        </div>

        <section className="pf-next">
          <div className="pf-next-title">
            <Mail size={35} />
            <h2>What's Next?</h2>
          </div>

          <div>
            <p>
              <Info size={19} />
              {paymentFailed
                ? 'Complete a successful demo payment to create a booking record.'
                : 'Your demo booking is saved in this browser.'}
            </p>

            <p>
              <CheckCircle size={19} />

              <span>
                Check your status in{' '}
                <a href="#/customer/my-bookings">
                  My Bookings
                </a>.
              </span>
            </p>
          </div>
        </section>

        <div className={`pf-confirm-actions ${paymentFailed ? 'pf-failed-actions' : ''}`}>
          {paymentFailed && (
            <button
              type="button"
              className="pf-primary"
              onClick={() => navigate('/payment')}
            >
              <CreditCard size={21} />
              Retry Payment
            </button>
          )}

          <button
            type="button"
            className="pf-primary"
            onClick={() => navigate('/customer/my-bookings')}
          >
            <CalendarDays size={21} />
            View My Bookings
          </button>

          <button
            type="button"
            className="pf-outline"
            onClick={() => navigate('/')}
          >
            <Home size={21} />
            Back to Home
          </button>

          <button
            type="button"
            className="pf-outline"
            onClick={() => navigate('/venues')}
          >
            <CalendarPlus size={21} />
            Book Another Court
          </button>
        </div>

      </div>
    </>
  );
}

/* EMPTY STATE */

function EmptyState({ title, description, action, text }) {
  return (
    <div className="pf-container">
      <section className="pf-card pf-empty">
        <CalendarDays size={48} />
        <h2>{title}</h2>
        <p>{description}</p>

        <button
          type="button"
          className="pf-primary"
          onClick={action}
        >
          {text} <ArrowRight size={20} />
        </button>
      </section>
    </div>
  );
}

/* ========================================
   MAIN PAYMENT FLOW
======================================== */

export default function PaymentFlow({
  path = '/payment',
  header,
  footer,
  signed = false,
  bookings = [],
  payment = 'Online payment',
  setPayment,
  onSave,
  go: navigate
}) {
  const page = path.split('?')[0];
  const draft = getDraft();

  const [error, setError] = useState('');
  const submitting = useRef(false);

  const params = new URLSearchParams(
    path.split('?')[1] || ''
  );

  const reference = params.get('ref');
  const paymentFailed = page === '/confirmation' &&
    params.get('status') === 'failed' &&
    Boolean(draft?.id) &&
    draft.id === reference;

  const confirmedBooking = reference
    ? bookings.find(b => b.id === reference)
    : bookings.find(b => b.paymentMethod);
  const confirmationBooking = paymentFailed
    ? draft
    : confirmedBooking;
  const confirmationPaymentMethod = paymentFailed
    ? params.get('method') || payment
    : confirmedBooking?.paymentMethod;

  useEffect(() => {
    submitting.current = false;
    setError('');
    if (page === '/confirmation' && !paymentFailed) {
      sessionStorage.removeItem(DRAFT_KEY);
    }
  }, [page, paymentFailed]);

  function complete(method, file, note = '', transactionReference = '') {
    if (!draft || submitting.current || !signed) return false;

    if (!methods.some(item => item.id === method)) {
      setError('Select a valid payment method.');
      return false;
    }

    if (method === 'Bank transfer') {
      const slipError = validatePaymentSlip(file);
      if (slipError) {
        setError(slipError);
        return false;
      }
    }

    if (
      method === 'Bank transfer' &&
      !validateDemoBankReference(transactionReference)
    ) {
      setError('Enter a demo bank transfer reference.');
      return false;
    }

    if (bookings.some(b => b.id === draft.id)) {
      navigate('/confirmation?ref=' + encodeURIComponent(draft.id));
      return true;
    }

    submitting.current = true;

    const bank = method === 'Bank transfer';
    const cash = method === 'Pay at venue';

    const record = {
      ...draft,
      paymentMethod: method,
      status: bank ? 'Pending' : 'Confirmed',
      payment: bank
        ? 'Pending verification'
        : cash
          ? 'Unpaid'
          : 'Demo paid',
      slipName: file ? sanitizePaymentNote(file.name).slice(0, 255) : '',
      transactionReference: bank ? transactionReference.trim() : '',
      note: sanitizePaymentNote(note),
      createdAt: new Date().toISOString()
    };

    try {
      if (typeof onSave !== 'function') {
        throw new Error('Booking storage is not connected.');
      }

      onSave(record);

      if (file) {
        demoSlips.set(record.id, file);

        if (demoSlips.size > 10) {
          demoSlips.delete(demoSlips.keys().next().value);
        }
      }

      navigate(
        '/confirmation?ref=' + encodeURIComponent(record.id)
      );
      return true;

    } catch (err) {
      submitting.current = false;
      setError(err.message || 'Unable to save booking.');
      return false;
    }
  }

  return (
    <>
      {header}

      <main className="sportix-payment-flow">

        {!signed ? (
          <EmptyState
            title="Log In to Continue"
            description="Please log in to access your booking."
            action={() => navigate('/login?booking')}
            text="Log In"
          />
        ) : page === '/confirmation' ? (
          confirmationBooking ? (
            <ConfirmationPage
              booking={confirmationBooking}
              navigate={navigate}
              paymentFailed={paymentFailed}
              paymentMethod={confirmationPaymentMethod}
            />
          ) : (
            <EmptyState
              title="No Booking Confirmation"
              description="Complete a booking to view its confirmation."
              action={() => navigate('/venues')}
              text="Explore Venues"
            />
          )
        ) : !draft ? (
          <EmptyState
            title="No Booking Selected"
            description="Select your venue, court, date and time first."
            action={() => navigate('/venues')}
            text="Explore Venues"
          />
        ) : page === '/bank-transfer' ? (
          <BankTransferPage
            booking={draft}
            navigate={navigate}
            complete={complete}
          />
        ) : (
          <PaymentPage
            booking={draft}
            payment={payment}
            setPayment={setPayment}
            navigate={navigate}
            complete={complete}
          />
        )}

        {error && (
          <div className="pf-container">
            <p className="pf-error" role="alert">
              {error}
            </p>
          </div>
        )}

      </main>

      {footer}
    </>
  );
}