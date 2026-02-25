'use client';

import { useState, useRef, useEffect } from 'react';
import { CalendarDay as CalendarDayType } from '@/types';
import { getTrafficConfig, formatADDate, SEVERITY_STYLES, CATEGORY_ICONS } from '@/lib/nepaliUtils';
import TrafficBadge from './TrafficBadge';

interface Props {
  dayData: CalendarDayType;
  isToday?: boolean;
}

export default function CalendarDay({ dayData, isToday = false }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { traffic_prediction: tp, events } = dayData;
  const cfg = tp ? getTrafficConfig(tp.label) : null;

  // Close popup on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  const hasEvents = events?.length > 0;
  const adDateFormatted = formatADDate(dayData.ad_date);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => hasEvents && setOpen(!open)}
        className={`
          w-full aspect-square flex flex-col items-start justify-between
          p-1.5 sm:p-2 rounded-xl border transition-all duration-150 text-left
          ${cfg ? cfg.bg : 'bg-gray-50'}
          ${cfg ? cfg.border : 'border-gray-100'}
          ${dayData.is_holiday ? 'ring-1 ring-red-300' : ''}
          ${isToday ? 'ring-2 ring-offset-1 ring-indigo-500' : ''}
          ${hasEvents ? 'cursor-pointer hover:shadow-md hover:scale-[1.03]' : 'cursor-default'}
        `}
      >
        {/* Top row: BS day + AD date */}
        <div className="w-full flex items-start justify-between">
          <span
            className={`
              text-sm sm:text-base font-bold leading-none
              ${dayData.is_holiday ? 'text-red-500' : 'text-gray-800'}
              ${isToday ? 'text-indigo-700' : ''}
            `}
          >
            {dayData.bs_day}
          </span>
          <span className="text-[9px] sm:text-[10px] text-gray-400 leading-none mt-0.5">
            {adDateFormatted}
          </span>
        </div>

        {/* Bottom row: traffic indicator + event dots */}
        <div className="w-full">
          {tp && (
            <div className="flex items-center gap-1 mb-1">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: tp.color }}
              />
              <span className="text-[9px] font-medium text-gray-500 hidden sm:block">
                {tp.label}
              </span>
            </div>
          )}
          {hasEvents && (
            <div className="flex flex-wrap gap-0.5">
              {events.slice(0, 3).map((e, i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                  title={e.name}
                />
              ))}
              {events.length > 3 && (
                <span className="text-[8px] text-gray-400">+{events.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </button>

      {/* ── Event Popup ── */}
      {open && hasEvents && (
        <div
          className="
            absolute z-50 top-full mt-2 left-1/2 -translate-x-1/2
            w-64 bg-white rounded-2xl shadow-2xl border border-gray-100
            p-4 text-left
          "
          style={{ animation: 'fadeInUp 0.15s ease-out' }}
        >
          {/* Date header */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-bold text-gray-800 text-sm">
                {dayData.bs_day} {/* month name comes from parent */}
              </p>
              <p className="text-[11px] text-gray-400">{adDateFormatted}</p>
            </div>
            {tp && <TrafficBadge label={tp.label} score={tp.congestion_score} size="xs" showScore />}
          </div>

          {/* Events list */}
          <div className="space-y-2">
            {events.map((e, i) => {
              const icon = CATEGORY_ICONS[e.category?.category_type ?? 'festival'] ?? '📅';
              return (
                <div
                  key={i}
                  className="flex items-start gap-2 p-2 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <span className="text-lg leading-none mt-0.5">{icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-xs truncate">{e.name}</p>
                    {e.name_nepali && (
                      <p className="text-[11px] text-gray-500">{e.name_nepali}</p>
                    )}
                    <div className="flex items-center gap-1 mt-1">
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded-full border font-semibold ${
                          SEVERITY_STYLES[e.severity]
                        }`}
                      >
                        {e.severity.toUpperCase()}
                      </span>
                      {e.peak_start_time && (
                        <span className="text-[9px] text-gray-400">
                          {e.peak_start_time} – {e.peak_end_time}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Traffic bar */}
          {tp && (
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-[10px] text-gray-500 mb-1">
                Predicted Traffic Congestion
              </p>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${tp.congestion_score * 100}%`,
                    backgroundColor: tp.color,
                  }}
                />
              </div>
              <p className="text-[10px] text-right text-gray-400 mt-0.5">
                {Math.round(tp.congestion_score * 100)}% congestion
              </p>
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(6px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}