/**
 * Roles Service
 * Fetches clustered IT roles, must-have/nice-to-have skills, and role gap analysis.
 */
import api from '../config/api';

export const FALLBACK_ROLES = [
  {
    id: 1,
    slug: 'fullstack-web',
    name: 'Full-Stack Web & Frontend Developer',
    description: 'Builds responsive client-side user interfaces, RESTful services, and modern single-page web applications.',
    job_count: 1642,
    percentage: 32.84,
    top_terms: ['web', 'javascript', 'react', 'frontend', 'html', 'css', 'node', 'typescript'],
    must_have_skills: [
      { skill: 'JavaScript', percentage: 42.0, tier: 'Must-Have' },
      { skill: 'Java', percentage: 36.0, tier: 'Must-Have' },
      { skill: 'AWS', percentage: 28.0, tier: 'Must-Have' },
      { skill: 'React', percentage: 25.5, tier: 'Must-Have' },
    ],
    nice_to_have_skills: [
      { skill: 'SQL', percentage: 22.0, tier: 'Nice-to-Have' },
      { skill: 'Docker', percentage: 18.0, tier: 'Nice-to-Have' },
      { skill: 'TypeScript', percentage: 16.5, tier: 'Nice-to-Have' },
    ],
    skill_bundles: [
      { bundle: 'HTML + JavaScript', count: 184, support_pct: 11.2 },
      { bundle: 'CSS + HTML', count: 162, support_pct: 9.8 },
      { bundle: 'JavaScript + React', count: 145, support_pct: 8.8 },
    ],
  },
  {
    id: 2,
    slug: 'qa-automation',
    name: 'QA & Test Automation Engineer',
    description: 'Implements automated regression testing frameworks, continuous quality assurance, and end-to-end integration tests.',
    job_count: 1544,
    percentage: 30.88,
    top_terms: ['test', 'testing', 'qa', 'automation', 'selenium', 'quality', 'framework', 'defects'],
    must_have_skills: [
      { skill: 'SQL', percentage: 38.0, tier: 'Must-Have' },
      { skill: 'Statistics', percentage: 28.5, tier: 'Must-Have' },
      { skill: 'Windows', percentage: 24.0, tier: 'Must-Have' },
      { skill: 'Selenium', percentage: 21.0, tier: 'Must-Have' },
    ],
    nice_to_have_skills: [
      { skill: 'Python', percentage: 19.5, tier: 'Nice-to-Have' },
      { skill: 'Java', percentage: 16.0, tier: 'Nice-to-Have' },
      { skill: 'Jira', percentage: 14.0, tier: 'Nice-to-Have' },
    ],
    skill_bundles: [
      { bundle: 'SQL + SQL Server', count: 158, support_pct: 10.2 },
      { bundle: 'Oracle + SQL', count: 132, support_pct: 8.5 },
    ],
  },
  {
    id: 3,
    slug: 'backend-enterprise',
    name: 'Backend & Enterprise Systems Engineer',
    description: 'Develops high-throughput microservices, enterprise relational databases, distributed systems, and core APIs.',
    job_count: 1119,
    percentage: 22.38,
    top_terms: ['java', 'spring', 'backend', 'services', 'api', 'microservices', 'c#', '.net'],
    must_have_skills: [
      { skill: 'SQL', percentage: 44.0, tier: 'Must-Have' },
      { skill: 'Python', percentage: 38.5, tier: 'Must-Have' },
      { skill: 'Java', percentage: 34.0, tier: 'Must-Have' },
      { skill: 'Spring Boot', percentage: 26.0, tier: 'Must-Have' },
    ],
    nice_to_have_skills: [
      { skill: 'Microservices', percentage: 21.0, tier: 'Nice-to-Have' },
      { skill: 'Docker', percentage: 19.5, tier: 'Nice-to-Have' },
      { skill: 'REST API', percentage: 17.0, tier: 'Nice-to-Have' },
    ],
    skill_bundles: [
      { bundle: 'Python + SQL', count: 196, support_pct: 17.5 },
      { bundle: 'Java + Spring Boot', count: 142, support_pct: 12.7 },
    ],
  },
  {
    id: 4,
    slug: 'data-ai',
    name: 'Data Scientist & AI / ML Engineer',
    description: 'Architects predictive machine learning models, ETL pipelines, big data systems, and generative AI integrations.',
    job_count: 299,
    percentage: 5.98,
    top_terms: ['data', 'learning', 'python', 'model', 'analytics', 'sql', 'machine', 'ai'],
    must_have_skills: [
      { skill: 'Machine Learning', percentage: 48.0, tier: 'Must-Have' },
      { skill: 'Python', percentage: 46.5, tier: 'Must-Have' },
      { skill: 'Deep Learning', percentage: 32.0, tier: 'Must-Have' },
      { skill: 'SQL', percentage: 29.0, tier: 'Must-Have' },
    ],
    nice_to_have_skills: [
      { skill: 'Spark', percentage: 18.0, tier: 'Nice-to-Have' },
      { skill: 'Data Visualization', percentage: 16.5, tier: 'Nice-to-Have' },
      { skill: 'AWS', percentage: 15.0, tier: 'Nice-to-Have' },
    ],
    skill_bundles: [
      { bundle: 'Machine Learning + Python', count: 88, support_pct: 29.4 },
      { bundle: 'Python + SQL', count: 64, support_pct: 21.4 },
    ],
  },
  {
    id: 5,
    slug: 'systems-security',
    name: 'Systems & Cybersecurity Specialist',
    description: 'Oversees network defense, zero-trust protocols, embedded systems programming, and information security compliance.',
    job_count: 277,
    percentage: 5.54,
    top_terms: ['security', 'network', 'system', 'c', 'c++', 'linux', 'cyber', 'firewall'],
    must_have_skills: [
      { skill: 'Information Security', percentage: 42.0, tier: 'Must-Have' },
      { skill: 'Cybersecurity', percentage: 36.5, tier: 'Must-Have' },
      { skill: 'Linux', percentage: 31.0, tier: 'Must-Have' },
      { skill: 'C++', percentage: 24.0, tier: 'Must-Have' },
    ],
    nice_to_have_skills: [
      { skill: 'Network Security', percentage: 19.0, tier: 'Nice-to-Have' },
      { skill: 'Python', percentage: 16.5, tier: 'Nice-to-Have' },
      { skill: 'Cloud Security', percentage: 14.0, tier: 'Nice-to-Have' },
    ],
    skill_bundles: [
      { bundle: 'Cybersecurity + Information Security', count: 72, support_pct: 26.0 },
      { bundle: 'Linux + Windows', count: 48, support_pct: 17.3 },
    ],
  },
  {
    id: 6,
    slug: 'cloud-devops',
    name: 'Cloud Architect & DevOps Engineer',
    description: 'Designs cloud infrastructure, CI/CD automated deployment pipelines, Kubernetes orchestration, and site reliability.',
    job_count: 119,
    percentage: 2.38,
    top_terms: ['cloud', 'aws', 'devops', 'docker', 'kubernetes', 'ci', 'cd', 'infrastructure'],
    must_have_skills: [
      { skill: 'AWS', percentage: 52.0, tier: 'Must-Have' },
      { skill: 'Docker', percentage: 44.0, tier: 'Must-Have' },
      { skill: 'Kubernetes', percentage: 38.0, tier: 'Must-Have' },
      { skill: 'CI/CD', percentage: 32.0, tier: 'Must-Have' },
    ],
    nice_to_have_skills: [
      { skill: 'Python', percentage: 24.0, tier: 'Nice-to-Have' },
      { skill: 'Linux', percentage: 22.0, tier: 'Nice-to-Have' },
      { skill: 'Azure', percentage: 18.0, tier: 'Nice-to-Have' },
    ],
    skill_bundles: [
      { bundle: 'AWS + Docker', count: 42, support_pct: 35.3 },
      { bundle: 'Docker + Kubernetes', count: 36, support_pct: 30.2 },
    ],
  },
];

export async function getRoles() {
  try {
    const res = await api.get('/api/roles');
    if (res && res.roles && res.roles.length > 0) {
      return { isOffline: false, roles: res.roles };
    }
  } catch (err) {
    console.warn('API /api/roles down, using fallback roles:', err);
  }
  return { isOffline: true, roles: FALLBACK_ROLES };
}

export async function getRoleSkills(idOrSlug) {
  try {
    const res = await api.get(`/api/roles/${idOrSlug}/skills`);
    if (res && res.name) {
      return { isOffline: false, role: res };
    }
  } catch (err) {
    console.warn(`API /api/roles/${idOrSlug}/skills down, using fallback:`, err);
  }
  const match = FALLBACK_ROLES.find(
    (r) => String(r.id) === String(idOrSlug) || r.slug === String(idOrSlug).toLowerCase()
  ) || FALLBACK_ROLES[0];
  return { isOffline: true, role: match };
}

export async function getRoleGap(roleSlug) {
  try {
    const res = await api.get(`/api/analytics/role-gap?role=${roleSlug}`);
    if (res && res.gaps) {
      return { isOffline: false, data: res };
    }
  } catch (err) {
    console.warn(`API /api/analytics/role-gap down, using fallback:`, err);
  }

  // Generate fallback gap for this role
  const role = FALLBACK_ROLES.find((r) => r.slug === roleSlug) || FALLBACK_ROLES[0];
  const studentMap = {
    JavaScript: 64, Java: 58, AWS: 26, React: 45, SQL: 68, Python: 72,
    Docker: 24, 'Machine Learning': 42, 'Deep Learning': 28, Selenium: 18,
    'Information Security': 22, Cybersecurity: 24, Kubernetes: 12,
  };

  const gaps = (role.must_have_skills || []).concat(role.nice_to_have_skills || []).map((s) => {
    const st = studentMap[s.skill] || 20;
    const gap = Math.round((s.percentage - st) * 100) / 100;
    return {
      skill: s.skill,
      tier: s.tier,
      role_demand_pct: s.percentage,
      student_skill_pct: st,
      gap_pct: gap,
      priority_score: Math.round(((s.percentage * 0.5) + (Math.max(0, gap) * 0.35) + (gap > 0 ? 10 : 5)) * 100) / 100,
      status: gap > 10 ? 'Critical Shortage' : (gap > 0 ? 'Moderate Shortage' : 'Balanced'),
    };
  });

  return {
    isOffline: true,
    data: {
      role_id: role.id,
      role_slug: role.slug,
      role_name: role.name,
      description: role.description,
      gaps,
      total_skills_evaluated: gaps.length,
    },
  };
}
