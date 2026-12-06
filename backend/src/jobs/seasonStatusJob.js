import cron from 'node-cron';
import { addYears, format } from 'date-fns';
import { Season } from '../models/index.js';

const DEFAULT_TIMEZONE = process.env.APP_TIMEZONE || 'Indian/Antananarivo';

function toUtcDateOnly(dateOnlyStr) {
  return new Date(`${dateOnlyStr}T00:00:00Z`);
}

function formatUtcDateOnly(date) {
  return format(date, 'yyyy-MM-dd');
}

function getTodayInTimezone(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Computes target status from DATEONLY strings (YYYY-MM-DD).
 * - Before start_date -> UPCOMING
 * - start_date <= today <= end_date -> ACTIVE
 * - After end_date and before end_date + 1 year -> COMPLETED
 * - On or after end_date + 1 year -> ARCHIVED
 */
export function resolveSeasonStatus(startDate, endDate, todayStr) {
  if (todayStr < startDate) {
    return 'UPCOMING';
  }

  if (todayStr <= endDate) {
    return 'ACTIVE';
  }

  const archiveDateStr = formatUtcDateOnly(addYears(toUtcDateOnly(endDate), 1));
  if (todayStr >= archiveDateStr) {
    return 'ARCHIVED';
  }

  return 'COMPLETED';
}

/**
 * Synchronizes statuses for all seasons based on current date.
 */
export async function syncSeasonStatuses(now = new Date(), timeZone = DEFAULT_TIMEZONE) {
  const todayStr = getTodayInTimezone(now, timeZone);
  const seasons = await Season.findAll();

  let updatedCount = 0;

  for (const season of seasons) {
    const nextStatus = resolveSeasonStatus(season.start_date, season.end_date, todayStr);
    if (season.status !== nextStatus) {
      season.status = nextStatus;
      await season.save();
      updatedCount += 1;
    }
  }

  const summary = { today: todayStr, total: seasons.length, updatedCount };
  console.log('[SeasonStatusJob] Synced:', summary);
  return summary;
}

/**
 * Schedules syncSeasonStatuses daily at 17:50.
 */
export function startSeasonStatusJob(timeZone = DEFAULT_TIMEZONE) {
  return cron.schedule('30 20 * * *', async () => {
    try {
      const result = await syncSeasonStatuses(new Date(), timeZone);
      console.log('[SeasonStatusJob] Completed');
    } catch (err) {
      console.error('[SeasonStatusJob] Failed:', err);
    }},
    { 
      timezone: timeZone 
    }
  );
}
