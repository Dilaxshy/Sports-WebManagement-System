import React from 'react';

export default function Chart() {
  const bars = [35, 43, 32, 56, 49, 62, 52, 71, 65, 80, 73, 91, 85, 100];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="panel">
      <h2>Booking &amp; Revenue Trends</h2>
      <div className="chart">
        {bars.map((h, i) => (
          <div key={i} style={{ height: h + '%' }} />
        ))}
      </div>
      <div className="spread muted" style={{ marginTop: 8 }}>
        {days.map((d) => <span key={d}>{d}</span>)}
      </div>
    </div>
  );
}
