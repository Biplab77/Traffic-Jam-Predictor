import axios from 'axios';
import type { CalendarMonthResponse, TodayResponse, CalendarEvent } from '@/types/';

// ─── Axios Instance ───────────────────────────────────────────────────────────

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// ─── Request Interceptor (attach JWT if present) ──────────────────────────────

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// ─── Response Interceptor (handle 401) ───────────────────────────────────────

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('access_token');
      }
    }
    return Promise.reject(error);
  }
);

// ─── Calendar Endpoints ───────────────────────────────────────────────────────

/**
 * Fetch all calendar days for a BS year/month with events + traffic predictions
 */
export async function fetchCalendarMonth(
  bsYear: number,
  bsMonth: number
): Promise<CalendarMonthResponse> {
  const { data } = await api.get<CalendarMonthResponse>(
    `/api/calendar/${bsYear}/${bsMonth}/`
  );
  return data;
}

// ─── Traffic Endpoints ────────────────────────────────────────────────────────

/**
 * Fetch today's BS date, events, and traffic prediction
 */
export async function fetchToday(): Promise<TodayResponse> {
  const { data } = await api.get<TodayResponse>('/api/traffic/today/');
  return data;
}

/**
 * Fetch traffic prediction for a specific AD date and route
 */
export async function fetchTrafficPrediction(adDate: string, routeId = 1) {
  const { data } = await api.get('/api/traffic/predict/', {
    params: { date: adDate, route_id: routeId },
  });
  return data;
}

// ─── Events Endpoints ─────────────────────────────────────────────────────────

/**
 * Fetch paginated list of all events
 */
export async function fetchEvents(params?: {
  page?: number;
  category?: string;
  severity?: string;
  search?: string;
}): Promise<{ results: CalendarEvent[]; count: number }> {
  const { data } = await api.get('/api/events/', { params });
  return data;
}

/**
 * Fetch events for a specific AD date
 */
export async function fetchEventsByDate(adDate: string): Promise<CalendarEvent[]> {
  const { data } = await api.get('/api/events/', {
    params: { date: adDate },
  });
  return data.results ?? data;
}

/**
 * Fetch single event detail
 */
export async function fetchEventDetail(id: number): Promise<CalendarEvent> {
  const { data } = await api.get<CalendarEvent>(`/api/events/${id}/`);
  return data;
}

// ─── Mock fallback (for development before backend is ready) ──────────────────

export function getMockCalendarMonth(
  bsYear: number,
  bsMonth: number
): CalendarMonthResponse {
  const DAYS_IN_MONTH = 30;
  const days = Array.from({ length: DAYS_IN_MONTH }, (_, i) => {
    const day = i + 1;
    const scores = [0.2, 0.4, 0.5, 0.3, 0.7, 0.9, 0.6];
    const score = scores[day % scores.length];
    const label =
      score < 0.3 ? 'Low' : score < 0.6 ? 'Moderate' : score < 0.8 ? 'High' : 'Severe';

    return {
      bs_day: day,
      bs_month: bsMonth,
      bs_year: bsYear,
      ad_date: new Date(2025, bsMonth - 1, day).toISOString().split('T')[0],
      weekday: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][
        day % 7
      ],
      is_holiday: day % 7 === 6,
      events:
        day === 5
          ? [
              {
                id: 1,
                name: 'Dashain',
                name_nepali: 'दशैं',
                severity: 'critical' as const,
                category: {
                  id: 1,
                  name: 'Festival',
                  category_type: 'festival' as const,
                  base_impact_score: 9,
                  color_code: '#ef4444',
                },
                ad_date: '',
                bs_year: bsYear,
                bs_month: bsMonth,
                bs_day: day,
                description: 'Major Hindu festival',
                affected_districts: ['Kathmandu', 'Lalitpur'],
                affected_routes: [],
                peak_start_time: '08:00',
                peak_end_time: '22:00',
                is_recurring: true,
              },
            ]
          : [],
      traffic_prediction: {
        date: '',
        congestion_score: score,
        label: label as 'Low' | 'Moderate' | 'High' | 'Severe',
        color:
          label === 'Low'
            ? '#16a34a'
            : label === 'Moderate'
            ? '#d97706'
            : label === 'High'
            ? '#dc2626'
            : '#7c3aed',
      },
    };
  });

  return { bs_year: bsYear, bs_month: bsMonth, days };
}