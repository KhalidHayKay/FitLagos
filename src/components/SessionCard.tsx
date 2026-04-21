import React from 'react';
import { MapPin, Clock, Timer } from 'lucide-react';
import { Session, fmt } from '../data';

interface SessionCardProps {
  session: Session;
  onBook: (session: Session) => void;
}

/** Individual session card shown in the client booking view */
export function SessionCard({ session, onBook }: SessionCardProps) {
  const isFull = session.spots === 0;

  return (
    <div
      className={`bg-[#111111] border rounded-2xl p-4 mb-3 transition-all duration-200 cursor-pointer relative overflow-hidden ${
        session.featured
          ? 'border-brand/30 hover:border-brand/50'
          : 'border-[#2A2A2A] hover:border-[#444]'
      } ${!isFull ? 'hover:-translate-y-px' : 'opacity-75'}`}
      onClick={() => !isFull && onBook(session)}
    >
      {/* Top accent bar for featured */}
      {session.featured && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand" />
      )}

      {/* Card top row */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-display font-bold text-[15px] tracking-tight">
              {session.type}
            </h3>
            {session.featured && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/20 tracking-wide">
                POPULAR
              </span>
            )}
            {isFull && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 tracking-wide">
                FULL
              </span>
            )}
          </div>

          {/* Meta row */}
          <div className="flex items-center gap-3 text-[11px] text-[#888]">
            <span className="flex items-center gap-1">
              <Clock size={10} />
              {session.time}
            </span>
            <span className="flex items-center gap-1">
              <Timer size={10} />
              {session.duration}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-[#888] mt-1">
            <MapPin size={10} />
            <span>{session.location}</span>
            {!isFull && (
              <>
                <span className="mx-1 text-[#333]">•</span>
                <span className={session.spots <= 2 ? 'text-orange-400' : ''}>
                  {session.spots} spot{session.spots !== 1 ? 's' : ''} left
                </span>
              </>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="font-display font-extrabold text-[15px] text-brand shrink-0 ml-2">
          {fmt(session.price)}
        </div>
      </div>

      {/* Card footer */}
      <div className="flex items-center justify-between">
        {/* Trainer */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand flex items-center justify-center text-black text-[10px] font-bold">
            CD
          </div>
          <span className="text-[11px] text-[#aaa] font-medium">
            {session.trainer}
          </span>
        </div>

        {/* CTA */}
        {isFull ? (
          <span className="text-[11px] text-[#555]">No spots</span>
        ) : (
          <button
            onClick={(e) => { e.stopPropagation(); onBook(session); }}
            className="bg-brand text-black px-3.5 py-2 rounded-lg text-[11px] font-bold tracking-wide hover:bg-brand-dark active:scale-95 transition-all duration-150"
          >
            Book Now →
          </button>
        )}
      </div>
    </div>
  );
}
