import React from 'react';

export default function Logo({ white = false }) {
  return (
    <a className={`logo${white ? ' logo-white' : ''}`} href="#/">
      <img src="/images/logo.png" alt="Sportix" />
    </a>
  );
}
