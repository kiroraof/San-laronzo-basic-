// ============================================================================
// AUTOMATIC 30-DAY CHRISTMAS SEASON WINDOW
// Enabled until 6 January 2027 23:59:59 CET (30 days from 7 December 2026).
// After this date, both the Christmas animations and the Christmas menu block
// automatically disappear without any code changes.
// ============================================================================

export const CHRISTMAS_END_DATE = new Date('2027-01-06T23:59:59+01:00')

export function isChristmasSeason(now = new Date()) {
  return now.getTime() <= CHRISTMAS_END_DATE.getTime()
}
