import React from 'react';
import { useApp } from '../../context/AppContext';
import { go, venues, money } from '../../constants/data';
import Button from '../../components/Button';

const DEMO_RECORDS = [
  { id: 'SPX-DEMO-001', venue: venues[0].name, date: '2026-12-05', slot: '12:00', price: 2500, status: 'Confirmed', payment: 'Demo paid' },
  { id: 'SPX-DEMO-002', venue: venues[1].name, date: '2026-12-06', slot: '15:00', price: 1500, status: 'Pending',   payment: 'Pending verification' },
];

export default function Records({ role }) {
  const { bookings, tab, setTab } = useApp();
  const isCustomer = role === 'customer';
  const list = isCustomer
    ? bookings.filter((b) => tab === 'All' || b.status === tab)
    : DEMO_RECORDS;

  return (
    <div className="panel">
      <div className="spread">
        <h2>{isCustomer ? 'My Bookings' : 'Recent Reservations'}</h2>
        <a href={'#/' + role + '/' + (isCustomer ? 'my-bookings' : 'bookings')}>
          View All →
        </a>
      </div>

      {isCustomer && (
        <div className="tabs">
          {['All', 'Confirmed', 'Pending', 'Cancelled'].map((x) => (
            <button
              key={x}
              className={tab === x ? 'selected' : ''}
              onClick={() => setTab(x)}
            >
              {x}
            </button>
          ))}
        </div>
      )}

      {!list.length ? (
        <p>No bookings yet. <a href="#/venues">Book a court</a>.</p>
      ) : (
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                {['Reference', 'Venue', 'Date & Time', 'Amount', 'Payment', 'Status', 'Action'].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.venue}</td>
                  <td>{b.date} · {b.slot}</td>
                  <td>{money(b.price)}</td>
                  <td>{b.payment}</td>
                  <td><span className="pill">{b.status}</span></td>
                  <td>
                    <Button outline onClick={() => {
                      if (isCustomer) {
                        localStorage.setItem('sportix-current', b.id);
                        go('/customer/booking-details');
                      }
                    }}>
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
