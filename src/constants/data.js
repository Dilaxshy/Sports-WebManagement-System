// ─── Sportix shared data & helpers ────────────────────────────────────────

export const sports = [
  'Futsal', 'Badminton', 'Cricket Nets', 'Tennis',
  'Basketball', 'Table Tennis', 'Bowling',
];

export const imgs = [
  'futsal', 'badminton', 'cricket', 'tennis',
  'basketball', 'table-tennis', 'bowling',
];

export const venues = [
  {
    id: 0,
    name: 'Jaffna Sports Arena',
    loc: 'Kokuvil, Jaffna',
    price: 3000,
    sport: 'Futsal',
    img: 'venue1',
    sports: ['Futsal', 'Badminton', 'Basketball'],
    amenities: ['Indoor Courts', 'Parking', 'Changing Rooms'],
  },
  {
    id: 1,
    name: 'Northern Sports Club',
    loc: 'Chunnakam, Jaffna',
    price: 2500,
    sport: 'Badminton',
    img: 'venue2',
    sports: ['Badminton', 'Tennis', 'Table Tennis'],
    amenities: ['Multiple Courts', 'Parking', 'Rest Area'],
  },
  {
    id: 2,
    name: 'Jaffna Cricket Centre',
    loc: 'Nallur, Jaffna',
    price: 2000,
    sport: 'Cricket Nets',
    img: 'venue3',
    sports: ['Cricket Nets', 'Futsal'],
    amenities: ['Practice Nets', 'Parking', 'Equipment Area'],
  },
];

export const roles = {
  customer: [
    'Dashboard', 'Explore Sports', 'Find Venues', 'My Bookings',
    'Favourites', 'Notifications', 'My Account', 'Account Settings', 'Help & Support',
  ],
  owner: [
    'Dashboard', 'My Venues', 'Manage Courts', 'Availability Calendar',
    'Bookings', 'Manual Booking', 'Pricing', 'Payment Verification',
    'Earnings', 'Reviews', 'Reports', 'Settings',
  ],
  admin: [
    'Dashboard', 'Users Management', 'Venues Management', 'Bookings',
    'Payments & Transactions', 'Reports & Analytics', 'Content Management',
    'Region & Locations', 'Settings', 'System Logs',
  ],
  school: [
    'Dashboard', 'Students', 'Staff', 'Achievements',
    'Verification', 'Reports', 'School Settings',
  ],
  coordinator: [
    'Dashboard', 'Students', 'Add Achievement', 'Team Achievements',
    'Submission History', 'Correction Requests', 'Reports',
  ],
  student: [
    'Dashboard', 'My Profile', 'My Achievements',
    'Individual Achievements', 'Team Achievements', 'Settings',
  ],
  organizer: [
    'Dashboard', 'My Events', 'Create Event', 'Participants', 'Teams',
    'Match Schedule', 'Scorekeepers', 'Result Verification', 'Standings', 'Reports',
  ],
  scorekeeper: ['Live Scoring', 'My Matches', 'Score History', 'Settings'],
};

export const roleNames = {
  customer: 'Customer',
  owner: 'Venue Owner',
  admin: 'Administrator',
  school: 'School Administrator',
  coordinator: 'Sports Coordinator',
  student: 'Student',
  organizer: 'Event Organizer',
  scorekeeper: 'Scorekeeper',
};

/** Format number as LKR currency */
export const money = (n) => 'LKR ' + Number(n).toLocaleString('en-LK');

/** Resolve image name to path */
export const photo = (n) => '/images/' + n + '.jpg';

/** Navigate using hash routing */
export const go = (p) => { location.hash = p; };

/** Convert a label to a URL slug */
export const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
