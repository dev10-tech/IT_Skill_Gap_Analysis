/**
 * Location Service
 *
 * Fetches location analysis from REST API (/api/analytics/location)
 * with graceful fallback to local data.
 */
import api from '../config/api';
import { LOCATION_PREF, WORK_MODE_PREF, JOB_PLATFORMS } from '../data/realData';

export async function getLocationAnalysis() {
  try {
    const res = await api.get('/api/analytics/location');
    if (res && res.available) {
      return res;
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local data:', err);
  }

  return {
    available: true,
    surveyBased: true,
    note: 'Location preferences are from primary survey. Industry-side location data unavailable (dataset does not include geographic fields).',
    locationPreferences: LOCATION_PREF,
    workModePreferences: WORK_MODE_PREF,
    jobPlatforms: JOB_PLATFORMS,
  };
}
