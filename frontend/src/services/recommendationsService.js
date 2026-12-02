/**
 * Recommendations Service
 *
 * Fetches evidence-based recommendations from REST API (/api/recommendations)
 * with graceful fallback to local data.
 */
import api from '../config/api';
import { RECOMMENDATIONS } from '../data/realData';

export async function getRecommendations(filters = {}) {
  try {
    const res = await api.get('/api/recommendations', { params: filters });
    if (res && res.recommendations) {
      let recs = res.recommendations;
      if (filters.priority && filters.priority !== 'all') {
        recs = recs.filter((r) => r.priority?.toLowerCase() === filters.priority.toLowerCase());
      }
      return { recommendations: recs };
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local data:', err);
  }

  let recs = [...RECOMMENDATIONS];
  if (filters.priority && filters.priority !== 'all') {
    recs = recs.filter((r) => r.priority.toLowerCase() === filters.priority.toLowerCase());
  }
  return { recommendations: recs };
}
