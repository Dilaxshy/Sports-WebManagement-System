import React from 'react';
import { useApp } from '../../context/AppContext';

export default function CalendarWidget() {
  const { date, setDate } = useApp();
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="panel">
      <h2>Court Availability Calendar</h2>
      <p>December 2026</p>
      <div className="calendar">
        {[...days, ...Array.from({ length: 31 }, (_, i) => i + 1)].map((d, i) => (
          <button
            key={i}
            className={d === 5 ? 'selected' : ''}
            onClick={() =>
              typeof d === 'number' &&
              setDate('2026-12-' + String(d).padStart(2, '0'))
            }
          >
            {d}
          </button>
        ))}
      </div>
      <p>Selected: {date}</p>
    </div>
  );
}
