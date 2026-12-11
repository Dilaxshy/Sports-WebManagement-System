import React from 'react';
import {
  LayoutDashboard, Users, Building2, CalendarDays, CreditCard,
  BarChart3, Layers, MapPin, Settings, ClipboardList, LogOut, User, Bell,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { go, roles, roleNames, slug } from '../../constants/data';
import Logo from '../../components/Logo';
import Button from '../../components/Button';

const ICONS = [
  LayoutDashboard, Users, Building2, CalendarDays, CreditCard,
  BarChart3, Layers, MapPin, Settings, ClipboardList,
];

export default function DashboardLayout({ role, page, children }) {
  const { setSigned, notify } = useApp();
  const menu = roles[role] || [];
  const title = menu.find((n) => slug(n) === page) || 'Dashboard';
  const isHome = page === 'dashboard' || page === 'live-scoring';

  return (
    <div className="workspace">
      {/* Sidebar */}
      <aside className="sidebar">
        <Logo white />
        <span className="rolepill">{roleNames[role]}</span>

        {menu.map((n, i) => {
          const Icon = ICONS[i % ICONS.length];
          const href =
            n === 'Explore Sports' ? '/sports' :
            n === 'Find Venues'    ? '/venues' :
            '/' + role + '/' + slug(n);
          return (
            <a
              key={n}
              href={'#' + href}
              className={slug(n) === page ? 'active' : ''}
            >
              <Icon size={17} /> {n}
            </a>
          );
        })}

        <a href="#/" onClick={() => setSigned(false)}>
          <LogOut size={17} /> Logout
        </a>

        <div className="sideprofile">
          <User size={18} /> Demo {roleNames[role]}
        </div>
      </aside>

      {/* Main area */}
      <div className="workmain">
        <div className="workheader">
          <div>
            <h2>{isHome ? roleNames[role] + ' Dashboard' : title}</h2>
            <small>Home › {title}</small>
          </div>
          <input placeholder="Search records..." />
          <Bell size={20} />
          <User size={20} />
          <Button onClick={() => go('/venues')}>Book a Court →</Button>
        </div>
        <div className="workcontent">
          {children}
        </div>
      </div>
    </div>
  );
}
