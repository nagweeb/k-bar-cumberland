/**
 * Opening hours, in the restaurant's local time (America/New_York).
 * `day` follows JavaScript: 0 = Sunday ... 6 = Saturday. Times are 24-hour "HH:MM".
 * Set open/close to null for a closed day.
 */
export type DayHours = { day: number; name: string; open: string | null; close: string | null };

export type HoursOverride = {
  /** Local calendar date, YYYY-MM-DD */
  date: string;
  /** Shown to guests, e.g. "Christmas Day" */
  label: string;
  closed?: boolean;
  open?: string;
  close?: string;
};

/** Listed weekly hours. Confirm with the owner before launch. */
export const weeklyHours: DayHours[] = [
  { day: 1, name: 'Monday', open: '08:00', close: '17:00' },
  { day: 2, name: 'Tuesday', open: '08:00', close: '19:00' },
  { day: 3, name: 'Wednesday', open: '08:00', close: '17:00' },
  { day: 4, name: 'Thursday', open: '08:00', close: '17:00' },
  { day: 5, name: 'Friday', open: '08:00', close: '19:00' },
  { day: 6, name: 'Saturday', open: '07:00', close: '12:00' },
  { day: 0, name: 'Sunday', open: null, close: null },
];

/**
 * Holiday or special hours. These win over the weekly schedule for that date.
 * Examples (uncomment and adjust once the owner confirms):
 *   { date: '2026-12-25', label: 'Christmas Day', closed: true },
 *   { date: '2026-12-24', label: 'Christmas Eve', open: '08:00', close: '13:00' },
 */
export const holidayHours: HoursOverride[] = [];
