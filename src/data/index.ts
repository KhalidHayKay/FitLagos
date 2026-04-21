// ─── Types ─────────────────────────────────────────────────────────────────

export interface Session {
  id: number;
  type: string;
  tag: 'HIIT' | 'Strength' | 'Yoga' | 'Boxing' | 'Cardio';
  time: string;
  duration: string;
  price: number;
  location: string;
  trainer: string;
  spots: number;
  featured: boolean;
}

export interface Booking {
  id: number;
  client: string;
  phone: string;
  email?: string;
  note?: string;
  type: string;
  time: string;
  location: string;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  payMethod: 'paystack' | 'transfer';
  bookedAt: Date;
}

// ─── Mock Sessions ──────────────────────────────────────────────────────────

export const SESSIONS: Session[] = [
  {
    id: 1,
    type: 'HIIT Bootcamp',
    tag: 'HIIT',
    time: 'Mon 6:00 AM',
    duration: '45 min',
    price: 10000,
    location: 'Lekki Phase 1',
    trainer: 'Coach Dami',
    spots: 3,
    featured: true,
  },
  {
    id: 2,
    type: 'Strength Training',
    tag: 'Strength',
    time: 'Mon 8:00 AM',
    duration: '60 min',
    price: 12000,
    location: 'Ikeja GRA',
    trainer: 'Coach Dami',
    spots: 2,
    featured: false,
  },
  {
    id: 3,
    type: 'Yoga & Mobility',
    tag: 'Yoga',
    time: 'Tue 7:00 AM',
    duration: '60 min',
    price: 8000,
    location: 'Victoria Island',
    trainer: 'Coach Dami',
    spots: 5,
    featured: false,
  },
  {
    id: 4,
    type: 'Boxing Fitness',
    tag: 'Boxing',
    time: 'Tue 6:00 PM',
    duration: '45 min',
    price: 13000,
    location: 'Lekki Phase 2',
    trainer: 'Coach Dami',
    spots: 0,
    featured: false,
  },
  {
    id: 5,
    type: 'HIIT Circuit',
    tag: 'HIIT',
    time: 'Wed 6:30 AM',
    duration: '45 min',
    price: 10000,
    location: 'Surulere',
    trainer: 'Coach Dami',
    spots: 4,
    featured: true,
  },
  {
    id: 6,
    type: 'Cardio Blast',
    tag: 'Cardio',
    time: 'Wed 5:00 PM',
    duration: '45 min',
    price: 8500,
    location: 'Ikoyi',
    trainer: 'Coach Dami',
    spots: 6,
    featured: false,
  },
  {
    id: 7,
    type: 'Strength & Core',
    tag: 'Strength',
    time: 'Thu 7:00 AM',
    duration: '60 min',
    price: 12000,
    location: 'Ikeja',
    trainer: 'Coach Dami',
    spots: 3,
    featured: false,
  },
  {
    id: 8,
    type: 'Power Yoga',
    tag: 'Yoga',
    time: 'Fri 6:00 AM',
    duration: '60 min',
    price: 9000,
    location: 'Victoria Island',
    trainer: 'Coach Dami',
    spots: 2,
    featured: false,
  },
  {
    id: 9,
    type: 'HIIT & Weights',
    tag: 'HIIT',
    time: 'Sat 8:00 AM',
    duration: '60 min',
    price: 15000,
    location: 'Lekki Phase 1',
    trainer: 'Coach Dami',
    spots: 1,
    featured: true,
  },
];

// ─── Initial Dashboard Bookings ─────────────────────────────────────────────

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 1,
    client: 'Funke Adeyemi',
    phone: '08031234567',
    type: 'HIIT Bootcamp',
    time: 'Mon 6:00 AM',
    location: 'Lekki Phase 1',
    price: 10000,
    status: 'upcoming',
    payMethod: 'paystack',
    bookedAt: new Date(),
  },
  {
    id: 2,
    client: 'Emeka Okafor',
    phone: '08057891234',
    type: 'Strength Training',
    time: 'Mon 8:00 AM',
    location: 'Ikeja GRA',
    price: 12000,
    status: 'completed',
    payMethod: 'transfer',
    bookedAt: new Date(),
  },
  {
    id: 3,
    client: 'Sade Williams',
    phone: '09012345678',
    type: 'Yoga & Mobility',
    time: 'Tue 7:00 AM',
    location: 'Victoria Island',
    price: 8000,
    status: 'upcoming',
    payMethod: 'paystack',
    bookedAt: new Date(),
  },
  {
    id: 4,
    client: 'Chidi Nwosu',
    phone: '08098765432',
    type: 'Boxing Fitness',
    time: 'Tue 6:00 PM',
    location: 'Lekki Phase 2',
    price: 13000,
    status: 'completed',
    payMethod: 'paystack',
    bookedAt: new Date(),
  },
  {
    id: 5,
    client: 'Bimpe Ola',
    phone: '08123456789',
    type: 'HIIT Circuit',
    time: 'Wed 6:30 AM',
    location: 'Surulere',
    price: 10000,
    status: 'upcoming',
    payMethod: 'transfer',
    bookedAt: new Date(),
  },
  {
    id: 6,
    client: 'Tunde Bakare',
    phone: '09087654321',
    type: 'Cardio Blast',
    time: 'Wed 5:00 PM',
    location: 'Ikoyi',
    price: 8500,
    status: 'cancelled',
    payMethod: 'paystack',
    bookedAt: new Date(),
  },
  {
    id: 7,
    client: 'Ngozi Eze',
    phone: '08076543210',
    type: 'Strength & Core',
    time: 'Thu 7:00 AM',
    location: 'Ikeja',
    price: 12000,
    status: 'upcoming',
    payMethod: 'paystack',
    bookedAt: new Date(),
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Format a naira amount: 10000 → ₦10,000 */
export const fmt = (amount: number) =>
  `₦${amount.toLocaleString('en-NG')}`;

export const FILTERS = ['All', 'HIIT', 'Strength', 'Yoga', 'Boxing', 'Cardio'] as const;
export type FilterType = typeof FILTERS[number];
