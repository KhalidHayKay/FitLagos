import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

/** Floating toast notification */
export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="fixed top-[70px] left-1/2 -translate-x-1/2 z-[300] animate-[slideUp_0.3s_cubic-bezier(0.16,1,0.3,1)]">
      <div className="bg-green-500 text-white px-5 py-2.5 rounded-full text-[12px] font-semibold flex items-center gap-2 whitespace-nowrap shadow-[0_4px_20px_rgba(34,197,94,0.3)]">
        <CheckCircle size={14} />
        {message}
      </div>
    </div>
  );
}
