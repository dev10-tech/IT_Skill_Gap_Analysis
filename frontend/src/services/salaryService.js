/**
 * Salary Service
 *
 * Fetches salary availability / research notes from REST API (/api/analytics/salary)
 * with graceful fallback.
 */
import api from '../config/api';

export async function getSalaryAnalysis() {
  try {
    const res = await api.get('/api/analytics/salary');
    if (res) return res;
  } catch (err) {
    console.warn('API unavailable, falling back to local info:', err);
  }

  return {
    available: false,
    reason:
      'Salary analysis requires supplementary job-market data containing salary information. ' +
      'The current baseline dataset (IT Job Posts Descriptions, 10,000 records) does not include salary fields. ' +
      'This analysis will become available after a data source with salary information is integrated.',
  };
}
