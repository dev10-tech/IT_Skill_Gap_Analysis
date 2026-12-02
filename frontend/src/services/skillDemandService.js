/**
 * Skill Demand Service
 *
 * Fetches skill demand data from REST API (/api/analytics/skill-demand)
 * with graceful fallback to real local data.
 */
import api from '../config/api';
import { TOP_SKILLS, SKILL_CATEGORIES, JOB_ROLES, ALL_STUDENT_SKILLS } from '../data/realData';

export async function getSkillDemand(filters = {}) {
  try {
    const res = await api.get('/api/analytics/skill-demand', { params: filters });
    if (res && res.skills) {
      return {
        skills: res.skills,
        categories: res.categories || SKILL_CATEGORIES,
        jobRoles: JOB_ROLES,
        studentSkills: ALL_STUDENT_SKILLS,
      };
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local data:', err);
  }

  let skills = [...TOP_SKILLS];
  if (filters.category && filters.category !== 'all') {
    skills = skills.filter((s) => s.category === filters.category);
  }
  return {
    skills,
    categories: SKILL_CATEGORIES,
    jobRoles: JOB_ROLES,
    studentSkills: ALL_STUDENT_SKILLS,
  };
}
