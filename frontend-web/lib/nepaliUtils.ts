import { TrafficLabel } from '@/types';

// ─── Month & Weekday Names ────────────────────────────────────────────────────

export const BS_MONTHS_EN = [
  'Baishakh', 'Jestha', 'Ashadh', 'Shrawan',
  'Bhadra', 'Ashwin', 'Kartik', 'Mangsir',
  'Poush', 'Magh', 'Falgun', 'Chaitra',
];

export const BS_MONTHS_NE = [
  'बैशाख', 'जेठ', 'असार', 'साउन',
  'भदौ', 'असोज', 'कार्तिक', 'मंसिर',
  'पुष', 'माघ', 'फागुन', 'चैत',
];

export const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAYS_NE = ['आइत', 'सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि'];

// ─── Nepali Numeral Conversion ────────────────────────────────────────────────

const NEPALI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliNumeral(n: number): string {
  return String(n)
    .split('')
    .map((d) => NEPALI_DIGITS[parseInt(d)] ?? d)
    .join('');
}

// ─── Get BS Month Name ─────────────────────────────────────────────────────────

export function getBSMonthName(month: number, lang: 'en' | 'ne' = 'en'): string {
  const idx = month - 1;
  return lang === 'ne' ? BS_MONTHS_NE[idx] : BS_MONTHS_EN[idx];
}

// ─── Approximate current BS year/month from AD ────────────────────────────────
// (Exact conversion should come from the Django API)

export function approximateBSFromAD(adDate: Date): { year: number; month: number; day: number } {
  // BS is roughly 56 years and 8.5 months ahead of AD
  // This is approximate — always prefer the API response
  const adYear = adDate.getFullYear();
  const adMonth = adDate.getMonth() + 1;
  const adDay = adDate.getDate();

  let bsYear = adYear + 56;
  let bsMonth = adMonth + 8;
  const bsDay = adDay + 17;

  if (bsMonth > 12) {
    bsMonth -= 12;
    bsYear += 1;
  }

  return { year: bsYear, month: bsMonth, day: bsDay };
}

export function getCurrentBSYearMonth(): { year: number; month: number } {
  const bs = approximateBSFromAD(new Date());
  return { year: bs.year, month: bs.month };
}

// ─── Traffic Color Helpers ────────────────────────────────────────────────────

export const TRAFFIC_CONFIG: Record<
  TrafficLabel,
  { color: string; bg: string; border: string; text: string; emoji: string }
> = {
  Low: {
    color: '#16a34a',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    emoji: '🟢',
  },
  Moderate: {
    color: '#d97706',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    emoji: '🟡',
  },
  High: {
    color: '#dc2626',
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
    emoji: '🔴',
  },
  Severe: {
    color: '#7c3aed',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
    emoji: '🟣',
  },
};

export function getTrafficConfig(label: TrafficLabel) {
  return TRAFFIC_CONFIG[label] ?? TRAFFIC_CONFIG['Low'];
}

// ─── Severity Badge Styles ────────────────────────────────────────────────────

export const SEVERITY_STYLES = {
  low: 'bg-sky-100 text-sky-700 border-sky-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  critical: 'bg-red-100 text-red-700 border-red-200',
};

export const CATEGORY_ICONS: Record<string, string> = {
  festival: '🎉',
  marriage: '💍',
  public_holiday: '🏛️',
  government: '🏢',
  sports: '⚽',
  political: '📢',
  religious: '🪔',
};

// ─── Format AD Date ───────────────────────────────────────────────────────────

export function formatADDate(isoDate: string): string {
  const d = new Date(isoDate);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ─── Get prev/next BS month ───────────────────────────────────────────────────

export function prevBSMonth(year: number, month: number) {
  if (month === 1) return { year: year - 1, month: 12 };
  return { year, month: month - 1 };
}

export function nextBSMonth(year: number, month: number) {
  if (month === 12) return { year: year + 1, month: 1 };
  return { year, month: month + 1 };
}