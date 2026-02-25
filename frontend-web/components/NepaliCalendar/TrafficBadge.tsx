'use client';

import { TrafficLabel } from '@/types';
import { getTrafficConfig } from '@/lib/nepaliUtils';

interface TrafficBadgeProps {
  label: TrafficLabel;
  score?: number;
  size?: 'xs' | 'sm' | 'md';
  showScore?: boolean;
  showDot?: boolean;
}

export default function TrafficBadge({
  label,
  score,
  size = 'sm',
  showScore = false,
  showDot = true,
}: TrafficBadgeProps) {
  const cfg = getTrafficConfig(label);

  const sizeClasses = {
    xs: 'text-[10px] px-1.5 py-0.5 gap-1',
    sm: 'text-xs px-2 py-1 gap-1.5',
    md: 'text-sm px-3 py-1.5 gap-2',
  };

  const dotSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
  };

  return (
    <span
      className={`
        inline-flex items-center rounded-full font-semibold border
        ${cfg.bg} ${cfg.text} ${cfg.border}
        ${sizeClasses[size]}
      `}
    >
      {showDot && (
        <span
          className={`${dotSizes[size]} rounded-full flex-shrink-0`}
          style={{ backgroundColor: cfg.color }}
        />
      )}
      {label}
      {showScore && score !== undefined && (
        <span className="opacity-60">({Math.round(score * 100)}%)</span>
      )}
    </span>
  );
}