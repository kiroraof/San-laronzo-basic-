// ============================================================================
// AUTOMATIC CHRISTMAS SEASON WINDOW
// Active through 7 January 2027; automatically turns off on 8 January 2027
// (00:00:00 CET) without any code changes.
// ============================================================================

export const CHRISTMAS_END_DATE = new Date('2027-01-08T00:00:00+01:00')

export function isChristmasSeason(now = new Date()) {
  return now.getTime() < CHRISTMAS_END_DATE.getTime()
}
