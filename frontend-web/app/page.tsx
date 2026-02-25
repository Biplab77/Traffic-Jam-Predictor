'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import TrafficBadge from '@/components/NepaliCalendar/TrafficBadge';
import { getCurrentBSYearMonth, TRAFFIC_CONFIG } from '@/lib/nepaliUtils';
import { TrafficLabel } from '@/types';

// Leaflet must be loaded client-side only
const TrafficMap = dynamic(() => import('@/components/TrafficMap/TrafficMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[420px] rounded-2xl bg-gray-100 animate-pulse flex items-center justify-center">
      <p className="text-gray-400 text-sm">Loading map...</p>
    </div>
  ),
});

const CalendarGrid = dynamic(() => import('@/components/NepaliCalendar/CalendarGrid'), {
  ssr: false,
});

// ─── Mock today data (replace with real API call when backend is ready) ───────

const MOCK_TODAY = {
  bs_date: { year: 2081, month: 11, day: 13, month_name: 'Magh', weekday: 'Wednesday' },
  ad_date: new Date().toISOString().split('T')[0],
  prediction: { label: 'High' as TrafficLabel, congestion_score: 0.72, color: '#dc2626', date: '' },
  events: [
    {
      id: 1,
      name: 'Swasthani Brata Katha',
      name_nepali: 'स्वस्थानी व्रत कथा',
      severity: 'medium' as const,
      description: 'Month-long religious observance',
      ad_date: '',
      bs_year: 2081, bs_month: 11, bs_day: 13,
      affected_districts: ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
      affected_routes: [],
      peak_start_time: '06:00', peak_end_time: '09:00',
      is_recurring: true,
      category: { id: 1, name: 'Religious', category_type: 'religious' as const, base_impact_score: 4, color_code: '#f59e0b' },
    },
  ],
};

const QUICK_STATS = [
  { label: 'Events This Month', value: '8', icon: '📅', color: 'text-indigo-600' },
  { label: 'High Traffic Days', value: '12', icon: '🚗', color: 'text-red-500' },
  { label: 'Clear Days', value: '10', icon: '✅', color: 'text-green-600' },
  { label: 'Marriage Muhurats', value: '3', icon: '💍', color: 'text-pink-500' },
];

export default function HomePage() {
  const { year, month } = getCurrentBSYearMonth();
  const today = MOCK_TODAY;
  const tp = today.prediction;

  return (
    <main className="min-h-screen bg-slate-50">
      {/* ── Top Nav ── */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚦</span>
            <div>
              <h1 className="font-bold text-gray-900 text-lg leading-none">Nepal Traffic</h1>
              <p className="text-xs text-gray-400 leading-none">Nepali Calendar Predictor</p>
            </div>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className="px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg"
            >
              Home
            </Link>
            <Link
              href={`/calendar/${year}/${month}`}
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              Calendar
            </Link>
            <Link
              href="/events"
              className="px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              Events
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Hero: Today's Status ── */}
        <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700
          rounded-3xl p-6 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-white/60 text-sm font-medium uppercase tracking-widest mb-1">
                Today&apos;s Traffic Forecast
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold">
                {today.bs_date.day} {today.bs_date.month_name} {today.bs_date.year}
              </h2>
              <p className="text-white/60 text-sm mt-1">{today.ad_date} • {today.bs_date.weekday}</p>
            </div>

            {/* Congestion gauge */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-5 text-center min-w-[160px]">
              <p className="text-white/60 text-xs mb-2 uppercase tracking-wide">Congestion</p>
              <div className="relative w-24 h-24 mx-auto">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
                  <circle
                    cx="18" cy="18" r="15.9" fill="none"
                    stroke="white" strokeWidth="3"
                    strokeDasharray={`${tp.congestion_score * 100} 100`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold">{Math.round(tp.congestion_score * 100)}%</span>
                </div>
              </div>
              <p className="text-white font-semibold mt-2">{tp.label} Traffic</p>
            </div>
          </div>

          {/* Events today */}
          {today.events.length > 0 && (
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-white/60 text-xs mb-3 uppercase tracking-wide">Events Affecting Traffic Today</p>
              <div className="flex flex-wrap gap-2">
                {today.events.map((e) => (
                  <div key={e.id} className="bg-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
                    <span className="text-lg">🪔</span>
                    <div>
                      <p className="text-white font-semibold text-sm">{e.name}</p>
                      <p className="text-white/60 text-xs">{e.name_nepali}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Quick Stats ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {QUICK_STATS.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
              <span className="text-2xl">{stat.icon}</span>
              <p className={`text-2xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ── Main content: Calendar + Map ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Calendar - 3 cols */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-800 text-lg">Monthly Overview</h3>
              <Link
                href={`/calendar/${year}/${month}`}
                className="text-sm text-indigo-600 font-medium hover:underline"
              >
                Full Calendar →
              </Link>
            </div>
            <CalendarGrid useMock={true} />
          </div>

          {/* Sidebar - 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            {/* Traffic level guide */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h4 className="font-bold text-gray-800 mb-4">Traffic Level Guide</h4>
              <div className="space-y-3">
                {(Object.entries(TRAFFIC_CONFIG) as [TrafficLabel, typeof TRAFFIC_CONFIG[TrafficLabel]][]).map(
                  ([label, cfg]) => (
                    <div key={label} className="flex items-center gap-3">
                      <div
                        className="w-10 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: cfg.color }}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-700">{cfg.emoji} {label}</p>
                      </div>
                      <TrafficBadge label={label} size="xs" />
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Upcoming high-impact events */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h4 className="font-bold text-gray-800 mb-4">⚠️ High Impact Upcoming</h4>
              <div className="space-y-2">
                {[
                  { name: 'Maha Shivaratri', date: 'Falgun 5', severity: '🔴 High' },
                  { name: 'Holi', date: 'Falgun 17', severity: '🟡 Moderate' },
                  { name: 'Marriage Muhurat', date: 'Falgun 12', severity: '🟡 Moderate' },
                  { name: 'Ghode Jatra', date: 'Chaitra 7', severity: '🔴 High' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-semibold text-gray-700">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.date} BS</p>
                    </div>
                    <span className="text-xs text-gray-600">{item.severity}</span>
                  </div>
                ))}
              </div>
              <Link href="/events" className="block mt-3 text-center text-sm text-indigo-600 font-medium hover:underline">
                View all events →
              </Link>
            </div>
          </div>
        </div>

        {/* ── Traffic Map ── */}
        <div>
          <h3 className="font-bold text-gray-800 text-lg mb-3">🗺 Live Route Overview</h3>
          <TrafficMap />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>🚦 Nepal Traffic Predictor • Built with Next.js + Django</p>
          <p className="mt-1">Data sources: DoR Nepal, Festival calendars, Community reports</p>
        </div>
      </footer>
    </main>
  );
}