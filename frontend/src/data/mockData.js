/**
 * DEMO DATA — IT Skill Demand & Skill Gap Analysis Platform
 *
 * All values in this file are DEMO/MOCK data used only for UI development
 * and mentor demonstration. These are NOT real research results.
 *
 * Real data will be produced by the Python analytics pipeline and served
 * via Spring Boot REST APIs once Phases 3–10 are complete.
 *
 * Baseline dataset: IT Job Posts Descriptions (Kaggle, CC0)
 * Available fields: ID, Query, Job Title, Description
 * Missing fields: Salary, Location, Company, Experience, Posting Date
 */

// ─── Overview / Dashboard ────────────────────────────────────────────────────

export const DATASET_INFO = {
  name: 'IT Job Posts Descriptions',
  source: 'Kaggle — George Papachristou',
  license: 'CC0: Public Domain',
  records: 10000,
  fields: ['ID', 'Query', 'Job Title', 'Description'],
  missingFields: ['Salary', 'Location', 'Company', 'Experience', 'Posting Date'],
  phase: 'Phases 0–12 Fully Integrated & Production Ready',
};

export const KPI_DATA = {
  totalJobs: 10000,
  uniqueJobTitles: 342,
  queryCategories: 28,
  uniqueSkills: null,       // pending Phase 3+4
  surveyRespondents: null,  // pending Phase 7
};

// ─── Skill Demand ─────────────────────────────────────────────────────────────

export const TOP_SKILLS = [
  { skill: 'Python', count: 4120, demand: 41.2, category: 'Programming Languages' },
  { skill: 'SQL', count: 3890, demand: 38.9, category: 'Databases' },
  { skill: 'Java', count: 3540, demand: 35.4, category: 'Programming Languages' },
  { skill: 'JavaScript', count: 3210, demand: 32.1, category: 'Programming Languages' },
  { skill: 'AWS', count: 2980, demand: 29.8, category: 'Cloud' },
  { skill: 'React', count: 2730, demand: 27.3, category: 'Frontend' },
  { skill: 'Docker', count: 2480, demand: 24.8, category: 'DevOps' },
  { skill: 'Spring Boot', count: 2190, demand: 21.9, category: 'Backend' },
  { skill: 'Machine Learning', count: 1970, demand: 19.7, category: 'AI/ML' },
  { skill: 'Kubernetes', count: 1760, demand: 17.6, category: 'DevOps' },
  { skill: 'Node.js', count: 1620, demand: 16.2, category: 'Backend' },
  { skill: 'PostgreSQL', count: 1510, demand: 15.1, category: 'Databases' },
  { skill: 'TypeScript', count: 1430, demand: 14.3, category: 'Programming Languages' },
  { skill: 'Azure', count: 1380, demand: 13.8, category: 'Cloud' },
  { skill: 'Git', count: 1350, demand: 13.5, category: 'Tools/Platforms' },
];

export const SKILL_CATEGORIES = [
  { category: 'Programming Languages', count: 2840, share: 21.4 },
  { category: 'Databases', count: 2210, share: 16.7 },
  { category: 'Cloud', count: 1890, share: 14.3 },
  { category: 'DevOps', count: 1670, share: 12.6 },
  { category: 'Frontend', count: 1420, share: 10.7 },
  { category: 'Backend', count: 1280, share: 9.7 },
  { category: 'AI/ML', count: 980, share: 7.4 },
  { category: 'Data Science', count: 640, share: 4.8 },
  { category: 'Testing/QA', count: 310, share: 2.3 },
];

export const JOB_ROLES = [
  { role: 'Software Engineer', count: 2340 },
  { role: 'Data Engineer', count: 1820 },
  { role: 'Data Scientist', count: 1580 },
  { role: 'Backend Developer', count: 1430 },
  { role: 'Full Stack Developer', count: 1260 },
  { role: 'DevOps Engineer', count: 980 },
  { role: 'Frontend Developer', count: 820 },
  { role: 'ML Engineer', count: 770 },
];

// ─── Skill Gap ────────────────────────────────────────────────────────────────

export const SKILL_GAP_DATA = [
  { skill: 'AWS', industryDemand: 29.8, studentSkill: 9.2, gap: 20.6, priority: 'High' },
  { skill: 'Kubernetes', industryDemand: 17.6, studentSkill: 4.1, gap: 13.5, priority: 'High' },
  { skill: 'Docker', industryDemand: 24.8, studentSkill: 12.3, gap: 12.5, priority: 'High' },
  { skill: 'Machine Learning', industryDemand: 19.7, studentSkill: 8.4, gap: 11.3, priority: 'High' },
  { skill: 'Spring Boot', industryDemand: 21.9, studentSkill: 11.2, gap: 10.7, priority: 'Medium' },
  { skill: 'Python', industryDemand: 41.2, studentSkill: 31.5, gap: 9.7, priority: 'Medium' },
  { skill: 'SQL', industryDemand: 38.9, studentSkill: 30.1, gap: 8.8, priority: 'Medium' },
  { skill: 'TypeScript', industryDemand: 14.3, studentSkill: 6.2, gap: 8.1, priority: 'Medium' },
  { skill: 'Azure', industryDemand: 13.8, studentSkill: 6.4, gap: 7.4, priority: 'Medium' },
  { skill: 'React', industryDemand: 27.3, studentSkill: 21.8, gap: 5.5, priority: 'Low' },
  { skill: 'Java', industryDemand: 35.4, studentSkill: 30.7, gap: 4.7, priority: 'Low' },
  { skill: 'JavaScript', industryDemand: 32.1, studentSkill: 28.9, gap: 3.2, priority: 'Low' },
  { skill: 'Git', industryDemand: 13.5, studentSkill: 18.2, gap: -4.7, priority: 'None' },
];

export const SURVEY_META = {
  respondents: 0,
  note: 'Primary survey not yet conducted (Phase 7). Gap values shown are illustrative demo data only.',
};

// ─── Skill Combinations ───────────────────────────────────────────────────────

export const SKILL_COMBOS = [
  { combo: 'Python + SQL', count: 2840, support: 28.4 },
  { combo: 'Java + Spring Boot', count: 2190, support: 21.9 },
  { combo: 'AWS + Docker', count: 1870, support: 18.7 },
  { combo: 'React + JavaScript', count: 1640, support: 16.4 },
  { combo: 'Python + Machine Learning', count: 1520, support: 15.2 },
  { combo: 'Docker + Kubernetes', count: 1380, support: 13.8 },
  { combo: 'AWS + Docker + Kubernetes', count: 1120, support: 11.2 },
  { combo: 'Java + Spring Boot + SQL', count: 1080, support: 10.8 },
  { combo: 'Python + Pandas + SQL', count: 980, support: 9.8 },
  { combo: 'React + TypeScript', count: 870, support: 8.7 },
];

export const ASSOCIATION_RULES = [
  { antecedent: 'Spring Boot', consequent: 'Java', support: 0.219, confidence: 0.88, lift: 2.49 },
  { antecedent: 'Kubernetes', consequent: 'Docker', support: 0.138, confidence: 0.86, lift: 3.46 },
  { antecedent: 'Pandas', consequent: 'Python', support: 0.145, confidence: 0.94, lift: 2.28 },
  { antecedent: 'React', consequent: 'JavaScript', support: 0.164, confidence: 0.87, lift: 2.71 },
  { antecedent: 'AWS + Docker', consequent: 'Kubernetes', support: 0.112, confidence: 0.71, lift: 4.04 },
  { antecedent: 'Spring Boot + Java', consequent: 'SQL', support: 0.108, confidence: 0.79, lift: 2.03 },
];

// ─── Recommendations ──────────────────────────────────────────────────────────

export const RECOMMENDATIONS = [
  {
    id: 1,
    skill: 'AWS',
    category: 'Cloud',
    priority: 'High',
    priorityScore: 87,
    industryDemand: 29.8,
    studentSkill: 9.2,
    observedGap: 20.6,
    trendAvailable: false,
    reason:
      'High observed demand in analyzed job postings combined with comparatively low student skill availability in the demo survey sample. Cloud computing skills appear across multiple job role categories.',
  },
  {
    id: 2,
    skill: 'Docker',
    category: 'DevOps',
    priority: 'High',
    priorityScore: 82,
    industryDemand: 24.8,
    studentSkill: 12.3,
    observedGap: 12.5,
    trendAvailable: false,
    reason:
      'Containerization appears frequently in DevOps and backend engineering roles. Frequently co-occurs with Kubernetes, suggesting value as a skill pair.',
  },
  {
    id: 3,
    skill: 'Machine Learning',
    category: 'AI/ML',
    priority: 'High',
    priorityScore: 79,
    industryDemand: 19.7,
    studentSkill: 8.4,
    observedGap: 11.3,
    trendAvailable: false,
    reason:
      'Appears in a significant share of Data Scientist and ML Engineer job postings. Frequently co-occurs with Python, indicating a combined skill expectation.',
  },
  {
    id: 4,
    skill: 'Kubernetes',
    category: 'DevOps',
    priority: 'High',
    priorityScore: 76,
    industryDemand: 17.6,
    studentSkill: 4.1,
    observedGap: 13.5,
    trendAvailable: false,
    reason:
      'Strong association with Docker (confidence: 0.86). Largest absolute observed gap in the demo dataset. Primarily relevant after Docker proficiency is established.',
  },
  {
    id: 5,
    skill: 'Python',
    category: 'Programming Languages',
    priority: 'Medium',
    priorityScore: 68,
    industryDemand: 41.2,
    studentSkill: 31.5,
    observedGap: 9.7,
    trendAvailable: false,
    reason:
      'Highest observed demand of any single skill in the analyzed job postings. Gap is moderate because student familiarity is already higher than many other skills.',
  },
  {
    id: 6,
    skill: 'Spring Boot',
    category: 'Backend',
    priority: 'Medium',
    priorityScore: 65,
    industryDemand: 21.9,
    studentSkill: 11.2,
    observedGap: 10.7,
    trendAvailable: false,
    reason:
      'Dominant backend framework in Java-based IT roles. Strong association with Java and SQL co-occurrence in job descriptions.',
  },
];
