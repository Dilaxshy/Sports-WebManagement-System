import React from 'react';
import { Menu, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { go } from '../constants/data';
import Logo from './Logo';
import Button from './Button';

const NAV_LINKS = [
  { label: 'Home',     href: '/' },
  { label: 'Sports',   href: '/sports' },
  { label: 'Venues',   href: '/venues' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact',  href: '/contact' },
];

export default function Header({ path }) {
  const { signed, nav, setNav } = useApp();

  return (
    <header className="site-header">
      <Logo />

      <nav className={nav ? 'open' : ''}>
        {NAV_LINKS.map((l) => (
          <a
            key={l.label}
            href={'#' + l.href}
            className={path === l.href ? 'active' : ''}
            onClick={() => setNav(false)}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="head-right">
        <span className="lang-toggle">🌐 EN / தமிழ் ▾</span>

        <Button
          outline
          onClick={() => go(signed ? '/customer/dashboard' : '/login')}
        >
          {signed ? 'My Account' : 'Log In'}
        </Button>

        <Button onClick={() => go('/venues')}>
          Book a Court <ArrowRight size={16} />
        </Button>

        <button className="mobile-menu" onClick={() => setNav(!nav)}>
          <Menu size={22} />
        </button>
      </div>
    </header>
  );
}
