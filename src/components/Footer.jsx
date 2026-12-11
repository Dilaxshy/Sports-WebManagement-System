import React from 'react';
import Logo from './Logo';

const COLS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home',       href: '/' },
      { label: 'Sports',     href: '/sports' },
      { label: 'Venues',     href: '/venues' },
      { label: 'How It Works', href: '/#how' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us',          href: '/about' },
      { label: 'Contact',           href: '/contact' },
      { label: 'Become a Partner',  href: '/become-a-partner' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Centre',       href: '/help' },
      { label: 'Booking Policies',  href: '/booking-policies' },
      { label: 'Privacy Policy',    href: '/privacy-policy' },
      { label: 'Terms of Service',  href: '/terms-of-service' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <Logo white />
          <p>
            A centralized sports platform to discover,<br />
            book and manage sports venues in Jaffna.
          </p>
        </div>

        {/* Link columns */}
        {COLS.map((col) => (
          <div className="footer-col" key={col.heading}>
            <h4>{col.heading}</h4>
            {col.links.map((l) => (
              <a key={l.label} href={'#' + l.href}>{l.label}</a>
            ))}
          </div>
        ))}

        {/* Language + location */}
        <div className="footer-col">
          <h4>🌐 EN / தமிழ்</h4>
          <p className="footer-loc">📍 Jaffna, Sri Lanka</p>
          <div className="footer-social">
            <a href="#/">YT</a>
            <a href="#/">IG</a>
            <a href="#/">FB</a>
            <a href="#/">LI</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© 2026 Sportix. All rights reserved. · Demo frontend</small>
      </div>
    </footer>
  );
}
