import React, { useState, useEffect } from 'react';
import { X, CreditCard, Building2, CheckCircle, MessageCircle } from 'lucide-react';
import { Session, Booking, fmt } from '../data';

interface BookingModalProps {
  session: Session;
  onClose: () => void;
  onConfirm: (booking: Omit<Booking, 'id' | 'bookedAt'>) => void;
}

type Step = 'form' | 'success';

/** Full-screen slide-up booking modal */
export function BookingModal({ session, onClose, onConfirm }: BookingModalProps) {
  const [step, setStep] = useState<Step>('form');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [payMethod, setPayMethod] = useState<'paystack' | 'transfer'>('paystack');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const validate = () => {
    const errs: { name?: string; phone?: string } = {};
    if (!name.trim()) errs.name = 'Please enter your full name';
    if (!phone.trim()) errs.phone = 'Please enter your phone number';
    else if (!/^0[789]\d{9}$/.test(phone.replace(/\s/g, '')))
      errs.phone = 'Enter a valid Nigerian phone number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleConfirm = () => {
    if (!validate()) return;
    onConfirm({
      client: name.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      note: note.trim() || undefined,
      type: session.type,
      time: session.time,
      location: session.location,
      price: session.price,
      status: 'upcoming',
      payMethod,
    });
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 bg-black/85 z-50 flex items-end justify-center animate-[fadeIn_0.2s_ease-out]"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-[#111] rounded-t-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-[slideUp_0.25s_cubic-bezier(0.16,1,0.3,1)]">
        {/* Handle bar */}
        <div className="w-9 h-[3px] bg-[#2A2A2A] rounded-full mx-auto mt-3" />

        {step === 'form' ? (
          <>
            {/* Modal header */}
            <div className="flex items-start justify-between p-5 border-b border-[#2A2A2A]">
              <div>
                <h2 className="font-display font-bold text-[17px]">Book Session</h2>
                <p className="text-[11px] text-[#888] mt-0.5">
                  {session.type} • {session.time}
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-[#555] hover:text-white p-1 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5">
              {/* Session summary */}
              <div className="bg-[#1A1A1A] rounded-xl p-3.5 border border-[#2A2A2A] mb-5">
                <div className="grid grid-cols-2 gap-y-1 text-[11px] mb-2">
                  <span className="text-[#888]">Session</span>
                  <span className="font-medium text-right">{session.type}</span>
                  <span className="text-[#888]">When</span>
                  <span className="font-medium text-right">{session.time}</span>
                  <span className="text-[#888]">Duration</span>
                  <span className="font-medium text-right">{session.duration}</span>
                  <span className="text-[#888]">Location</span>
                  <span className="font-medium text-right">{session.location}</span>
                </div>
                <div className="font-display font-extrabold text-[20px] text-brand">
                  {fmt(session.price)}
                </div>
              </div>

              {/* Form fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold text-[#888] tracking-wider uppercase mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setErrors(p => ({ ...p, name: undefined })); }}
                    placeholder="e.g. Funke Adeyemi"
                    className={`w-full bg-[#1A1A1A] border rounded-xl px-3.5 py-2.5 text-[13px] text-white placeholder-[#444] outline-none transition-colors ${
                      errors.name ? 'border-red-500/60' : 'border-[#2A2A2A] focus:border-brand/40'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-400 text-[11px] mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#888] tracking-wider uppercase mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => { setPhone(e.target.value); setErrors(p => ({ ...p, phone: undefined })); }}
                    placeholder="e.g. 08031234567"
                    className={`w-full bg-[#1A1A1A] border rounded-xl px-3.5 py-2.5 text-[13px] text-white placeholder-[#444] outline-none transition-colors ${
                      errors.phone ? 'border-red-500/60' : 'border-[#2A2A2A] focus:border-brand/40'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-[11px] mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#888] tracking-wider uppercase mb-1.5">
                    Email <span className="text-[#555] normal-case font-normal">(optional)</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3.5 py-2.5 text-[13px] text-white placeholder-[#444] outline-none focus:border-brand/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#888] tracking-wider uppercase mb-1.5">
                    Note to Trainer <span className="text-[#555] normal-case font-normal">(optional)</span>
                  </label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    placeholder="Any injuries, goals, or questions..."
                    className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3.5 py-2.5 text-[13px] text-white placeholder-[#444] outline-none focus:border-brand/40 transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Payment method */}
              <div className="border-t border-[#2A2A2A] mt-5 pt-5">
                <p className="text-[12px] font-semibold text-[#888] mb-3">Payment Method</p>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button
                    onClick={() => setPayMethod('paystack')}
                    className={`border rounded-xl p-3 text-center transition-all duration-150 ${
                      payMethod === 'paystack'
                        ? 'border-brand/60 bg-brand/6'
                        : 'border-[#2A2A2A] hover:border-[#444]'
                    }`}
                  >
                    <CreditCard
                      size={20}
                      className={`mx-auto mb-1.5 ${payMethod === 'paystack' ? 'text-brand' : 'text-[#555]'}`}
                    />
                    <div className={`text-[10px] font-semibold ${payMethod === 'paystack' ? 'text-brand' : 'text-[#888]'}`}>
                      Pay with Paystack
                    </div>
                  </button>

                  <button
                    onClick={() => setPayMethod('transfer')}
                    className={`border rounded-xl p-3 text-center transition-all duration-150 ${
                      payMethod === 'transfer'
                        ? 'border-brand/60 bg-brand/6'
                        : 'border-[#2A2A2A] hover:border-[#444]'
                    }`}
                  >
                    <Building2
                      size={20}
                      className={`mx-auto mb-1.5 ${payMethod === 'transfer' ? 'text-brand' : 'text-[#555]'}`}
                    />
                    <div className={`text-[10px] font-semibold ${payMethod === 'transfer' ? 'text-brand' : 'text-[#888]'}`}>
                      Bank Transfer
                    </div>
                  </button>
                </div>

                <button
                  onClick={handleConfirm}
                  className="w-full bg-brand text-black rounded-2xl py-4 text-[13px] font-bold tracking-wide hover:bg-brand-dark active:scale-[0.99] transition-all duration-150"
                >
                  Confirm & Pay {fmt(session.price)}
                </button>
                <button
                  onClick={onClose}
                  className="w-full text-[11px] text-[#555] py-3 hover:text-[#888] transition-colors mt-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        ) : (
          /* ─── Success Screen ─────────────────────────────────────── */
          <div className="p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-green-500/15 border-2 border-green-500 flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={28} className="text-green-400" />
            </div>

            <h2 className="font-display font-extrabold text-[20px] mb-2">You're Booked!</h2>
            <p className="text-[12px] text-[#888] mb-5 leading-relaxed">
              Your session is confirmed.<br />Please arrive 10 minutes early.
            </p>

            {/* Booking detail card */}
            <div className="bg-[#1A1A1A] rounded-xl p-4 text-left border border-[#2A2A2A] mb-4">
              {[
                { label: 'Session', value: session.type },
                { label: 'When', value: session.time },
                { label: 'Where', value: session.location },
                { label: 'Trainer', value: session.trainer },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between py-2 text-[12px] border-b border-[#2A2A2A] last:border-0"
                >
                  <span className="text-[#888]">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
              <div className="flex justify-between py-2 text-[12px]">
                <span className="text-[#888]">Amount Paid</span>
                <span className="font-display font-bold text-brand">{fmt(session.price)}</span>
              </div>
            </div>

            {/* WhatsApp reminder notice */}
            <div className="bg-green-500/8 border border-green-500/20 rounded-xl p-3 flex gap-2.5 items-start text-left mb-5">
              <MessageCircle size={16} className="text-green-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-green-300 leading-relaxed">
                You'll receive a <strong>WhatsApp reminder</strong> 2 hours before your session. Save Coach Dami's number now!
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-[#1A1A1A] border border-[#2A2A2A] text-white rounded-2xl py-3.5 text-[13px] font-semibold hover:border-[#444] transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
