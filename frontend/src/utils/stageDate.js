/**
 * Returns the browser's current UTC offset formatted as ±HH:MM (e.g. "+03:00").
 */
export function getBrowserTimezoneOffset(date = new Date()) {
  const totalMinutes = -date.getTimezoneOffset();
  const sign = totalMinutes >= 0 ? '+' : '-';
  const absMinutes = Math.abs(totalMinutes);
  const hours = String(Math.floor(absMinutes / 60)).padStart(2, '0');
  const minutes = String(absMinutes % 60).padStart(2, '0');
  return `${sign}${hours}:${minutes}`;
}

/**
 * Converts a <input type="datetime-local"> value ("YYYY-MM-DDTHH:mm")
 * into "YYYY-MM-DDTHH:mm±HH:MM" using the browser's timezone.
 */
export function datetimeLocalToOffsetString(localValue, offset = getBrowserTimezoneOffset()) {
  if (!localValue) return '';
  const normalized = localValue.length === 16 ? `${localValue}` : localValue.slice(0, 16);
  return `${normalized}${offset}`;
}

/**
 * Converts an ISO / backend timestamp into a <input type="datetime-local"> string
 * formatted in the browser's local timezone ("YYYY-MM-DDTHH:mm").
 */
export function toDatetimeLocalValue(dateInput) {
  if (!dateInput) return '';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '';

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * Formats a stage timestamp for display in the browser's local timezone.
 */
export function formatStageSchedule(dateInput, timezoneOffset) {
  if (!dateInput) return '—';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return String(dateInput);

  const formatted = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);

  return timezoneOffset ? `${formatted} (${timezoneOffset})` : formatted;
}

import { format, isValid, toDate } from "date-fns";
import { enGB, fr } from "date-fns/locale";

function normalizeDate(input) {
    const date = toDate(input);
    if (!isValid(date)) {
        throw new RangeError("Invalid date value provided to formatter");
    }
    return date;
}

// Short numeric dates (06/12/2026)
export function formatShortEnGB(date) {
    return format(normalizeDate(date), "P", { locale: enGB });
}

export function formatShortFrFR(date) {
    return format(normalizeDate(date), "P", { locale: fr });
}

// Short-month dates (6 Dec 2026 / 6 déc. 2026)
export function formatShortMonthEnGB(date) {
    return format(normalizeDate(date), "d MMM yyyy", { locale: enGB });
}

export function formatShortDatetimeEnGB(date) {
    return format(normalizeDate(date), "d MMM yyyy 'at' HH:mm", { locale: enGB });
}

export function formatShortMonthFrFR(date) {
    return format(normalizeDate(date), "d MMM yyyy", { locale: fr });
}
