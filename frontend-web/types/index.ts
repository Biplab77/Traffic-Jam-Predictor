// ─── Traffic ────────────────────────────────────────────────────────────────

export type TrafficLabel = 'Low' | 'Moderate' | 'High' | 'Severe';

export interface TrafficPrediction {
  date: string;
  congestion_score: number; // 0.0 – 1.0
  label: TrafficLabel;
  color: string;
  day?: number;
}

// ─── Events ─────────────────────────────────────────────────────────────────

export type EventSeverity = 'low' | 'medium' | 'high' | 'critical';

export type EventCategoryType =
  | 'festival'
  | 'marriage'
  | 'public_holiday'
  | 'government'
  | 'sports'
  | 'political'
  | 'religious';

export interface EventCategory {
  id: number;
  name: string;
  category_type: EventCategoryType;
  base_impact_score: number;
  color_code: string;
}

export interface CalendarEvent {
  id: number;
  name: string;
  name_nepali: string;
  category: EventCategory;
  category__name?: string; // from DRF values()
  ad_date: string;
  bs_year: number;
  bs_month: number;
  bs_day: number;
  description: string;
  severity: EventSeverity;
  affected_districts: string[];
  affected_routes: string[];
  peak_start_time: string | null;
  peak_end_time: string | null;
  is_recurring: boolean;
}

// ─── Calendar ────────────────────────────────────────────────────────────────

export interface CalendarDay {
  bs_day: number;
  bs_month: number;
  bs_year: number;
  ad_date: string;
  weekday: string;
  is_holiday: boolean;
  events: CalendarEvent[];
  traffic_prediction: TrafficPrediction;
}

export interface CalendarMonthResponse {
  bs_year: number;
  bs_month: number;
  days: CalendarDay[];
}

// ─── BS Date ─────────────────────────────────────────────────────────────────

export interface BSDate {
  year: number;
  month: number;
  day: number;
  month_name: string;
  weekday: string;
}

export interface TodayResponse {
  ad_date: string;
  bs_date: BSDate;
  prediction: TrafficPrediction;
  events: CalendarEvent[];
}

// ─── Traffic Routes ───────────────────────────────────────────────────────────

export interface TrafficRoute {
  id: number;
  name: string;
  district: string;
  start_lat: number;
  start_lng: number;
  end_lat: number;
  end_lng: number;
  normal_travel_time_mins: number;
  congestion?: number;
}