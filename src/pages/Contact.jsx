
import React, { useState } from 'react';

import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  Users,
  Handshake,
  Laptop,
  BriefcaseBusiness,
  MessageCircle,
  ChevronDown,
  ChevronRight,
  CheckCircle,
  CircleHelp,
} from 'lucide-react';

import Header from '../components/Header';
import Footer from '../components/Footer';

import { go } from '../constants/data';

import './Contact.css';

/* ==========================================
   CONTACT INFORMATION
========================================== */

const contactCards = [
  {
    icon: Mail,
    title: 'Email Support',
    text: 'support@sportix.lk',
    sub: 'Target response within 24 hours',
  },
  {
    icon: Phone,
    title: 'Phone',
    text: '+94 76 123 4567',
    sub: 'Mon - Sat, 9:00 AM - 6:00 PM',
  },
  {
    icon: MapPin,
    title: 'Office Location',
    text: 'Jaffna, Northern Province, Sri Lanka',
    sub: 'Our main office and operations hub',
  },
  {
    icon: Clock3,
    title: 'Business Hours',
    text: 'Mon - Sat: 9:00 AM - 6:00 PM',
    sub: 'Sunday: Closed',
  },
];

/* ==========================================
   SUPPORT SERVICES
========================================== */

const helpCards = [
  {
    icon: Users,
    title: 'Customer Support',
    text: 'Get help with bookings, accounts, and using the Sportix platform.',
  },
  {
    icon: Handshake,
    title: 'Venue Partnership',
    text: 'List your sports venue on Sportix and reach more players.',
  },
  {
    icon: Laptop,
    title: 'Technical Help',
    text: 'Report an issue or get assistance with any technical problem.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Business Inquiries',
    text: 'Explore partnerships, collaborations, and other business opportunities.',
  },
];

/* ==========================================
   FAQ DATA
========================================== */

const faqs = [
  {
    question: 'How can I list my venue on Sportix?',
    answer:
      'Select Venue Partnership in the contact form and provide information about your sports venue.',
  },
  {
    question: 'How long does it take to get a response?',
    answer:
      'Our proposed support hours are Monday to Saturday, from 9:00 AM to 6:00 PM. Response times may vary depending on the inquiry.',
  },
  {
    question: 'What types of inquiries can I make?',
    answer:
      'You can make inquiries about bookings, accounts, venue partnerships, technical assistance and business opportunities.',
  },
];

/* ==========================================
   MAIN CONTACT PAGE
========================================== */

export default function Contact({
  path = '/contact',
  header,
  footer,
}) {

  const [sent, setSent] = useState(false);

  /* ========================================
     FORM SUBMISSION
  ======================================== */

  function submit(event) {
    event.preventDefault();

    // Frontend demonstration only.
    // Connect your backend API here later.

    setSent(true);
  }

  /* ========================================
     SCROLL TO CONTACT FORM
  ======================================== */

  function scrollToContact() {

    document
      .getElementById('contact-message-form')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

    document
      .getElementById('ct-full-name')
      ?.focus({
        preventScroll: true,
      });

  }

  return (

    <div className="sportix-contact">

      {/* ==================================
          01. HEADER
      ================================== */}

      {header ?? <Header path={path} />}

      <main className="ct-page">

        {/* ================================
            02. CONTACT HERO
        ================================ */}

        <section className="ct-hero">

          <div className="ct-hero-inner">

            {/* BREADCRUMB */}

            <div className="ct-breadcrumb">

              <a href="#/">Home</a>

              <ChevronRight size={13} />

              <span>Contact</span>

            </div>

            {/* HERO CONTENT */}

            <div className="ct-hero-copy">

              <div className="ct-eyebrow">

                CONTACT SPORTIX

                <span />

              </div>

              <h1>
                Get in Touch With Sportix
              </h1>

              <p>
                We're here to help! Whether you're a
                player, venue owner, or potential
                partner, our team is ready to support
                you, answer your questions, and
                explore opportunities together.
              </p>

            </div>

          </div>

          {/* CURVED SPORTS PHOTOGRAPH */}

          <div className="ct-hero-image">

            <img
              src="/images/venue3.jpg"
              alt="Sports venue in Jaffna"
              fetchPriority="high"
            />

          </div>

        </section>

        {/* ================================
            03. CONTACT INFORMATION STRIP
        ================================ */}

        <section className="ct-contact-strip">

          {contactCards.map(
            ({ icon: Icon, title, text, sub }) => (

              <article
                className="ct-contact-card"
                key={title}
              >

                <Icon
                  className="ct-contact-icon"
                  aria-hidden="true"
                />

                <div>

                  <h3>{title}</h3>

                  <strong>{text}</strong>

                  <p>{sub}</p>

                </div>

              </article>

            )
          )}

        </section>

        <div className="ct-container">

          {/* ==============================
              04. MAIN CONTACT SECTION
          ============================== */}

          <section className="ct-main-grid">

            {/* ============================
                LEFT SIDE - MESSAGE FORM
            ============================ */}

            <form
              id="contact-message-form"
              className="ct-form-panel"
              onSubmit={submit}
              onChange={() => {
                if (sent) setSent(false);
              }}
            >

              <div className="ct-form-heading">

                <h2>Send Us a Message</h2>

                <p>
                  Have a question, request, or idea?
                  Fill out the form below and our team
                  will get back to you as soon as
                  possible.
                </p>

              </div>

              <div className="ct-form-grid">

                {/* FULL NAME */}

                <label htmlFor="ct-full-name">

                  <span>
                    Full Name
                    <b className="ct-required"> *</b>
                  </span>

                  <input
                    id="ct-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    required
                  />

                </label>

                {/* EMAIL ADDRESS */}

                <label htmlFor="ct-email">

                  <span>
                    Email Address
                    <b className="ct-required"> *</b>
                  </span>

                  <input
                    id="ct-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    required
                  />

                </label>

                {/* PHONE NUMBER */}

                <label htmlFor="ct-phone">

                  <span>Phone Number</span>

                  <input
                    id="ct-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Enter your phone number"
                  />

                </label>

                {/* SUBJECT */}

                <label htmlFor="ct-subject">

                  <span>
                    Subject
                    <b className="ct-required"> *</b>
                  </span>

                  <div className="ct-select-wrap">

                    <select
                      id="ct-subject"
                      name="subject"
                      defaultValue=""
                      required
                    >

                      <option value="" disabled>
                        Select a subject
                      </option>

                      <option value="booking">
                        Booking Support
                      </option>

                      <option value="account">
                        Account Support
                      </option>

                      <option value="partnership">
                        Venue Partnership
                      </option>

                      <option value="technical">
                        Technical Help
                      </option>

                      <option value="business">
                        Business Inquiry
                      </option>

                      <option value="other">
                        Other Inquiry
                      </option>

                    </select>

                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                    />

                  </div>

                </label>

              </div>

              {/* MESSAGE */}

              <label
                className="ct-message-field"
                htmlFor="ct-message"
              >

                <span>
                  Message
                  <b className="ct-required"> *</b>
                </span>

                <textarea
                  id="ct-message"
                  name="message"
                  placeholder="Write your message here..."
                  rows={4}
                  required
                />

              </label>

              {/* SUBMIT BUTTON */}

              <button
                className="ct-submit"
                type="submit"
              >

                {sent
                  ? <CheckCircle size={18} />
                  : <Send size={18} />}

                {sent
                  ? 'Demo Submitted'
                  : 'Send Message'}

              </button>

              {/* DEMO SUBMISSION STATUS */}

              {sent && (

                <div
                  className="ct-success"
                  role="status"
                >

                  <CheckCircle size={18} />

                  Your form has been validated.
                  This is a demo; no message has
                  been sent to a server.

                </div>

              )}

              <small className="ct-form-note">

                Demo form — message delivery is
                not connected yet.

              </small>

            </form>

            {/* ============================
                RIGHT SIDE - SUPPORT SECTION
            ============================ */}

            <div className="ct-side">

              {/* WHY CONTACT US */}

              <div className="ct-side-heading">

                <h2>

                  Why Contact Us?

                  <span className="ct-title-line" />

                </h2>

                <p>
                  Reach out to Sportix for support,
                  partnerships, technical assistance,
                  or business opportunities. We're
                  here to make sports more accessible
                  for everyone.
                </p>

              </div>

              {/* FOUR SUPPORT CARDS */}

              <div className="ct-help-grid">

                {helpCards.map(
                  ({ icon: Icon, title, text }) => (

                    <article
                      className="ct-help-card"
                      key={title}
                    >

                      <Icon
                        className="ct-help-icon"
                        aria-hidden="true"
                      />

                      <div>

                        <h3>{title}</h3>

                        <p>{text}</p>

                      </div>

                    </article>

                  )
                )}

              </div>

              {/* ==========================
                  LOCATION AND FAQ
              ========================== */}

              <div className="ct-info-grid">

                {/* OUR LOCATION */}

                <article className="ct-location-card">

                  <h3>

                    <MapPin size={20} />

                    Our Location

                  </h3>

                  <p className="ct-location-address">

                    Jaffna, Northern Province

                    <br />

                    Sri Lanka

                  </p>

                  {/* INTERACTIVE MAP */}

                  <div className="ct-map">

                    <iframe
                      title="Map of Jaffna, Sri Lanka"
                      src="https://maps.google.com/maps?q=Jaffna%2C%20Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />

                  </div>

                  <a
                    className="ct-map-link"
                    href="https://www.google.com/maps/search/?api=1&query=Jaffna%2C%20Sri%20Lanka"
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    View on Google Maps

                    <ArrowRight size={12} />

                  </a>

                </article>

                {/* FREQUENTLY ASKED QUESTIONS */}

                <article className="ct-faq-card">

                  <h3>

                    <CircleHelp size={20} />

                    Frequently Asked Questions

                  </h3>

                  <div className="ct-faq-list">

                    {faqs.map(
                      ({ question, answer }) => (

                        <details
                          className="ct-faq-item"
                          key={question}
                        >

                          <summary>

                            <span>{question}</span>

                            <ChevronDown
                              size={15}
                              aria-hidden="true"
                            />

                          </summary>

                          <p>{answer}</p>

                        </details>

                      )
                    )}

                  </div>

                </article>

              </div>

            </div>

          </section>

          {/* ==============================
              05. CONTACT CALL TO ACTION
          ============================== */}

          <section className="ct-cta">

            <div className="ct-cta-icon">

              <MessageCircle size={36} />

            </div>

            <div className="ct-cta-copy">

              <h2>

                Still Have Questions?
                {' '}
                <span>Let's Talk!</span>

              </h2>

              <p>
                Contact our team today for support,
                partnerships, or any other inquiries —
                or explore nearby sports venues and
                get playing!
              </p>

            </div>

            <div className="ct-cta-actions">

              <button
                type="button"
                className="ct-cta-primary"
                onClick={scrollToContact}
              >

                <Mail size={17} />

                Contact Sportix

              </button>

              <button
                type="button"
                className="ct-cta-outline"
                onClick={() => go('/venues')}
              >

                <MapPin size={17} />

                Explore Venues

                <ArrowRight size={15} />

              </button>

            </div>

          </section>

        </div>

      </main>

      {/* ==================================
          06. FOOTER
      ================================== */}

      {footer ?? <Footer />}

    </div>

  );
}
