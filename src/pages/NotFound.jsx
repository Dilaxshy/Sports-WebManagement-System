import React from 'react';
import { go } from '../constants/data';
import Button from '../components/Button';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function NotFound({ path }) {
  return (
    <>
      <Header path={path} />
      <main>
        <div className="panel" style={{ textAlign: 'center', padding: '64px 24px' }}>
          <h1 style={{ fontSize: 80, margin: 0, color: '#15803d' }}>404</h1>
          <h2>Page Not Found</h2>
          <p>The page you're looking for doesn't exist or is coming soon.</p>
          <Button onClick={() => go('/')}>Back to Home</Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
