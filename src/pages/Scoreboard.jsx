import React from 'react';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Scoreboard({ path }) {
  const { score } = useApp();

  return (
    <>
      <Header path={path} />
      <main>
        <div className="banner" style={{ borderRadius: 14, marginBottom: 24 }}>
          <div className="banner-inner" style={{ textAlign: 'center' }}>
            <h1>Sportix Live Scoreboard</h1>
            <h2 style={{ color: '#d1fae5', fontSize: 36 }}>
              Team A {score[0]} – {score[1]} Team B
            </h2>
            <p>Illustrative match · not live data</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
