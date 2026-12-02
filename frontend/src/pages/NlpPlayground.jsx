import React, { useState, useMemo } from 'react';

const SAMPLE_POSTINGS = {
  fullstack: {
    title: 'Senior Full Stack Engineer',
    text: `We are looking for a Senior Full Stack Engineer to join our core product team.
Key Responsibilities:
- Build responsive, accessible user interfaces using React.js, TypeScript, and Tailwind CSS.
- Architect high-throughput microservices using Node.js and Express.js, with REST APIs and GraphQL endpoints.
- Manage relational database schemas on PostgreSQL and caching layers using Redis.
- Deploy containerized services with Docker to AWS cloud infrastructure.
- Write robust unit and integration tests using Jest and Cypress.
Qualifications:
- 4+ years of professional experience with JS / TypeScript and modern web frameworks.
- Strong SQL proficiency and experience with Spring Boot or Python is a plus.`
  },
  devops: {
    title: 'Cloud DevOps / Platform Engineer',
    text: `Seeking a Platform / DevOps Engineer to accelerate our cloud infrastructure automation.
Responsibilities:
- Build and maintain multi-region Kubernetes (k8s) clusters on AWS and Azure.
- Implement automated CI/CD pipelines using GitHub Actions, GitLab CI, and Jenkins.
- Provision infrastructure as code (IaC) using Terraform and Ansible.
- Containerize legacy services with Docker and monitor cluster health using Prometheus and Grafana.
- Maintain Linux server fleets and write automation scripts in Python, Bash, or Go.
Requirements:
- Proven experience with Docker, k8s, AWS, and modern Cloud observability stacks.`
  },
  dataml: {
    title: 'Data Engineer / Machine Learning Specialist',
    text: `Our data intelligence team is seeking a Data Engineer / Machine Learning Specialist.
Requirements:
- Strong programming background in Python (Python 3) and Scala.
- Advanced SQL querying, data warehouse design on PostgreSQL, and distributed processing on Spark.
- Experience building predictive models using Machine Learning, PyTorch, and TensorFlow.
- Experience orchestrating data pipelines with Airflow and managing NoSQL storage with MongoDB.
- Exposure to cloud data platforms (GCP or AWS) and Docker containerization.`
  },
  csharp_cpp: {
    title: 'Systems & Backend Software Engineer',
    text: `Leading financial trading platform looking for high-performance software developers.
Requirements:
- Deep expertise in C++ (C++17/20) and low-latency system design.
- Experience with C# and .NET Core backend services.
- Knowledge of REST API design, JSON serialization, and multithreading.
- Solid understanding of relational databases including SQL Server and MySQL.`
  }
};

// Client-side rule taxonomy mirror matching Python Phase 3/4 definitions
const CLIENT_TAXONOMY = [
  { canonical: 'Python', category: 'Programming Languages', aliases: ['Python 3', 'Python3'] },
  { canonical: 'Java', category: 'Programming Languages', aliases: ['Java SE'] },
  { canonical: 'JavaScript', category: 'Programming Languages', aliases: ['JS', 'Javascript', 'Java Script'] },
  { canonical: 'TypeScript', category: 'Programming Languages', aliases: ['TS', 'Type Script'] },
  { canonical: 'C++', category: 'Programming Languages', aliases: ['CPP', 'C Plus Plus'] },
  { canonical: 'C#', category: 'Programming Languages', aliases: ['CSharp', 'C Sharp'] },
  { canonical: 'Go', category: 'Programming Languages', aliases: ['Golang', 'Go Language'], caseSensitive: true },
  { canonical: 'Rust', category: 'Programming Languages', aliases: [] },
  { canonical: 'Scala', category: 'Programming Languages', aliases: [] },
  { canonical: 'PHP', category: 'Programming Languages', aliases: [] },

  { canonical: 'React', category: 'Frontend', aliases: ['ReactJS', 'React.js', 'React JS'] },
  { canonical: 'Vue.js', category: 'Frontend', aliases: ['Vue', 'VueJS', 'Vue JS'] },
  { canonical: 'Angular', category: 'Frontend', aliases: [] },
  { canonical: 'Next.js', category: 'Frontend', aliases: ['NextJS', 'Next JS'] },
  { canonical: 'Tailwind CSS', category: 'Frontend', aliases: ['Tailwind', 'TailwindCSS'] },
  { canonical: 'HTML', category: 'Frontend', aliases: ['HTML5'] },
  { canonical: 'CSS', category: 'Frontend', aliases: ['CSS3'] },

  { canonical: 'Node.js', category: 'Backend', aliases: ['NodeJS', 'Node JS'] },
  { canonical: 'Express.js', category: 'Backend', aliases: ['ExpressJS', 'Express JS'] },
  { canonical: 'Spring Boot', category: 'Backend', aliases: ['SpringBoot'] },
  { canonical: 'Spring', category: 'Backend', aliases: ['Spring Framework'] },
  { canonical: 'Django', category: 'Backend', aliases: [] },
  { canonical: 'FastAPI', category: 'Backend', aliases: ['Fast API'] },
  { canonical: '.NET', category: 'Backend', aliases: ['.NET Core', 'DotNet', 'Dot Net'] },

  { canonical: 'PostgreSQL', category: 'Databases', aliases: ['Postgres', 'Postgre SQL'] },
  { canonical: 'MySQL', category: 'Databases', aliases: ['My SQL'] },
  { canonical: 'MongoDB', category: 'Databases', aliases: ['Mongo'] },
  { canonical: 'Redis', category: 'Databases', aliases: [] },
  { canonical: 'SQL', category: 'Databases', aliases: ['Structured Query Language'] },
  { canonical: 'SQL Server', category: 'Databases', aliases: ['MSSQL'] },

  { canonical: 'AWS', category: 'Cloud', aliases: ['Amazon Web Services'] },
  { canonical: 'Azure', category: 'Cloud', aliases: ['Microsoft Azure'] },
  { canonical: 'GCP', category: 'Cloud', aliases: ['Google Cloud Platform', 'Google Cloud'] },

  { canonical: 'Docker', category: 'DevOps', aliases: ['Containers'] },
  { canonical: 'Kubernetes', category: 'DevOps', aliases: ['k8s', 'K8s'] },
  { canonical: 'CI/CD', category: 'DevOps', aliases: ['CICD', 'Continuous Integration'] },
  { canonical: 'Jenkins', category: 'DevOps', aliases: [] },
  { canonical: 'Terraform', category: 'DevOps', aliases: [] },
  { canonical: 'Ansible', category: 'DevOps', aliases: [] },
  { canonical: 'Git', category: 'DevOps', aliases: ['GitHub', 'GitLab'] },

  { canonical: 'REST API', category: 'Web', aliases: ['REST APIs', 'RESTful API'] },
  { canonical: 'GraphQL', category: 'Web', aliases: [] },

  { canonical: 'Machine Learning', category: 'AI/ML', aliases: ['ML'] },
  { canonical: 'PyTorch', category: 'AI/ML', aliases: [] },
  { canonical: 'TensorFlow', category: 'AI/ML', aliases: [] },
  { canonical: 'Spark', category: 'Data Engineering', aliases: ['Apache Spark'] },
  { canonical: 'Airflow', category: 'Data Engineering', aliases: ['Apache Airflow'] },
];

const CATEGORY_COLORS = {
  'Programming Languages': { bg: '#EFF6FF', text: '#1D4ED8', border: '#BFDBFE' },
  'Frontend': { bg: '#ECFDF5', text: '#047857', border: '#A7F3D0' },
  'Backend': { bg: '#FDF2F8', text: '#BE185D', border: '#FBCFE8' },
  'Databases': { bg: '#F0FDFA', text: '#0F766E', border: '#99F6E4' },
  'Cloud': { bg: '#FAF5FF', text: '#7E22CE', border: '#E9D5FF' },
  'DevOps': { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
  'AI/ML': { bg: '#ECFEFF', text: '#0E7490', border: '#A5F3FC' },
  'Data Engineering': { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' },
  'Web': { bg: '#F8FAFC', text: '#334155', border: '#CBD5E1' },
};

function extractSkillsClient(text) {
  if (!text) return [];

  // Compile list of terms with length descending
  const termList = [];
  CLIENT_TAXONOMY.forEach((item) => {
    termList.push({
      term: item.canonical,
      canonical: item.canonical,
      category: item.category,
      method: 'exact_canonical',
      confidence: 1.0,
      caseSensitive: item.caseSensitive || false,
    });
    item.aliases.forEach((alias) => {
      if (alias.toLowerCase() !== item.canonical.toLowerCase()) {
        termList.push({
          term: alias,
          canonical: item.canonical,
          category: item.category,
          method: 'alias_match',
          confidence: 0.95,
          caseSensitive: item.caseSensitive || false,
        });
      }
    });
  });

  termList.sort((a, b) => b.term.length - a.term.length);

  const occupiedSpans = [];
  const matches = [];

  termList.forEach(({ term, canonical, category, method, confidence, caseSensitive }) => {
    // Regex boundary builder
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const left = /^[A-Za-z0-9]/.test(term) ? '(?<![A-Za-z0-9_])' : '(?<!\\S)';
    let right = '(?![A-Za-z0-9_])';
    if (term.endsWith('+')) right = '(?![A-Za-z0-9_+])';
    else if (term.endsWith('#')) right = '(?![A-Za-z0-9_#])';
    else if (!/[A-Za-z0-9]$/.test(term)) right = '(?!\\S)';

    const flags = caseSensitive ? 'g' : 'gi';
    const regex = new RegExp(`${left}${escaped}${right}`, flags);

    let match;
    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;

      // Disambiguation for "Go": skip if all lowercase and surrounded by common verbs
      if (term === 'Go' && match[0] === 'go') continue;

      const overlaps = occupiedSpans.some(([s, e]) => start < e && end > s);
      if (!overlaps) {
        occupiedSpans.push([start, end]);
        matches.push({
          canonical,
          category,
          matchedText: match[0],
          start,
          end,
          method,
          confidence,
        });
      }
    }
  });

  return matches.sort((a, b) => a.start - b.start);
}

export default function NlpPlayground() {
  const [selectedTemplate, setSelectedTemplate] = useState('fullstack');
  const [inputText, setInputText] = useState(SAMPLE_POSTINGS.fullstack.text);
  const [activeTab, setActiveTab] = useState('table'); // 'table' | 'highlight'

  const handleTemplateChange = (key) => {
    setSelectedTemplate(key);
    setInputText(SAMPLE_POSTINGS[key].text);
  };

  const matches = useMemo(() => extractSkillsClient(inputText), [inputText]);

  // Aggregate stats
  const uniqueSkills = useMemo(() => {
    const map = new Map();
    matches.forEach((m) => {
      if (!map.has(m.canonical)) {
        map.set(m.canonical, {
          canonical: m.canonical,
          category: m.category,
          count: 1,
          methods: [m.method],
          matchedForms: [m.matchedText],
          confidence: m.confidence,
        });
      } else {
        const item = map.get(m.canonical);
        item.count += 1;
        if (!item.matchedForms.includes(m.matchedText)) item.matchedForms.push(m.matchedText);
      }
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [matches]);

  const uniqueCategories = useMemo(() => {
    const set = new Set(uniqueSkills.map((s) => s.category));
    return Array.from(set);
  }, [uniqueSkills]);

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">NLP Skill Extraction Playground</h2>
        <p className="page-subtitle">
          Phase 4 Demonstration — Interactive rule-based phrase matching, alias normalization (e.g. k8s → Kubernetes), and category mapping on job descriptions.
        </p>
      </div>

      {/* Phase 4 Live Status Banner */}
      <div className="phase-status-card" role="region" aria-label="Research Phase Progress">
        <div className="phase-status-card-glow" />
        <div style={{ zIndex: 1 }}>
          <div className="phase-status-label">Active Research Stage</div>
          <div className="phase-status-title">Phase 4: NLP Skill Extraction Engine</div>
          <div className="phase-status-desc">
            Rule-based phrase matching, alias resolution, boundary-safe symbols (C++, C#, .NET), and category mapping per PRD §FR-04.
          </div>
        </div>
        <div className="phase-steps" style={{ zIndex: 1 }}>
          <span className="phase-pill phase-pill-done">✓ Phase 1: Problem</span>
          <span className="phase-pill phase-pill-done">✓ Phase 2: Pipeline</span>
          <span className="phase-pill phase-pill-done">✓ Phase 3: Taxonomy</span>
          <span className="phase-pill phase-pill-active">● Phase 4: NLP Extraction</span>
        </div>
      </div>

      {/* Template Selector & Input Box */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Job Description Input</div>
            <div className="card-subtitle">Choose a preloaded template or type/paste your own text</div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {Object.keys(SAMPLE_POSTINGS).map((key) => (
              <button
                key={key}
                type="button"
                className={`btn ${selectedTemplate === key ? 'btn-primary' : 'btn-outline'}`}
                style={{ padding: '4px 12px', fontSize: '12px' }}
                onClick={() => handleTemplateChange(key)}
              >
                {SAMPLE_POSTINGS[key].title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
        <div className="card-body">
          <textarea
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setSelectedTemplate('');
            }}
            rows={7}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              fontFamily: 'monospace',
              fontSize: '13px',
              lineHeight: '1.6',
              resize: 'vertical',
              color: 'var(--color-text)',
              backgroundColor: 'var(--color-bg)',
              outline: 'none',
            }}
            placeholder="Paste raw job description here..."
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
              {inputText.length} characters &nbsp;|&nbsp; {inputText.split(/\s+/).filter(Boolean).length} words
            </span>
            <button
              type="button"
              className="btn btn-primary"
              style={{ fontSize: '12px', padding: '4px 14px' }}
              onClick={() => setInputText(inputText)}
            >
              ⚡ Re-run Extraction
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="kpi-grid" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="kpi-card">
          <div className="kpi-card-icon primary" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div className="kpi-card-body">
            <div className="kpi-card-label">Total Mentions</div>
            <div className="kpi-card-value">{matches.length}</div>
            <div className="kpi-card-note">In current text</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-icon secondary" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div className="kpi-card-body">
            <div className="kpi-card-label">Unique Skills</div>
            <div className="kpi-card-value">{uniqueSkills.length}</div>
            <div className="kpi-card-note">Canonical skills</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-icon success" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div className="kpi-card-body">
            <div className="kpi-card-label">Categories</div>
            <div className="kpi-card-value">{uniqueCategories.length}</div>
            <div className="kpi-card-note">Active domains</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-card-icon warning" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <div className="kpi-card-body">
            <div className="kpi-card-label">Avg Confidence</div>
            <div className="kpi-card-value">
              {matches.length > 0 ? `${((matches.reduce((acc, m) => acc + m.confidence, 0) / matches.length) * 100).toFixed(0)}%` : '—'}
            </div>
            <div className="kpi-card-note">Rule precision</div>
          </div>
        </div>
      </div>

      {/* Extraction Results */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Extracted Skills Breakdown</div>
            <div className="card-subtitle">Detailed extraction metadata, alias mapping, and confidence scores</div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              type="button"
              className={`btn ${activeTab === 'table' ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '4px 12px', fontSize: '12px' }}
              onClick={() => setActiveTab('table')}
            >
              📋 Table View
            </button>
            <button
              type="button"
              className={`btn ${activeTab === 'highlight' ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '4px 12px', fontSize: '12px' }}
              onClick={() => setActiveTab('highlight')}
            >
              🏷️ Skill Chips View
            </button>
          </div>
        </div>
        <div className="card-body" style={{ padding: activeTab === 'table' ? 0 : 'var(--space-5)' }}>
          {activeTab === 'table' ? (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Canonical Skill</th>
                    <th>Category</th>
                    <th>Matched In Text</th>
                    <th>Method</th>
                    <th>Confidence</th>
                    <th>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {uniqueSkills.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--color-text-muted)' }}>
                        No recognized taxonomy skills found in the text.
                      </td>
                    </tr>
                  ) : (
                    uniqueSkills.map((s) => {
                      const color = CATEGORY_COLORS[s.category] || { bg: '#F1F5F9', text: '#475569', border: '#CBD5E1' };
                      return (
                        <tr key={s.canonical}>
                          <td>
                            <strong>{s.canonical}</strong>
                          </td>
                          <td>
                            <span
                              style={{
                                display: 'inline-block',
                                padding: '2px 8px',
                                borderRadius: '4px',
                                fontSize: '11px',
                                fontWeight: 600,
                                backgroundColor: color.bg,
                                color: color.text,
                                border: `1px solid ${color.border}`,
                              }}
                            >
                              {s.category}
                            </span>
                          </td>
                          <td>
                            <span style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text)' }}>
                              {s.matchedForms.join(', ')}
                            </span>
                          </td>
                          <td>
                            <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
                              {s.methods.join(', ')}
                            </span>
                          </td>
                          <td>
                            <span style={{ fontWeight: 700, color: s.confidence >= 1.0 ? '#16A34A' : '#2563EB' }}>
                              {(s.confidence * 100).toFixed(0)}%
                            </span>
                          </td>
                          <td>
                            <span className="badge badge-info">{s.count}</span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Extracted Skills by Category:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {uniqueSkills.map((s) => {
                  const color = CATEGORY_COLORS[s.category] || { bg: '#F1F5F9', text: '#475569', border: '#CBD5E1' };
                  return (
                    <span
                      key={s.canonical}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 12px',
                        borderRadius: '999px',
                        fontSize: '13px',
                        fontWeight: 600,
                        backgroundColor: color.bg,
                        color: color.text,
                        border: `1px solid ${color.border}`,
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                      }}
                    >
                      <span>{s.canonical}</span>
                      <span
                        style={{
                          backgroundColor: color.text,
                          color: '#fff',
                          borderRadius: '999px',
                          padding: '1px 6px',
                          fontSize: '10px',
                        }}
                      >
                        {s.count}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
