import React from 'react';
import { CheckCircle, XCircle, Phone, Clock, MapPin } from 'lucide-react';
import { Booking, fmt } from '../data';

interface TrainerViewProps {
  bookings: Booking[];
  onUpdateStatus: (id: number, status: 'completed' | 'cancelled') => void;
}

/** Trainer dashboard showing all bookings and summary stats */
export function TrainerView({ bookings, onUpdateStatus }: TrainerViewProps) {
  const completed = bookings.filter((b) => b.status === 'completed').length;
  const upcoming = bookings.filter((b) => b.status === 'upcoming').length;
  const revenue = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.price, 0);
  const openSlots = Math.max(0, 11 - bookings.length);

  return (
    <div>
      {/* ── Dashboard header ──────────────────────────────────── */}
      <div className="px-4 pt-5 pb-4 border-b border-[#2A2A2A]">
        <p className="text-[11px] text-[#888] mb-1">Welcome back 👋</p>
        <h2 className="font-display font-extrabold text-[20px] tracking-tight">
          Coach Dami's Dashboard
        </h2>
      </div>

      {/* ── Stats grid ────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-2.5 px-4 py-4 border-b border-[#2A2A2A]">
        <StatCard label="Bookings This Week" value={String(bookings.length)} accent="brand" />
        <StatCard label="Est. Revenue" value={fmt(revenue)} accent="green" />
        <StatCard label="Open Slots" value={String(openSlots)} accent="default" />
        <StatCard label="Completed" value={String(completed)} accent="brand" />
      </div>

      {/* ── Bookings list ─────────────────────────────────────── */}
      <div className="px-4 pt-4 pb-6">
        <p className="text-[11px] font-semibold text-[#888] tracking-[0.08em] uppercase mb-3">
          Upcoming Bookings
        </p>

        {bookings.length === 0 ? (
          <div className="text-center py-12 text-[#555] text-[13px]">
            No bookings yet this week
          </div>
        ) : (
          bookings.map((booking) => (
            <BookingItem
              key={booking.id}
              booking={booking}
              onUpdate={onUpdateStatus}
            />
          ))
        )}
      </div>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="px-4 py-5 border-t border-[#2A2A2A] text-center">
        <p className="text-[11px] text-[#555] mb-3">
          FitLagos Trainer Dashboard • Demo by Alamutu Khalid
        </p>
        <a
          href="https://wa.me/2348100000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/25 rounded-full px-4 py-2 text-[11px] text-green-400 font-semibold hover:bg-green-500/20 transition-colors"
        >
          Contact Developer
        </a>
      </footer>
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string;
  accent: 'brand' | 'green' | 'default';
}

function StatCard({ label, value, accent }: StatCardProps) {
  const valueColor =
    accent === 'brand'
      ? 'text-brand'
      : accent === 'green'
      ? 'text-green-400'
      : 'text-white';

  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-3.5">
      <div className={`font-display font-extrabold text-[22px] mb-0.5 ${valueColor}`}>
        {value}
      </div>
      <div className="text-[10px] text-[#888] font-medium tracking-wide uppercase">
        {label}
      </div>
    </div>
  );
}

interface BookingItemProps {
  booking: Booking;
  onUpdate: (id: number, status: 'completed' | 'cancelled') => void;
}

function BookingItem({ booking, onUpdate }: BookingItemProps) {
  const isDone = booking.status === 'completed' || booking.status === 'cancelled';

  const statusColors: Record<Booking['status'], string> = {
    upcoming: 'bg-brand/10 text-brand border-brand/20',
    completed: 'bg-green-500/15 text-green-400 border-green-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div className="bg-[#111] border border-[#2A2A2A] rounded-2xl p-4 mb-3">
      {/* Top row */}
      <div className="flex items-start justify-between mb-2">
        <span className="text-[13px] font-semibold">{booking.client}</span>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border tracking-wide capitalize ${statusColors[booking.status]}`}
        >
          {booking.status}
        </span>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#888] mb-3">
        <span className="flex items-center gap-1">
          <Phone size={10} />
          {booking.phone}
        </span>
        <span className="flex items-center gap-1">
          <Clock size={10} />
          {booking.time}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={10} />
          {booking.location}
        </span>
      </div>

      {/* Session type pill + price + actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brand/10 text-brand border border-brand/20">
            {booking.type}
          </span>
          <span className="font-display font-bold text-[13px] text-brand">
            {fmt(booking.price)}
          </span>
        </div>

        {!isDone && (
          <div className="flex gap-1.5">
            <button
              onClick={() => onUpdate(booking.id, 'completed')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-green-500/15 text-green-400 border border-green-500/25 hover:bg-green-500/25 transition-colors"
            >
              <CheckCircle size={11} />
              Complete
            </button>
            <button
              onClick={() => onUpdate(booking.id, 'cancelled')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
            >
              <XCircle size={11} />
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
