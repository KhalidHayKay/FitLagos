import React from 'react';

type View = 'client' | 'trainer';

interface NavProps {
  view: View;
  onSwitch: (v: View) => void;
}

/** Top navigation bar with logo and view toggle */
export function Nav({ view, onSwitch }: NavProps) {
  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-[#2A2A2A] px-4 py-3 flex items-center justify-between">
      {/* Logo */}
      <div className="font-display font-extrabold text-base tracking-tight">
        Fit<span className="text-brand">Lagos</span>
      </div>

      {/* View toggle */}
      <div className="flex bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg overflow-hidden">
        <button
          onClick={() => onSwitch('client')}
          className={`px-3 py-1.5 text-[11px] font-semibold transition-all duration-150 font-body tracking-wide ${
            view === 'client'
              ? 'bg-brand text-black'
              : 'text-[#888] hover:text-white'
          }`}
        >
          Client View
        </button>
        <button
          onClick={() => onSwitch('trainer')}
          className={`px-3 py-1.5 text-[11px] font-semibold transition-all duration-150 font-body tracking-wide ${
            view === 'trainer'
              ? 'bg-brand text-black'
              : 'text-[#888] hover:text-white'
          }`}
        >
          Trainer
        </button>
      </div>
    </nav>
  );
}
