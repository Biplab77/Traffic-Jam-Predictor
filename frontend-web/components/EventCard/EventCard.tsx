'use client';

import { CalendarEvent } from '@/types';
import { SEVERITY_STYLES, CATEGORY_ICONS } from '@/lib/nepaliUtils';

interface EventCardProps {
  event: CalendarEvent;
  compact?: boolean;
}

const SEVERITY_LABELS = {
  low: 'Low Impact',
  medium: 'Medium Impact',
  high: 'High Impact',
  critical: 'City-wide Impact',
};

const CATEGORY_BG: Record<string, string> = {
  festival: 'from-orange-50 to-amber-50 border-amber-200',
  marriage: 'from-pink-50 to-rose-50 border-rose-200',
  public_holiday: 'from-blue-50 to-sky-50 border-sky-200',
  government: 'from-slate-50 to-gray-50 border-gray-200',
  sports: 'from-green-50 to-emerald-50 border-emerald-200',
  political: 'from-red-50 to-orange-50 border-orange-200',
  religious: 'from-yellow-50 to-amber-50 border-amber-200',
};

export default function EventCard({ event, compact = false }: EventCardProps) {
  const icon = CATEGORY_ICONS[event.category?.category_type ?? 'festival'] ?? '📅';
  const bgGradient = CATEGORY_BG[event.category?.category_type ?? 'festival'];
  const severityStyle = SEVERITY_STYLES[event.severity];

  if (compact) {
    return (
      <div className={`flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r ${bgGradient} border`}>
        <span className="text-xl flex-shrink-0">{icon}</span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-800 text-sm truncate">{event.name}</p>
          {event.name_nepali && (
            <p className="text-xs text-gray-500">{event.name_nepali}</p>
          )}
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold flex-shrink-0 ${severityStyle}`}>
          {event.severity.toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl bg-gradient-to-br ${bgGradient} border p-5 hover:shadow-md transition-shadow`}>
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-800 text-base leading-tight">{event.name}</h3>
          {event.name_nepali && (
            <p className="text-gray-500 text-sm mt-0.5">{event.name_nepali}</p>
          )}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span className={`text-[11px] px-2 py-0.5 rounded-full border font-semibold ${severityStyle}`}>
              {SEVERITY_LABELS[event.severity]}
            </span>
            {event.category?.name && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/80 border border-gray-200 text-gray-600">
                {event.category.name}
              </span>
            )}
            {event.is_recurring && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600">
                Annual
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      {event.description && (
        <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-2">
          {event.description}
        </p>
      )}

      {/* Details grid */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {/* Date */}
        <div className="bg-white/70 rounded-xl p-3">
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-1">
            Date
          </p>
          <p className="text-sm font-semibold text-gray-700">
            {event.bs_day}/{event.bs_month}/{event.bs_year} BS
          </p>
          <p className="text-xs text-gray-400">{event.ad_date}</p>
        </div>

        {/* Time */}
        {event.peak_start_time && (
          <div className="bg-white/70 rounded-xl p-3">
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-1">
              Peak Hours
            </p>
            <p className="text-sm font-semibold text-gray-700">
              {event.peak_start_time} – {event.peak_end_time}
            </p>
          </div>
        )}

        {/* Affected districts */}
        {event.affected_districts?.length > 0 && (
          <div className="bg-white/70 rounded-xl p-3 col-span-2">
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-1.5">
              Affected Districts
            </p>
            <div className="flex flex-wrap gap-1">
              {event.affected_districts.map((d) => (
                <span
                  key={d}
                  className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded-lg"
                >
                  📍 {d}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}