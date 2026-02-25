'use client';

import { useState } from 'react';
import Link from 'next/link';
import EventCard from '@/components/EventCard/EventCard';
import { CalendarEvent } from '@/types';

// ─── Mock data — replace with API call ───────────────────────────────────────

const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: 1, name: 'Dashain', name_nepali: 'दशैं',
    severity: 'critical', description: "Nepal's biggest festival. Mass migration, heavy traffic city-wide.",
    ad_date: '2025-10-02', bs_year: 2082, bs_month: 6, bs_day: 1,
    affected_districts: ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Kavre'],
    affected_routes: ['Ring Road', 'Prithvi Highway'],
    peak_start_time: '07:00', peak_end_time: '21:00', is_recurring: true,
    category: { id: 1, name: 'Festival', category_type: 'festival', base_impact_score: 9.5, color_code: '#ef4444' },
  },
  {
    id: 2, name: 'Tihar', name_nepali: 'तिहार',
    severity: 'critical', description: 'Festival of lights. Streets close for Deusi Bhailo, heavy vehicle restrictions.',
    ad_date: '2025-10-20', bs_year: 2082, bs_month: 7, bs_day: 3,
    affected_districts: ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
    affected_routes: ['Durbar Marg', 'New Road'],
    peak_start_time: '17:00', peak_end_time: '23:00', is_recurring: true,
    category: { id: 1, name: 'Festival', category_type: 'festival', base_impact_score: 9, color_code: '#ef4444' },
  },
  {
    id: 3, name: 'Teej', name_nepali: 'तीज',
    severity: 'high', description: 'Women flock to Pashupatinath. Severe congestion in Gaushala area.',
    ad_date: '2025-08-20', bs_year: 2082, bs_month: 5, bs_day: 3,
    affected_districts: ['Kathmandu'],
    affected_routes: ['Gaushala–Chabahil', 'Baudha Road'],
    peak_start_time: '05:00', peak_end_time: '12:00', is_recurring: true,
    category: { id: 2, name: 'Religious', category_type: 'religious', base_impact_score: 7, color_code: '#f59e0b' },
  },
  {
    id: 4, name: 'Marriage Muhurat', name_nepali: 'विवाह मुहूर्त',
    severity: 'medium', description: 'Multiple auspicious wedding dates. Wedding processions block main roads.',
    ad_date: '2025-02-20', bs_year: 2081, bs_month: 11, bs_day: 8,
    affected_districts: ['Kathmandu', 'Lalitpur'],
    affected_routes: ['Various residential areas'],
    peak_start_time: '08:00', peak_end_time: '14:00', is_recurring: false,
    category: { id: 3, name: 'Marriage', category_type: 'marriage', base_impact_score: 5, color_code: '#ec4899' },
  },
  {
    id: 5, name: 'Ghode Jatra', name_nepali: 'घोडे जात्रा',
    severity: 'high', description: 'Horse racing in Tundikhel. Entire central Kathmandu route blocked.',
    ad_date: '2025-03-27', bs_year: 2081, bs_month: 12, bs_day: 14,
    affected_districts: ['Kathmandu'],
    affected_routes: ['Tundikhel', 'Rani Pokhari', 'Sundhara'],
    peak_start_time: '09:00', peak_end_time: '17:00', is_recurring: true,
    category: { id: 4, name: 'Cultural', category_type: 'festival', base_impact_score: 8, color_code: '#8b5cf6' },
  },
  {
    id: 6, name: 'Maha Shivaratri', name_nepali: 'महा शिवरात्री',
    severity: 'high', description: 'Pilgrims from India and all over Nepal. Pashupatinath area severely congested.',
    ad_date: '2025-02-26', bs_year: 2081, bs_month: 11, bs_day: 14,
    affected_districts: ['Kathmandu'],
    affected_routes: ['Gaushala', 'Chabahil', 'Baudha'],
    peak_start_time: '04:00', peak_end_time: '22:00', is_recurring: true,
    category: { id: 2, name: 'Religious', category_type: 'religious', base_impact_score: 8.5, color_code: '#f59e0b' },
  },
];

const CATEGORY_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'festival', label: '🎉 Festival' },
  { value: 'marriage', label: '💍 Marriage' },
  { value: 'religious', label: '🪔 Religious' },
  { value: 'public_holiday', label: '🏛️ Public Holiday' },
  { value: 'political', label: '📢 Political' },
  { value: 'sports', label: '⚽ Sports' },
];

const SEVERITY_OPTIONS = [
  { value: 'all', label: 'All Severity' },
  { value: 'critical', label: '🟣 Critical' },
  { value: 'high', label: '🔴 High' },
  { value: 'medium', label: '🟡 Medium' },
  { value: 'low', label: '🟢 Low' },
];

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [severity, setSeverity] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = MOCK_EVENTS.filter((e) => {
    const matchSearch =
      search === '' ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.name_nepali.includes(search);
    const matchCat = category === 'all' || e.category.category_type === category;
    const matchSev = severity === 'all' || e.severity === severity;
    return matchSearch && matchCat && matchSev;
  });

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🚦</span>
            <span className="font-bold text-gray-900">Nepal Traffic</span>
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Home</Link>
            <Link href="/calendar/2081/11" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Calendar</Link>
            <Link href="/events" className="px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg">Events</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-6 text-white shadow-lg">
          <h1 className="text-3xl font-bold">Nepal Events & Festivals</h1>
          <p className="text-white/70 mt-1">All events that affect Kathmandu Valley traffic</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
              <p className="text-2xl font-bold">{MOCK_EVENTS.length}</p>
              <p className="text-white/70 text-xs">Total Events</p>
            </div>
            <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
              <p className="text-2xl font-bold">{MOCK_EVENTS.filter(e => e.severity === 'critical').length}</p>
              <p className="text-white/70 text-xs">Critical Impact</p>
            </div>
            <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
              <p className="text-2xl font-bold">{MOCK_EVENTS.filter(e => e.is_recurring).length}</p>
              <p className="text-white/70 text-xs">Annual Events</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search events... (English or नेपाली)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
              />
            </div>

            {/* Category filter */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white
                focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {CATEGORY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            {/* Severity filter */}
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white
                focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {SEVERITY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>

            {/* View toggle */}
            <div className="flex rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setView('grid')}
                className={`px-3 py-2 text-sm ${view === 'grid' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                ⊞ Grid
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-3 py-2 text-sm ${view === 'list' ? 'bg-indigo-50 text-indigo-600 font-semibold' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                ☰ List
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-700">{filtered.length}</span> event{filtered.length !== 1 ? 's' : ''}
          {search && ` for "${search}"`}
        </p>

        {/* Events */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
            <p className="text-5xl mb-4">🔍</p>
            <p className="font-semibold text-gray-700">No events found</p>
            <p className="text-sm text-gray-400 mt-1">Try adjusting your filters</p>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} compact />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}