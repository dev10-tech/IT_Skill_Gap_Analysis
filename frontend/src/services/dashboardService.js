/**
 * Dashboard Service
 *
 * Fetches live overview data from REST API (/api/analytics/overview)
 * with graceful fallback to real survey benchmark data.
 */
import api from '../config/api';
import {
  KPI_DATA,
  TOP_SKILLS,
  SKILL_CATEGORIES,
  JOB_ROLES,
  DATASET_INFO,
  SURVEY_METADATA,
  SURVEY_INSIGHTS,
  RESPONDENT_STATUS,
  DOMAIN_PREFERENCES,
} from '../data/realData';

export async function getDashboardOverview() {
  try {
    const res = await api.get('/api/analytics/overview');
    if (res && res.kpi) {
      return {
        kpi: res.kpi,
        topSkills: TOP_SKILLS.slice(0, 10),
        skillCategories: SKILL_CATEGORIES,
        jobRoles: JOB_ROLES,
        datasetInfo: {
          ...DATASET_INFO,
          ...(res.dataset_info || {}),
          records: res.dataset_info?.records || res.dataset_info?.totalRecords || DATASET_INFO.records,
        },
        surveyMeta: SURVEY_METADATA,
        insights: SURVEY_INSIGHTS,
        respondentStatus: RESPONDENT_STATUS,
        domainPreferences: DOMAIN_PREFERENCES,
      };
    }
  } catch (err) {
    console.warn('API unavailable, falling back to local data:', err);
  }

  return {
    kpi: KPI_DATA,
    topSkills: TOP_SKILLS.slice(0, 10),
    skillCategories: SKILL_CATEGORIES,
    jobRoles: JOB_ROLES,
    datasetInfo: DATASET_INFO,
    surveyMeta: SURVEY_METADATA,
    insights: SURVEY_INSIGHTS,
    respondentStatus: RESPONDENT_STATUS,
    domainPreferences: DOMAIN_PREFERENCES,
  };
}
