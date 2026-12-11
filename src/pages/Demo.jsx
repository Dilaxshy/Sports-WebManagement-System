import React from 'react';
import { useApp } from '../context/AppContext';
import { go, roleNames, roles } from '../constants/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';

export default function Demo({ path }) {
  return (
    <>
      <Header path={path} />
      <main>
        <div className="section-rule" />
        <h1>Explore Demo Portals</h1>
        <p className="section-sub">
          Click any portal below to explore a live demo without signing in.
        </p>
        <div className="three" style={{ marginTop: 28 }}>
          {Object.keys(roles).map((r) => (
            <div className="panel" key={r}>
              <h2>{roleNames[r]}</h2>
              <p style={{ fontSize: 13, color: '#6b7280' }}>
                Demo — no credentials required.
              </p>
              <Button onClick={() => go('/' + r + '/' + (r === 'scorekeeper' ? 'live-scoring' : 'dashboard'))}>
                Open Demo →
              </Button>
            </div>
          ))}
          <div className="panel">
            <h2>Public Scoreboard</h2>
            <p style={{ fontSize: 13, color: '#6b7280' }}>
              View a live match scoreboard.
            </p>
            <Button onClick={() => go('/scoreboard')}>View Scoreboard →</Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
