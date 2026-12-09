export type BookingWindowKind =
  | 'corner'
  | 'buffet'
  | 'place'
  | 'truck'
  | 'sweet'
  | 'meat'
  | 'host';

export type BookingWindow = {
  minHours?: number;
  minDays?: number;
  minWorkingDays?: number;
  maxDays?: number | null;
  hint: string;
};

export const BOOKING_WINDOWS: Record<BookingWindowKind, BookingWindow> = {
  corner: { minWorkingDays: 7, maxDays: null, hint: 'بعد 7 أيام عمل على الأقل' },
  buffet: { minDays: 1, maxDays: 5, hint: 'من يوم إلى 5 أيام' },
  place: { minDays: 2, maxDays: null, hint: 'قبل يومين على الأقل' },
  truck: { minDays: 1, maxDays: 5, hint: 'من يوم إلى 5 أيام' },
  sweet: { minHours: 2, maxDays: 5, hint: 'من ساعتين إلى 5 أيام' },
  meat: { minHours: 2, maxDays: 5, hint: 'من ساعتين إلى 5 أيام' },
  host: { minDays: 1, maxDays: 5, hint: 'من يوم إلى 5 أيام' },
};

/** Prep-time input is in hours; these are the allowed vendor values. */
export function prepHoursRange(type: string): { min: number; max: number } | null {
  if (type === 'buffet' || type === 'truck') return { min: 24, max: 120 };
  if (type === 'sweet' || type === 'meat') return { min: 2, max: 120 };
  return null;
}

export function minutesToHoursInput(minutes: string | number | null | undefined): string {
  if (minutes == null || minutes === '') return '';
  const value = Number(minutes);
  if (!Number.isFinite(value) || value <= 0) return '';
  const hours = value / 60;
  return Number.isInteger(hours) ? String(hours) : String(Math.round(hours * 10) / 10);
}

export function hoursInputToMinutes(hours: string): string {
  if (!hours.trim()) return '';
  const value = Number(hours);
  if (!Number.isFinite(value) || value < 0) return '';
  return String(Math.round(value * 60));
}
