/**
 * Opening-hours tests against K Bar's real schedule. Run: npm run test:hours
 * (Node 22.18+ runs TypeScript directly.)
 */
import { openStatus } from '../src/lib/hours.ts';
import { weeklyHours } from '../src/config/hours.ts';
import type { HoursOverride } from '../src/config/hours.ts';

const TZ = 'America/New_York';
const holidays: HoursOverride[] = [
  { date: '2026-12-25', label: 'Christmas Day', closed: true },
  { date: '2026-12-24', label: 'Christmas Eve', open: '08:00', close: '13:00' },
];

// [instant in UTC, expected status, overrides?]  (EST = UTC-5, EDT = UTC-4)
const cases: [string, string, HoursOverride[]?][] = [
  ['2026-12-14T12:30:00Z', 'Closed · Opens today at 8 AM'], // Mon 7:30
  ['2026-12-14T13:00:00Z', 'Open now · Closes at 5 PM'], // Mon 8:00
  ['2026-12-14T21:59:00Z', 'Open now · Closes at 5 PM'], // Mon 16:59
  ['2026-12-14T22:00:00Z', 'Closed · Opens tomorrow at 8 AM'], // Mon 17:00
  ['2026-12-15T23:30:00Z', 'Open now · Closes at 7 PM'], // Tue 18:30
  ['2026-12-16T00:00:00Z', 'Closed · Opens tomorrow at 8 AM'], // Tue 19:00
  ['2026-12-18T23:00:00Z', 'Open now · Closes at 7 PM'], // Fri 18:00
  ['2026-12-19T01:00:00Z', 'Closed · Opens tomorrow at 7 AM'], // Fri 20:00 → Sat 7 AM
  ['2026-12-19T11:30:00Z', 'Closed · Opens today at 7 AM'], // Sat 6:30
  ['2026-12-19T12:00:00Z', 'Open now · Closes at 12 PM'], // Sat 7:00
  ['2026-12-19T17:00:00Z', 'Closed · Opens Monday at 8 AM'], // Sat 12:00 → Mon
  ['2026-12-20T15:00:00Z', 'Closed · Opens tomorrow at 8 AM'], // Sun 10:00 → Mon
  ['2026-07-11T15:30:00Z', 'Open now · Closes at 12 PM'], // Sat 11:30 EDT
  ['2026-07-11T16:00:00Z', 'Closed · Opens Monday at 8 AM'], // Sat 12:00 EDT
  ['2026-12-24T17:00:00Z', 'Open now · Closes at 1 PM', holidays], // Christmas Eve 12:00
  ['2026-12-24T18:00:00Z', 'Closed · Opens Saturday at 7 AM', holidays], // Eve 13:00 → Fri closed → Sat
  ['2026-12-25T15:00:00Z', 'Closed for Christmas Day · Opens tomorrow at 7 AM', holidays],
];

let failed = 0;
for (const [iso, expected, ov] of cases) {
  const got = openStatus(new Date(iso), TZ, weeklyHours, ov ?? []).text;
  const ok = got === expected;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${iso}  →  ${got}${ok ? '' : `   (expected: ${expected})`}`);
}
console.log(failed ? `\n${failed} failed` : `\nAll ${cases.length} passed`);
process.exit(failed ? 1 : 0);
