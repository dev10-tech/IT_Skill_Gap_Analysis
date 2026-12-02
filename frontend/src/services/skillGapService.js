/**
 * Skill Gap Service
 *
 * Fetches skill gap analysis from REST API (/api/analytics/skill-gap)
 * with graceful fallback to real local benchmark data.
 */
import api from '../config/api';
import { SKILL_GAP_DATA, SURVEY_META } from '../data/realData';

export async function getSkillGap(filters = {}) {
  try {
    const res = await api.get('/api/analytics/skill-gap', { params: filters });
    if (res && res.gapData) {
      return res;
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local data:', err);
  }

  return {
    gapData: SKILL_GAP_DATA,
    surveyMeta: SURVEY_META,
  };
}
