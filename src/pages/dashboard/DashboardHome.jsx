import React from 'react';
import { CalendarDays, Users, Building2, Trophy, Wallet } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { go } from '../../constants/data';
import Button from '../../components/Button';
import Records from './Records';
import Chart from './Chart';
import CalendarWidget from './CalendarWidget';
import QuickActions from './QuickActions';
import Cards from '../../components/Cards';

const STAT_ICONS = [CalendarDays, Users, Building2, Trophy, Wallet];

export default function DashboardHome({ role, data, actions, onAction }) {
  const { fav, bookings } = useApp();

  return (
    <>
      {/* Banner */}
      <div className="dashbanner">
        <h1>
          {role === 'customer'  ? 'Welcome Back, Player!' :
           role === 'owner'     ? 'Manage Your Venue with Confidence' :
           role === 'admin'     ? 'Welcome to Sportix Admin Panel' :
           role === 'scorekeeper' ? 'Live Scoring Panel' :
           'Welcome to Your Portal'}
        </h1>
        <p>
          {role === 'customer'
            ? 'Your next game is just a few clicks away.'
            : 'Monitor and manage your authorized workspace.'}
        </p>
        {actions[0] && (
          <Button onClick={() => onAction(actions[0])}>
            {actions[0]} →
          </Button>
        )}
      </div>

      {/* Metrics */}
      <div className="metrics">
        {data.map(([k, v], i) => {
          const Icon = STAT_ICONS[i % STAT_ICONS.length];
          return (
            <div className="metric" key={k}>
              <Icon size={28} />
              <div>
                <small>{k}</small>
                <h2>{v}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main content */}
      <div className="dashcols">
        <div>
          {role === 'customer' ? <Records role={role} /> : <Chart />}
        </div>
        <div>
          {role === 'owner' ? <CalendarWidget /> : <QuickActions actions={actions} onAction={onAction} />}
        </div>
      </div>

      {role === 'customer' ? (
        <>
          <h2>Recommended Venues in Jaffna</h2>
          <Cards />
        </>
      ) : (
        <>
          <Records role={role} />
          <div className="dashcols">
            <QuickActions actions={actions} onAction={onAction} />
            <div className="panel">
              <h2>
                {role === 'owner' || role === 'admin'
                  ? 'Payment Verification'
                  : 'Recent Achievements'}
              </h2>
              {['Pending review', 'Verified record', 'Recently updated'].map((x) => (
                <p key={x} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ color: '#16a34a' }}>✓</span> {x}
                </p>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
