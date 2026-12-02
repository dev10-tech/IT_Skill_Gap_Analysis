/**
 * Skill Combinations Service
 *
 * Fetches skill co-occurrences and association rules from REST API (/api/analytics/skill-combinations)
 * with graceful fallback to local data.
 */
import api from '../config/api';
import { SKILL_COMBOS, ASSOCIATION_RULES } from '../data/realData';

export async function getSkillCombinations(params = {}) {
  try {
    const res = await api.get('/api/analytics/skill-combinations', { params });
    if (res && Array.isArray(res.combos) && res.combos.length > 0) {
      return {
        combos: res.combos,
        associationRules: res.associationRules || [],
      };
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local data:', err);
  }

  return {
    combos: SKILL_COMBOS,
    associationRules: ASSOCIATION_RULES,
  };
}
