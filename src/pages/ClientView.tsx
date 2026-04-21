import React, { useState } from 'react';
import { SESSIONS, FILTERS, FilterType, Session } from '../data';
import { SessionCard } from '../components/SessionCard';

const SELLING_POINTS = [
	'Book & pay 24/7 without DMs',
	'WhatsApp reminders auto-sent',
	'Zero double-bookings',
	'Saves 10+ hrs/week on admin',
	'Built for Lagos fitness trainers',
];

interface ClientViewProps {
	onBook: (session: Session) => void;
}

/** The main client-facing booking page */
export function ClientView({ onBook }: ClientViewProps) {
	const [filter, setFilter] = useState<FilterType>('All');

	const filteredSessions =
		filter === 'All' ? SESSIONS : SESSIONS.filter((s) => s.tag === filter);

	return (
		<div>
			{/* ── Hero ──────────────────────────────────────────────── */}
			<section className='relative bg-gradient-to-br from-black to-[#111827] px-4 pt-7 pb-6 border-b border-[#2A2A2A] overflow-hidden'>
				{/* Decorative glow */}
				<div className='absolute -top-10 -right-10 w-48 h-48 bg-brand opacity-[0.05] rounded-full pointer-events-none' />

				{/* Live badge */}
				<div className='inline-flex items-center gap-1.5 bg-brand/10 border border-brand/25 rounded-full px-2.5 py-1 text-[10px] font-bold text-brand tracking-widest mb-3'>
					<span className='w-1.5 h-1.5 bg-brand rounded-full animate-pulse-dot' />
					LIVE BOOKING
				</div>

				<h1 className='font-display font-extrabold text-[22px] leading-[1.15] tracking-tight mb-2'>
					Book Your Training Session —{' '}
					<span className='text-brand'>Coach Dami, Lagos</span>
				</h1>
				<p className='text-[12px] text-[#888] mb-4 leading-relaxed'>
					Instant booking • Secure payment • No more WhatsApp chaos
				</p>

				{/* Location pills */}
				<div className='flex gap-2 flex-wrap'>
					{['Lekki', 'Ikeja', 'Victoria Island', 'Surulere', 'Ikoyi'].map((loc) => (
						<span
							key={loc}
							className='text-[10px] px-2 py-1 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] text-[#aaa] font-medium'
						>
							{loc}
						</span>
					))}
				</div>
			</section>

			{/* ── Selling points strip ───────────────────────────────── */}
			<div className='bg-[#1A1A1A] border-b border-[#2A2A2A] px-4 py-3 flex gap-5 overflow-x-auto scrollbar-hide'>
				{SELLING_POINTS.map((pt) => (
					<div
						key={pt}
						className='flex items-center gap-1.5 text-[10px] text-[#aaa] font-medium whitespace-nowrap shrink-0'
					>
						<span className='w-1.5 h-1.5 rounded-full bg-brand shrink-0' />
						{pt}
					</div>
				))}
			</div>

			{/* ── Filter chips ───────────────────────────────────────── */}
			<div className='flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide border-b border-[#2A2A2A]'>
				{FILTERS.map((f) => (
					<button
						key={f}
						onClick={() => setFilter(f)}
						className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-all duration-150 font-body ${
							filter === f
								? 'bg-brand text-black border-brand'
								: 'border-[#2A2A2A] text-[#888] hover:text-white hover:border-[#444]'
						}`}
					>
						{f}
					</button>
				))}
			</div>

			{/* ── Session list ───────────────────────────────────────── */}
			<div className='px-4 pt-4 pb-6'>
				<p className='text-[11px] font-semibold text-[#888] tracking-[0.08em] uppercase mb-3'>
					Available This Week
				</p>
				{filteredSessions.length === 0 ? (
					<div className='text-center py-10 text-[#555] text-[13px]'>
						No sessions available for this filter
					</div>
				) : (
					filteredSessions.map((session) => (
						<SessionCard key={session.id} session={session} onBook={onBook} />
					))
				)}
			</div>

			{/* ── Footer ─────────────────────────────────────────────── */}
			<footer className='px-4 py-5 border-t border-[#2A2A2A] text-center'>
				<p className='text-[11px] text-[#555] mb-3'>
					Demo by{' '}
					<a className='underline' href='https://alamutukhalid.netlify.app'>
						Alamutu Khalid
					</a>
				</p>
				<a
					href='https://wa.me/2348100000000'
					target='_blank'
					rel='noopener noreferrer'
					className='inline-flex items-center gap-2 bg-green-500/10 border border-green-500/25 rounded-full px-4 py-2 text-[11px] text-green-400 font-semibold hover:bg-green-500/20 transition-colors'
				>
					{/* WhatsApp SVG icon */}
					<svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor'>
						<path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z' />
						<path d='M12.05 2C6.495 2 2 6.485 2 12.03c0 1.867.484 3.619 1.333 5.142L2 22l4.948-1.297A10.03 10.03 0 0012.05 22C17.605 22 22 17.515 22 11.97 22 6.485 17.605 2 12.05 2zm0 18.247a8.227 8.227 0 01-4.194-1.148l-.301-.178-3.12.819.832-3.04-.196-.312a8.22 8.22 0 01-1.26-4.388c0-4.552 3.71-8.257 8.27-8.257 4.559 0 8.27 3.705 8.27 8.257 0 4.553-3.711 8.247-8.27 8.247z' />
					</svg>
					Chat on WhatsApp
				</a>
			</footer>
		</div>
	);
}
