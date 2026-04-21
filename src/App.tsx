import { useState } from 'react';
import { Nav } from './components/Nav';
import { BookingModal } from './components/BookingModal';
import { Toast } from './components/Toast';
import { ClientView } from './pages/ClientView';
import { TrainerView } from './pages/TrainerView';
import { Session, Booking, INITIAL_BOOKINGS } from './data';
import { useToast } from './hooks/useToast';

type View = 'client' | 'trainer';

export default function App() {
  // ── View state ─────────────────────────────────────────────
  const [view, setView] = useState<View>('client');

  // ── Modal state ────────────────────────────────────────────
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  // ── Bookings (shared between client and trainer views) ─────
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  // ── Toast ──────────────────────────────────────────────────
  const { toast, showToast } = useToast();

  // ── Handlers ───────────────────────────────────────────────

  /** Opens the booking modal for a given session */
  const handleBook = (session: Session) => {
    setSelectedSession(session);
  };

  /** Called when the modal's booking form is submitted */
  const handleConfirmBooking = (bookingData: Omit<Booking, 'id' | 'bookedAt'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now(),
      bookedAt: new Date(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    // Toast shown when user clicks "Done" on success screen (via closeModal)
  };

  /** Closes modal and optionally shows a toast */
  const handleCloseModal = () => {
    // If a booking was just made (modal was in success state), show toast
    setSelectedSession(null);
    showToast('Booking confirmed! See you at the session 💪');
  };

  /** Trainer dashboard: mark a booking complete or cancelled */
  const handleUpdateStatus = (id: number, status: 'completed' | 'cancelled') => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    showToast(
      status === 'completed'
        ? 'Session marked as complete ✓'
        : 'Session cancelled'
    );
  };

  return (
    <div className="min-h-screen bg-black text-white max-w-lg mx-auto">
      {/* ── Navigation ─────────────────────────────────────── */}
      <Nav view={view} onSwitch={setView} />

      {/* ── Page content ───────────────────────────────────── */}
      {view === 'client' ? (
        <ClientView onBook={handleBook} />
      ) : (
        <TrainerView bookings={bookings} onUpdateStatus={handleUpdateStatus} />
      )}

      {/* ── Booking modal (portal-style overlay) ────────────── */}
      {selectedSession && (
        <BookingModal
          session={selectedSession}
          onClose={handleCloseModal}
          onConfirm={handleConfirmBooking}
        />
      )}

      {/* ── Toast notification ──────────────────────────────── */}
      <Toast message={toast} />
    </div>
  );
}
