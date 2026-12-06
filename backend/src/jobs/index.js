import { startSeasonStatusJob, syncSeasonStatuses } from './seasonStatusJob.js';

export async function initJobs() {
  startSeasonStatusJob();
}
