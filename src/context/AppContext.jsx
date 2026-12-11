import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [signed, setSigned]   = useState(false);
  const [sport,  setSport]    = useState('All Sports');
  const [query,  setQuery]    = useState('');
  const [date,   setDate]     = useState('2026-12-05');
  const [slot,   setSlot]     = useState('12:00');
  const [court,  setCourt]    = useState('Court 01');
  const [selected, setSelected] = useState(null);
  const [payment, setPayment] = useState('Online payment');
  const [fav,    setFav]      = useState([]);
  const [notice, setNotice]   = useState('');
  const [tab,    setTab]      = useState('All');
  const [score,  setScore]    = useState([3, 2]);
  const [nav,    setNav]      = useState(false);

  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem('sportix-bookings') || '[]')
  );

  const saveBookings = (b) => {
    setBookings(b);
    localStorage.setItem('sportix-bookings', JSON.stringify(b));
  };

  const notify = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3500);
  };

  const toggleFav = (i) =>
    setFav((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));

  return (
    <AppContext.Provider value={{
      signed, setSigned,
      sport, setSport,
      query, setQuery,
      date, setDate,
      slot, setSlot,
      court, setCourt,
      selected, setSelected,
      payment, setPayment,
      fav, toggleFav,
      notice, notify,
      tab, setTab,
      score, setScore,
      nav, setNav,
      bookings, saveBookings,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
