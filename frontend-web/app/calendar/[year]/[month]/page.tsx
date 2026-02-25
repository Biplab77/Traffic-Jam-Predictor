'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { getBSMonthName, prevBSMonth, nextBSMonth } from '@/lib/nepaliUtils';

const CalendarGrid = dynamic(() => import('@/components/NepaliCalendar/CalendarGrid'), {
  ssr: false,
  loading: () => (
    <div className="h-96 bg-white rounded-3xl animate-pulse border border-gray-100" />
  ),
});

interface PageProps {
  params: { year: string; month: string };
}

export default function CalendarPage({ params }: PageProps) {
  const year = parseInt(params.year, 10);
  const month = parseInt(params.month, 10);
  const prev = prevBSMonth(year, month);
  const next = nextBSMonth(year, month);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🚦</span>
            <span className="font-bold text-gray-900">Nepal Traffic</span>
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Home</Link>
            <Link href={`/calendar/${year}/${month}`}
              className="px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg">
              Calendar
            </Link>
            <Link href="/events" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">Events</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {getBSMonthName(month)} {year}
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {getBSMonthName(month, 'ne')} {year} • Bikram Sambat Calendar
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/calendar/${prev.year}/${prev.month}`}
              className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium
                text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
            >
              ← {getBSMonthName(prev.month)}
            </Link>
            <Link
              href={`/calendar/${next.year}/${next.month}`}
              className="px-4 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-sm font-medium
                text-indigo-600 hover:bg-indigo-100 transition-colors shadow-sm"
            >
              {getBSMonthName(next.month)} →
            </Link>
          </div>
        </div>

        {/* Calendar */}
        <CalendarGrid initialYear={year} initialMonth={month} useMock={true} />

        {/* Info cards below calendar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide mb-2">Calendar System</p>
            <p className="font-bold text-gray-800">Bikram Sambat (BS)</p>
            <p className="text-sm text-gray-500 mt-1">Nepal&apos;s official calendar, ~56 years ahead of Gregorian</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide mb-2">Color Guide</p>
            <div className="space-y-1.5">
              {[['🟢', 'Green', 'Low traffic'], ['🟡', 'Yellow', 'Moderate'], ['🔴', 'Red', 'High'], ['🟣', 'Purple', 'Severe']].map(
                ([emoji, color, desc]) => (
                  <p key={color} className="text-xs text-gray-600">
                    {emoji} <span className="font-medium">{color}</span> — {desc}
                  </p>
                )
              )}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide mb-2">How to read</p>
            <p className="text-sm text-gray-600">
              Each cell shows BS date + AD date. Background color indicates predicted traffic.
              Blue dots = events. Click any day with events for details.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}