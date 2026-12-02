/**
 * Trends Service
 *
 * Fetches trends status / research notes from REST API (/api/analytics/trends)
 * with graceful fallback.
 */
import api from '../config/api';

export async function getTrendsAnalysis() {
  try {
    const res = await api.get('/api/analytics/trends');
    if (res) return res;
  } catch (err) {
    console.warn('API unavailable, falling back to local info:', err);
  }

  return {
    available: false,
    reason:
      'Trend analysis requires reliable job posting dates. ' +
      'The current baseline dataset (IT Job Posts Descriptions, 10,000 records) does not contain posting date information. ' +
      'Per project research rules, trend data must not be fabricated. ' +
      'This analysis will become available once a time-stamped data source is integrated.',
  };
}
