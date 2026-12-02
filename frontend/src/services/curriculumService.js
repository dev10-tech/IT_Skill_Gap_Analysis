/**
 * Curriculum Service
 * Fetches Mumbai University NEP-2020 MCA curriculum mapping against technical skill taxonomy.
 */
import api from '../config/api';

export const FALLBACK_CURRICULUM = {
  institution: 'University of Mumbai',
  program: 'Master of Computer Applications (MCA)',
  curriculum_framework: 'NEP-2020',
  academic_year: '2024-2026',
  curation_note: 'Manually curated academic audit (NEP-2020 MCA Syllabus). Evaluates coverage against industry skill demand.',
  summary_metrics: {
    total_courses: 14,
    fully_covered_skills: 18,
    partially_covered_skills: 9,
    missing_high_demand_skills: 4,
    curriculum_coverage_score_pct: 74.2,
  },
  missing_critical_skills: [
    {
      skill: 'Kubernetes',
      industry_demand_pct: 11.8,
      student_skill_pct: 6.2,
      recommendation: 'Introduce dedicated container orchestration labs with Minikube/K8s clusters.',
    },
    {
      skill: 'Generative AI & LLM Engineering',
      industry_demand_pct: 14.1,
      student_skill_pct: 12.5,
      recommendation: 'Incorporate prompt engineering, LangChain, and API-based LLM integration modules.',
    },
    {
      skill: 'Data Streaming (Apache Kafka / Spark)',
      industry_demand_pct: 12.4,
      student_skill_pct: 4.5,
      recommendation: 'Add real-time data streaming architectures to the Advanced Database elective.',
    },
    {
      skill: 'TypeScript',
      industry_demand_pct: 14.5,
      student_skill_pct: 8.0,
      recommendation: 'Upgrade client-side web development coursework from vanilla JS to TypeScript.',
    },
  ],
  semesters: [
    {
      semester: 1,
      title: 'Semester I — Foundations & Core Engineering',
      courses: [
        {
          course_code: 'MCA101',
          course_name: 'Mathematical Foundations & Statistics for CS',
          credits: 4,
          mapped_skills: ['Statistics', 'Data Analysis', 'Mathematics'],
          coverage_status: 'Covered',
          industry_alignment: 'Strong foundation for Data Science and Machine Learning models.',
        },
        {
          course_code: 'MCA102',
          course_name: 'Advanced Data Structures & Algorithms',
          credits: 4,
          mapped_skills: ['C', 'C++', 'Java', 'Algorithms', 'Data Structures'],
          coverage_status: 'Covered',
          industry_alignment: 'Core algorithmic problem solving and technical interview readiness.',
        },
        {
          course_code: 'MCA103',
          course_name: 'Advanced Database Management Systems',
          credits: 4,
          mapped_skills: ['SQL', 'Relational Database', 'Oracle', 'MySQL'],
          coverage_status: 'Covered',
          industry_alignment: 'Direct match with Top #1 industry demand skill (SQL, 23.6%).',
        },
        {
          course_code: 'MCA104',
          course_name: 'Web Technologies & UI/UX Principles',
          credits: 3,
          mapped_skills: ['HTML', 'CSS', 'JavaScript'],
          coverage_status: 'Partial',
          industry_alignment: 'Covers frontend basics; lacks modern production frameworks (React/TypeScript).',
        },
      ],
    },
    {
      semester: 2,
      title: 'Semester II — Systems & Application Development',
      courses: [
        {
          course_code: 'MCA201',
          course_name: 'Object-Oriented Programming with Java',
          credits: 4,
          mapped_skills: ['Java', 'OOP', 'Spring Framework'],
          coverage_status: 'Partial',
          industry_alignment: 'Teaches Core Java syntax; Spring Boot and Microservices covered only lightly.',
        },
        {
          course_code: 'MCA202',
          course_name: 'Computer Networks & Network Security',
          credits: 4,
          mapped_skills: ['Networking', 'Cybersecurity', 'Network Security'],
          coverage_status: 'Covered',
          industry_alignment: 'Aligned with Systems & Cybersecurity roles.',
        },
        {
          course_code: 'MCA203',
          course_name: 'Python for Data Science & Automation',
          credits: 4,
          mapped_skills: ['Python', 'Pandas', 'NumPy', 'Data Visualization'],
          coverage_status: 'Covered',
          industry_alignment: 'Direct match with Top #2 industry demand skill (Python, 19.8%).',
        },
        {
          course_code: 'MCA204',
          course_name: 'Software Engineering & Agile Methodologies',
          credits: 3,
          mapped_skills: ['Agile', 'Scrum', 'Software Testing'],
          coverage_status: 'Partial',
          industry_alignment: 'Theoretical SDLC coverage; lacks automated testing tools (Selenium/Playwright).',
        },
      ],
    },
    {
      semester: 3,
      title: 'Semester III — Advanced Specializations',
      courses: [
        {
          course_code: 'MCA301',
          course_name: 'Machine Learning & Deep Neural Networks',
          credits: 4,
          mapped_skills: ['Machine Learning', 'Deep Learning', 'Scikit-learn'],
          coverage_status: 'Covered',
          industry_alignment: 'Matches modern AI/ML engineer role requirements.',
        },
        {
          course_code: 'MCA302',
          course_name: 'Cloud Computing Architectures',
          credits: 4,
          mapped_skills: ['Cloud Computing', 'AWS', 'Virtualization'],
          coverage_status: 'Partial',
          industry_alignment: 'Introduces cloud concepts; lacks hands-on multi-cloud deployment (GCP/Azure).',
        },
        {
          course_code: 'MCA303',
          course_name: 'DevOps Practices & Containerization',
          credits: 3,
          mapped_skills: ['Docker', 'Linux', 'CI/CD'],
          coverage_status: 'Partial',
          industry_alignment: 'Covers basic Docker containers; lacks Kubernetes cluster orchestration.',
        },
        {
          course_code: 'MCA304',
          course_name: 'Full-Stack Frameworks Elective',
          credits: 3,
          mapped_skills: ['React', 'Node.js', 'REST API'],
          coverage_status: 'Covered',
          industry_alignment: 'High demand skill for Web and Frontend engineering.',
        },
      ],
    },
    {
      semester: 4,
      title: 'Semester IV — Enterprise Capstone & Industry Internship',
      courses: [
        {
          course_code: 'MCA401',
          course_name: 'Major Capstone Industry Project',
          credits: 12,
          mapped_skills: ['Git', 'Full-Stack Development', 'System Design'],
          coverage_status: 'Covered',
          industry_alignment: 'Production-grade project deployment replicating industry engineering workflows.',
        },
        {
          course_code: 'MCA402',
          course_name: 'Full-Semester Industry Internship',
          credits: 8,
          mapped_skills: ['Enterprise Practice', 'Production Debugging', 'Team Collaboration'],
          coverage_status: 'Covered',
          industry_alignment: 'Direct transition into active workplace teams.',
        },
      ],
    },
  ],
};

export async function getCurriculumMap() {
  try {
    const res = await api.get('/api/curriculum');
    if (res && res.semesters) {
      return { isOffline: false, data: res };
    }
  } catch (err) {
    console.warn('API /api/curriculum down, using fallback:', err);
  }
  return { isOffline: true, data: FALLBACK_CURRICULUM };
}
