'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import CalendarDay from './CalendarDay';
import TrafficBadge from '@/components/NepaliCalendar/TrafficBadge';
import { fetchCalendarMonth, getMockCalendarMonth } from '@/lib/api';
import {
  getBSMonthName,
  WEEKDAYS_EN,
  prevBSMonth,
  nextBSMonth,
  getCurrentBSYearMonth,
  TRAFFIC_CONFIG,
} from '@/lib/nepaliUtils';
import { TrafficLabel } from '@/types';

interface Props {
  initialYear?: number;
  initialMonth?: number;
  useMock?: boolean; // set true during development before backend is ready
}

export default function CalendarGrid({ initialYear, initialMonth, useMock = true }: Props) {
  const defaults = getCurrentBSYearMonth();
  const [year, setYear] = useState(initialYear ?? defaults.year);
  const [month, setMonth] = useState(initialMonth ?? defaults.month);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['calendar', year, month],
    queryFn: async () => {
      if (useMock) return getMockCalendarMonth(year, month);
      return fetchCalendarMonth(year, month);
    },
    staleTime: 5 * 60 * 1000,
  });

  function goToPrev() {
    const p = prevBSMonth(year, month);
    setYear(p.year);
    setMonth(p.month);
  }

  function goToNext() {
    const n = nextBSMonth(year, month);
    setYear(n.year);
    setMonth(n.month);
  }

  // Calculate what weekday the first day falls on
  const firstDayWeekday =
    data?.days?.[0]?.ad_date
      ? new Date(data.days[0].ad_date).getDay()
      : 0;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* ── Header ── */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 text-white">
        <div className="flex items-center justify-between">
          <button
            onClick={goToPrev}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30
              flex items-center justify-center transition-all hover:scale-105"
            aria-label="Previous month"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight">
              {getBSMonthName(month)} {year}
            </h2>
            <p className="text-white/70 text-sm mt-0.5">
              {getBSMonthName(month, 'ne')} {year} • Bikram Sambat
            </p>
          </div>

          <button
            onClick={goToNext}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30
              flex items-center justify-center transition-all hover:scale-105"
            aria-label="Next month"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* ── Traffic Legend ── */}
        <div className="flex items-center gap-3 mt-4 flex-wrap justify-center">
          {(Object.entries(TRAFFIC_CONFIG) as [TrafficLabel, typeof TRAFFIC_CONFIG[TrafficLabel]][]).map(
            ([label, cfg]) => (
              <div key={label} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: cfg.color }}
                />
                <span className="text-xs text-white/80">{label}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* ── Weekday Headers ── */}
      <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-100">
        {WEEKDAYS_EN.map((day, i) => (
          <div
            key={day}
            className={`text-center text-xs font-semibold py-3 
              ${i === 0 ? 'text-red-500' : 'text-gray-500'}`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* ── Calendar Grid ── */}
      <div className="p-3 sm:p-4">
        {isLoading && (
          <div className="h-64 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-gray-400">Loading calendar...</p>
            </div>
          </div>
        )}

        {isError && (
          <div className="h-64 flex items-center justify-center text-center">
            <div>
              <p className="text-red-500 font-semibold">Failed to load calendar</p>
              <p className="text-sm text-gray-400 mt-1">Please check your API connection</p>
            </div>
          </div>
        )}

        {data && (
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {/* Empty cells before first day */}
            {Array.from({ length: firstDayWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square" />
            ))}

            {/* Day cells */}
            {data.days.map((day) => (
              <CalendarDay
                key={day.bs_day}
                dayData={day}
                isToday={day.ad_date === today}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Footer: month summary ── */}
      {data && (
        <div className="px-4 pb-4">
          <div className="bg-gray-50 rounded-2xl p-3 flex flex-wrap gap-3 justify-between">
            <div className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">
                {data.days.filter((d) => d.events.length > 0).length}
              </span>{' '}
              event days this month
            </div>
            <div className="flex gap-2 flex-wrap">
              {(['Severe', 'High', 'Moderate', 'Low'] as TrafficLabel[]).map((label) => {
                const count = data.days.filter(
                  (d) => d.traffic_prediction?.label === label
                ).length;
                if (count === 0) return null;
                return (
                  <div key={label} className="flex items-center gap-1 text-xs text-gray-500">
                    <TrafficBadge label={label} size="xs" showDot />
                    <span>{count}d</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}