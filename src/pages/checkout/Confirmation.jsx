import React from 'react';
import { CheckCircle } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Button from '../../components/Button';
import { useApp } from '../../context/AppContext';
import { go, venues, money, photo } from '../../constants/data';

export default function Confirmation({ path }) {
  const { bookings, selected, court, date, slot } = useApp();
  const v = venues[selected] || venues[0];
  const latest = bookings[0];

  return (
    <>
      <Header path={path} />
      <main>
        <div className="confirmation-box panel">
          <CheckCircle size={56} style={{ color: '#16a34a', marginBottom: 16 }} />
          <h1>Booking {latest?.status === 'Confirmed' ? 'Confirmed!' : 'Request Created'}</h1>
          <p>{latest?.id}</p>
          <div className="split" style={{ marginTop: 24 }}>
            <img src={photo(v.img)} alt={v.name} />
            <div>
              <h2>{v.name}</h2>
              <p>{v.loc}</p>
              <p>{v.sport} · {court}</p>
              <p>{date} · {slot} · 1 hour</p>
              <p>Total: {money(v.price)}</p>
              <p className="pill">{latest?.payment || 'Demo paid'}</p>
            </div>
          </div>
          <Button onClick={() => go('/customer/my-bookings')}>
            View My Bookings
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
