import React from 'react';
import { MapPin, CalendarDays, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { go, sports } from '../constants/data';
import Button from './Button';

export default function Searchbar() {
  const { sport, setSport, date, setDate, slot, setSlot } = useApp();

  return (
    <div className="searchbar">
      {/* Sport */}
      <div className="searchbar-field">
        <label>
          <span className="sb-icon">🏷</span> Select Sport
        </label>
        <select value={sport} onChange={(e) => setSport(e.target.value)}>
          <option value="All Sports">All Sports</option>
          {sports.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Location */}
      <div className="searchbar-field">
        <label>
          <MapPin size={14} /> Location
        </label>
        <select>
          <option>Jaffna, Sri Lanka</option>
          <option>Nallur</option>
          <option>Kokuvil</option>
          <option>Chunnakam</option>
        </select>
      </div>

      {/* Date */}
      <div className="searchbar-field">
        <label>
          <CalendarDays size={14} /> Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* Time */}
      <div className="searchbar-field">
        <label>
          <Clock size={14} /> Time
        </label>
        <input
          type="time"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
        />
      </div>

      <Button onClick={() => go('/venues')}>
        Search Venues →
      </Button>
    </div>
  );
}
