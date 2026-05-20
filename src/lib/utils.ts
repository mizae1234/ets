// Thai date utility functions

const THAI_MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน',
  'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม',
  'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];

const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.',
  'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.',
  'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
];

const THAI_DAYS_SHORT = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

const THAI_DAYS_FULL = [
  'วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ',
  'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์',
];

/**
 * Convert CE year to Buddhist Era year (พ.ศ.)
 */
export function toBuddhistYear(ceYear: number): number {
  return ceYear + 543;
}

/**
 * Format month and year in Thai: "พฤษภาคม 2569"
 */
export function formatThaiMonthYear(year: number, month: number): string {
  return `${THAI_MONTHS[month]} ${toBuddhistYear(year)}`;
}

/**
 * Get short Thai month name
 */
export function getThaiMonthShort(month: number): string {
  return THAI_MONTHS_SHORT[month];
}

/**
 * Get Thai day abbreviation (0=Sun, 1=Mon, ...)
 */
export function getThaiDayShort(dayOfWeek: number): string {
  return THAI_DAYS_SHORT[dayOfWeek];
}

/**
 * Get full Thai day name (0=Sun, 1=Mon, ...)
 */
export function getThaiDayFull(dayOfWeek: number): string {
  return THAI_DAYS_FULL[dayOfWeek];
}

/**
 * Format a date like "วันจันทร์ที่ 19"
 */
export function formatThaiDayDate(date: Date): string {
  return `${THAI_DAYS_FULL[date.getDay()]}ที่ ${date.getDate()}`;
}

/**
 * Get all Monday-start weeks for a given month
 * Returns array of { weekStart: Date, weekEnd: Date }
 */
export function getWeeksInMonth(year: number, month: number): { weekStart: Date; weekEnd: Date }[] {
  const weeks: { weekStart: Date; weekEnd: Date }[] = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Find the Monday of the week containing the first day
  let current = new Date(firstDay);
  const dayOfWeek = current.getDay();
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // Monday = 1
  current.setDate(current.getDate() + diff);

  while (current <= lastDay) {
    const weekStart = new Date(current);
    const weekEnd = new Date(current);
    weekEnd.setDate(weekEnd.getDate() + 6);

    weeks.push({ weekStart, weekEnd });
    current.setDate(current.getDate() + 7);
  }

  return weeks;
}

/**
 * Get dates (Mon-Sun) for a week starting from weekStart
 */
export function getWeekDates(weekStart: string): Date[] {
  const dates: Date[] = [];
  const start = new Date(weekStart);
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d);
  }
  return dates;
}

/**
 * Format date as ISO string (YYYY-MM-DD)
 */
export function toISODateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * Check if a date is a weekend (Saturday=6 or Sunday=0)
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

/**
 * Format the week range header in Thai
 * e.g., "สัปดาห์ที่ 4: วันจันทร์ที่ 19 – วันอาทิตย์ที่ 25 พฤษภาคม 2569"
 */
export function formatWeekRangeHeader(
  weekNumber: number,
  weekStart: string,
  weekEnd: string
): string {
  const start = new Date(weekStart);
  const end = new Date(weekEnd);
  const monthName = THAI_MONTHS[end.getMonth()];
  const beYear = toBuddhistYear(end.getFullYear());

  return `สัปดาห์ที่ ${weekNumber}: ${formatThaiDayDate(start)} – ${formatThaiDayDate(end)} ${monthName} ${beYear}`;
}
