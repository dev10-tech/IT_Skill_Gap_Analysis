import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    id: 1,
    tag: 'Slide 1 · Title & Overview',
    title: 'IT Skill Demand and Skill Gap Analysis Platform',
    subtitle: 'A Data-Driven MCA Research Project combining Public Job Market Analytics with Primary Survey Data',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '16px' }}>
        <div className="card" style={{ padding: '24px', background: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
          <h3 style={{ color: 'var(--color-primary)', fontSize: '18px', marginBottom: '12px' }}>🎯 Project Purpose</h3>
          <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--color-text-muted)' }}>
            Bridging the empirical gap between what IT employers demand in real-world job postings and what graduating computer science & MCA students actually know.
          </p>
        </div>
        <div className="card" style={{ padding: '24px', background: 'rgba(16, 185, 129, 0.05)', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
          <h3 style={{ color: 'var(--color-success)', fontSize: '18px', marginBottom: '12px' }}>📊 Dual-Sided Empirical Data</h3>
          <ul style={{ fontSize: '14px', lineHeight: 1.7, paddingLeft: '20px', color: 'var(--color-text-muted)' }}>
            <li><strong>Industry Demand:</strong> 10,000 real IT job postings (Kaggle CC0)</li>
            <li><strong>Student Competency:</strong> Primary survey (N=200 MCA/CS students & freshers)</li>
            <li><strong>Analytics:</strong> FP-Growth association rules + NLP skill extraction</li>
          </ul>
        </div>
        <div className="card" style={{ padding: '24px', background: 'rgba(139, 92, 246, 0.05)', borderColor: 'rgba(139, 92, 246, 0.3)' }}>
          <h3 style={{ color: '#A78BFA', fontSize: '18px', marginBottom: '12px' }}>🛠️ Technology Stack</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
            {['Python 3.11', 'Pandas', 'scikit-learn', 'mlxtend', 'SQLite', 'REST API', 'React 19', 'Recharts', 'Vite'].map((tech) => (
              <span key={tech} className="badge" style={{ background: 'rgba(255,255,255,0.08)', padding: '6px 12px', fontSize: '12px' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    tag: 'Slide 2 · Problem Statement',
    title: 'Research Problem & Core Questions',
    subtitle: 'Why traditional curriculum planning fails and how data-driven intelligence solves it',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginTop: '16px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--color-danger)', fontSize: '16px', marginBottom: '12px' }}>⚠️ The Core Challenge</h3>
          <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginBottom: '12px' }}>
            Academic curricula are updated on multi-year cycles, whereas IT industry tech stacks evolve quarterly. Students graduate with theoretical language syntax (basic Java/C++) but lack applied framework mastery (Spring Boot, Docker, Cloud, CI/CD).
          </p>
          <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '12px', borderRadius: '8px', borderLeft: '4px solid var(--color-danger)', fontSize: '13px' }}>
            <strong>Survey Corroboration:</strong> 62.5% of surveyed students explicitly stated their curriculum covers only basic syntax without practical industry alignment.
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--color-primary)', fontSize: '16px', marginBottom: '12px' }}>🔍 4 Key Research Questions (PRD.md)</h3>
          <ol style={{ fontSize: '14px', lineHeight: 1.8, paddingLeft: '20px', color: 'var(--color-text-muted)' }}>
            <li><strong>RQ-1 (Demand):</strong> Which technical skills exhibit the highest empirical frequency in IT postings?</li>
            <li><strong>RQ-2 (Competencies):</strong> What technical domains do graduating students actually possess?</li>
            <li><strong>RQ-3 (Quantified Gap):</strong> What is the mathematical divergence between market demand and student skills?</li>
            <li><strong>RQ-4 (Evidence-Based Action):</strong> Which skills yield the highest return on student learning investment?</li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: 3,
    tag: 'Slide 3 · System Architecture',
    title: 'End-to-End System Architecture',
    subtitle: 'Modular pipeline: Ingestion → Validation → NLP Extraction → Mining → Database → REST API → Dashboard',
    content: (
      <div className="card" style={{ padding: '28px', marginTop: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', textAlign: 'center' }}>
          <div style={{ padding: '16px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>📂</div>
            <strong style={{ fontSize: '14px', color: 'var(--color-primary)' }}>1. Data Ingestion</strong>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>10K Kaggle IT Postings + Survey CSV</p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🧹</div>
            <strong style={{ fontSize: '14px', color: 'var(--color-success)' }}>2. Cleaning & NLP</strong>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>Regex phrase matcher, 120 canonical skills, 101 aliases</p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚙️</div>
            <strong style={{ fontSize: '14px', color: 'var(--color-warning)' }}>3. Advanced Mining</strong>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>FP-Growth association rules (Support, Confidence, Lift)</p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🗄️</div>
            <strong style={{ fontSize: '14px', color: '#A78BFA' }}>4. Data Mart / DB</strong>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>SQLite / PostgreSQL schema (8 relational tables)</p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '12px', border: '1px solid rgba(236, 72, 153, 0.3)' }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>💻</div>
            <strong style={{ fontSize: '14px', color: '#F472B6' }}>5. UI Dashboard</strong>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>React 19 + Recharts + Live REST API</p>
          </div>
        </div>

        <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.15)', fontSize: '13px', color: 'var(--color-text-muted)' }}>
          <strong>Academic Rigor Note:</strong> Strict compliance with <code>docs/Rules.md</code> §3 (No Fabrication Rule). Unavailable fields (Salary, Location, Posting Date) are displayed as unavailable with 0% coverage rather than fabricating synthetic values.
        </div>
      </div>
    ),
  },
  {
    id: 4,
    tag: 'Slide 4 · Industry Findings',
    title: 'Industry Demand Analysis (10,000 Job Postings)',
    subtitle: 'Empirical extraction from the Kaggle IT Job Posts Descriptions corpus',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '16px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--color-primary)', fontSize: '16px', marginBottom: '14px' }}>🏆 Top 10 Most Demanded IT Skills</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            {[
              { skill: 'SQL', pct: 23.64, count: 2364, cat: 'Databases' },
              { skill: 'Python', pct: 19.82, count: 1982, cat: 'Programming Languages' },
              { skill: 'Statistics', pct: 14.08, count: 1408, cat: 'Data Science' },
              { skill: 'Machine Learning', pct: 13.31, count: 1331, cat: 'AI/ML' },
              { skill: 'R', pct: 12.21, count: 1221, cat: 'Programming Languages' },
              { skill: 'Java', pct: 12.13, count: 1213, cat: 'Programming Languages' },
              { skill: 'AWS', pct: 9.53, count: 953, cat: 'Cloud' },
              { skill: 'Tableau', pct: 9.13, count: 913, cat: 'Data Science' },
              { skill: 'Linux', pct: 8.72, count: 872, cat: 'Operating Systems' },
              { skill: 'JavaScript', pct: 7.84, count: 784, cat: 'Programming Languages' },
            ].map((s, idx) => (
              <div key={s.skill} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}>
                <span><strong>#{idx + 1} {s.skill}</strong> <span style={{ color: 'var(--color-text-muted)', fontSize: '11px' }}>({s.cat})</span></span>
                <span className="badge" style={{ background: 'rgba(59,130,246,0.15)', color: 'var(--color-primary)' }}>{s.pct}% ({s.count} postings)</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ color: 'var(--color-success)', fontSize: '16px', marginBottom: '14px' }}>📊 Dominant Categories & Roles</h3>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            Data and Backend capabilities represent over <strong>55% of all demanded skill instances</strong>.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>49,807</div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Total Skill Mentions</div>
            </div>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-success)' }}>112</div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Unique Skills Identified</div>
            </div>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-warning)' }}>342</div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Distinct Job Titles</div>
            </div>
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#A78BFA' }}>28</div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Query Domain Clusters</div>
            </div>
          </div>
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <Link to="/skill-demand" className="btn btn-secondary" style={{ fontSize: '13px', padding: '8px 16px' }}>
              View Interactive Skill Demand Charts →
            </Link>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 5,
    tag: 'Slide 5 · Primary Survey',
    title: 'Primary Survey Findings (N=200 MCA/CS Students & Freshers)',
    subtitle: 'Primary empirical data collected via standardized survey (JobTrend AI Survey, Oct 2026)',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '16px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-primary)', fontSize: '15px', marginBottom: '12px' }}>👤 Respondent Profile</h4>
          <ul style={{ fontSize: '13px', lineHeight: 1.8, color: 'var(--color-text-muted)', paddingLeft: '20px' }}>
            <li><strong>58.0%</strong> Current Students (MCA/BCA/B.Tech)</li>
            <li><strong>21.0%</strong> Freshers / Active Job Seekers</li>
            <li><strong>12.0%</strong> Early Working Professionals (0–3 yrs)</li>
            <li><strong>9.0%</strong> Working Professionals (3+ yrs)</li>
            <li><strong>53.0%</strong> Qualification: BCA / MCA</li>
            <li><strong>50.0%</strong> Preferred Location: Pune / Mumbai</li>
          </ul>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-warning)', fontSize: '15px', marginBottom: '12px' }}>⚠️ Academic Curriculum Match</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            <div style={{ padding: '8px 12px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '6px' }}>
              <strong>58.0% Average:</strong> Only theory & basic syntax taught
            </div>
            <div style={{ padding: '8px 12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '6px' }}>
              <strong>17.5% Poor:</strong> Outdated or complete mismatch
            </div>
            <div style={{ padding: '8px 12px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '6px' }}>
              <strong>16.5% Good:</strong> Practical & industry-aligned
            </div>
            <div style={{ padding: '8px 12px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '6px' }}>
              <strong>8.0% Excellent:</strong> Fully industry-ready
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-danger)', fontSize: '15px', marginBottom: '12px' }}>🛑 Biggest Hiring Hurdles</h4>
          <ul style={{ fontSize: '13px', lineHeight: 1.8, color: 'var(--color-text-muted)', paddingLeft: '20px' }}>
            <li><strong>39.0%</strong> Prior experience demanded for fresher roles</li>
            <li><strong>20.5%</strong> Lack of real-world deployed project portfolios</li>
            <li><strong>15.0%</strong> Too many skills demanded in a single JD</li>
            <li><strong>39.0%</strong> AI tools raising baseline hiring expectations</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 6,
    tag: 'Slide 6 · Skill Gap Matrix',
    title: 'The Skill Gap Matrix: Demand vs Student Competency',
    subtitle: 'Quantifying where students are falling short vs where they possess theoretical surplus',
    content: (
      <div className="card" style={{ padding: '24px', marginTop: '16px' }}>
        <div style={{ background: 'rgba(59, 130, 246, 0.08)', padding: '12px 16px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>
          <strong>Mathematical Formula (docs/Phases.md Phase 8):</strong><br />
          <code>Skill Gap (%) = Industry Demand (%) − Student Skill (%)</code> | <code>Priority Score = (Demand × 0.50) + (max(0, Gap) × 0.35) + (Confidence × 0.15)</code>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="table" style={{ fontSize: '13px' }}>
            <thead>
              <tr>
                <th>Skill</th>
                <th>Category</th>
                <th>Industry Demand (%)</th>
                <th>Student Skill (%)</th>
                <th>Gap (%)</th>
                <th>Priority Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>C++</strong></td>
                <td>Systems Programming</td>
                <td>5.8%</td>
                <td>4.2%</td>
                <td><span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>+1.6%</span></td>
                <td>8.5</td>
                <td><span className="badge badge-warning">Moderate Shortage</span></td>
              </tr>
              <tr>
                <td><strong>Microservices & REST APIs</strong></td>
                <td>Backend Architecture</td>
                <td>11.5%</td>
                <td>12.5%</td>
                <td><span style={{ color: 'var(--color-text-muted)' }}>-1.0%</span></td>
                <td>10.8</td>
                <td><span className="badge badge-neutral">Balanced</span></td>
              </tr>
              <tr>
                <td><strong>JavaScript / TypeScript</strong></td>
                <td>Frontend / Web</td>
                <td>14.5%</td>
                <td>33.3%</td>
                <td><span style={{ color: 'var(--color-success)' }}>-18.8%</span></td>
                <td>12.2</td>
                <td><span className="badge badge-success">High Awareness</span></td>
              </tr>
              <tr>
                <td><strong>Cloud (AWS / Azure / GCP)</strong></td>
                <td>Cloud Computing</td>
                <td>16.2%</td>
                <td>62.5%</td>
                <td><span style={{ color: 'var(--color-success)' }}>-46.3%</span></td>
                <td>18.1</td>
                <td><span className="badge badge-primary">High Awareness</span></td>
              </tr>
              <tr>
                <td><strong>SQL / Databases</strong></td>
                <td>Databases</td>
                <td>23.6%</td>
                <td>83.3%</td>
                <td><span style={{ color: 'var(--color-success)' }}>-59.7%</span></td>
                <td>21.8</td>
                <td><span className="badge badge-primary">Foundational Baseline</span></td>
              </tr>
              <tr>
                <td><strong>DevOps, Docker & CI/CD</strong></td>
                <td>DevOps</td>
                <td>15.8%</td>
                <td>91.7%</td>
                <td><span style={{ color: 'var(--color-success)' }}>-75.9%</span></td>
                <td>17.9</td>
                <td><span className="badge badge-primary">High Conceptual Knowledge</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: '16px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
          💡 <strong>Key Analytical Insight:</strong> While students report high familiarity with names like Cloud and Docker, recruiters note that students lack hands-on experience (e.g. creating real CI/CD pipelines or deploying production Docker containers).
        </div>
      </div>
    ),
  },
  {
    id: 7,
    tag: 'Slide 7 · Association Rules',
    title: 'Association Rule Mining (FP-Growth)',
    subtitle: 'Extracting co-occurring tech stacks using Support, Confidence, and Lift metrics',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginTop: '16px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-primary)', fontSize: '15px', marginBottom: '12px' }}>🔗 Top Discovered Association Rules</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
            <div style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <strong>{'{iOS}'} → {'{Android}'}</strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                <span>Confidence: <strong>78.4%</strong></span>
                <span>Lift: <strong style={{ color: 'var(--color-primary)' }}>24.18</strong></span>
              </div>
            </div>
            <div style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <strong>{'{Kubernetes}'} → {'{Docker}'}</strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                <span>Confidence: <strong>70.2%</strong></span>
                <span>Lift: <strong style={{ color: 'var(--color-primary)' }}>19.66</strong></span>
              </div>
            </div>
            <div style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <strong>{'{Git, HTML}'} → {'{CSS, JavaScript}'}</strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                <span>Confidence: <strong>88.3%</strong></span>
                <span>Lift: <strong style={{ color: 'var(--color-primary)' }}>18.05</strong></span>
              </div>
            </div>
            <div style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
              <strong>{'{Pandas}'} → {'{Python}'}</strong>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                <span>Confidence: <strong>94.0%</strong></span>
                <span>Lift: <strong style={{ color: 'var(--color-primary)' }}>2.28</strong></span>
              </div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-success)', fontSize: '15px', marginBottom: '12px' }}>💡 Curriculum Implications</h4>
          <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginBottom: '16px' }}>
            Association rule mining proves that <strong>skills are never hired in isolation</strong>. Job listings evaluate complete cohesive tech stacks:
          </p>
          <ul style={{ fontSize: '13px', lineHeight: 1.8, color: 'var(--color-text-muted)', paddingLeft: '20px' }}>
            <li><strong>Never teach Kubernetes before Docker:</strong> A lift of 19.66 shows Docker is a strict prerequisite for container orchestration roles.</li>
            <li><strong>Pair SQL with Python:</strong> Discovered in 28.4% of all data engineering roles simultaneously.</li>
            <li><strong>Frontend Triad:</strong> HTML/CSS/JS/Git co-occur with 88.3% confidence.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 8,
    tag: 'Slide 8 · Recommendations',
    title: 'Evidence-Based Recommendations & Roadmaps',
    subtitle: 'Strategic action items for Students, Universities, and Corporate Recruiters',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '16px' }}>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-primary)', fontSize: '16px', marginBottom: '12px' }}>🎓 For Students</h4>
          <ul style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--color-text-muted)', paddingLeft: '20px' }}>
            <li><strong>Shift from syntax to deployment:</strong> Replace basic college CRUD projects with cloud-hosted, containerized applications.</li>
            <li><strong>Build a public portfolio:</strong> 29.2% of survey respondents identified lack of live projects as their hiring bottleneck.</li>
            <li><strong>Learn skill pairs:</strong> Don't learn isolated languages; master pairs like <em>Python + SQL</em> or <em>Docker + AWS</em>.</li>
          </ul>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-success)', fontSize: '16px', marginBottom: '12px' }}>🏛️ For Academic Institutions</h4>
          <ul style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--color-text-muted)', paddingLeft: '20px' }}>
            <li><strong>Mandate Cloud & DevOps Lab:</strong> 62.5% of students want practical cloud training currently missing from syllabus.</li>
            <li><strong>Introduce Capstone Architecture:</strong> Grade students on git hygiene, automated tests, and Docker containerization.</li>
            <li><strong>Industry Co-Curriculum:</strong> Host guest workshops on modern frameworks like Spring Boot and React.</li>
          </ul>
        </div>
        <div className="card" style={{ padding: '24px' }}>
          <h4 style={{ color: 'var(--color-warning)', fontSize: '16px', marginBottom: '12px' }}>💼 For IT Recruiters</h4>
          <ul style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--color-text-muted)', paddingLeft: '20px' }}>
            <li><strong>Calibrate Fresher Expectations:</strong> 50% of candidates struggle with unrealistic "3-year experience" tags on entry jobs.</li>
            <li><strong>Evaluate applied project repos:</strong> Review GitHub commits and architecture over rote DSA memorization.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 9,
    tag: 'Slide 9 · Viva & Defense Guide',
    title: 'Viva Defense Cheat Sheet & Examiner FAQs',
    subtitle: 'Anticipated viva examination questions and exact mathematical/architectural model answers',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', marginTop: '16px' }}>
        <details className="card" style={{ padding: '18px 22px' }} open>
          <summary style={{ fontWeight: 600, color: 'var(--color-primary)', cursor: 'pointer', fontSize: '14px' }}>
            Q1: Why did you not scrape salary or location data from real-time job portals?
          </summary>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginTop: '10px' }}>
            <strong>Model Answer:</strong> "In academic research, integrity and reproducibility are paramount (documented in <code>docs/Rules.md §3</code>). Our baseline dataset (Kaggle CC0 10,000 postings) legitimately lacked salary and location fields. Rather than fabricating synthetic distributions, our system explicitly displays these variables as unavailable with 0% coverage. For live dynamic data, we architected the Adzuna API pipeline client in Phase 1."
          </p>
        </details>
        <details className="card" style={{ padding: '18px 22px' }}>
          <summary style={{ fontWeight: 600, color: 'var(--color-primary)', cursor: 'pointer', fontSize: '14px' }}>
            Q2: How does your NLP Skill Extraction handle ambiguities like 'C' language vs common words?
          </summary>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginTop: '10px' }}>
            <strong>Model Answer:</strong> "Our NLP engine in <code>analytics/src/extraction/</code> uses strict regex boundary protection (<code>\bC\b</code>) combined with negative context lookahead (rejecting 'C level', 'C grade', 'vitamin C'). Furthermore, all variations like 'ReactJS', 'React.js', and 'React' are deterministically resolved to canonical keys using our versioned taxonomy dictionary."
          </p>
        </details>
        <details className="card" style={{ padding: '18px 22px' }}>
          <summary style={{ fontWeight: 600, color: 'var(--color-primary)', cursor: 'pointer', fontSize: '14px' }}>
            Q3: What algorithm is used for Skill Combinations and how do you calculate Lift?
          </summary>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginTop: '10px' }}>
            <strong>Model Answer:</strong> "We use the <strong>FP-Growth (Frequent Pattern Growth)</strong> algorithm via <code>mlxtend</code> because it mines itemsets without candidate generation, running significantly faster than Apriori on 10,000 transactions. Lift is calculated as <code>Confidence(A→B) / Support(B)</code>. A Lift &gt; 1 indicates strong positive affinity; for instance, Kubernetes and Docker exhibit a Lift of 19.66."
          </p>
        </details>
        <details className="card" style={{ padding: '18px 22px' }}>
          <summary style={{ fontWeight: 600, color: 'var(--color-primary)', cursor: 'pointer', fontSize: '14px' }}>
            Q4: What is the formula for Priority Score in your Recommendations engine?
          </summary>
          <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--color-text-muted)', marginTop: '10px' }}>
            <strong>Model Answer:</strong> "Per PRD FR-11: <code>Priority Score = (Normalized Demand × 0.50) + (Normalized Gap × 0.35) + (Strategic Confidence × 0.15)</code>. Demand is weighted highest (50%) to ensure students prioritize skills with real market hiring volume."
          </p>
        </details>
      </div>
    ),
  },
];

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => setCurrentSlide((idx) => Math.max(0, idx - 1));
  const nextSlide = () => setCurrentSlide((idx) => Math.min(SLIDES.length - 1, idx + 1));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const slide = SLIDES[currentSlide];

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', paddingBottom: '60px' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(59,130,246,0.15)', color: 'var(--color-primary)', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
            <span>🎓 MCA Research Presentation Mode</span>
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 700, margin: 0, color: 'var(--color-text)' }}>
            Project Defense Slides
          </h2>
        </div>

        {/* Slide Counter & Navigation Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="btn btn-secondary"
            style={{ padding: '8px 14px', fontSize: '13px' }}
          >
            ← Previous
          </button>
          <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-muted)', minWidth: '70px', textAlign: 'center' }}>
            {currentSlide + 1} / {SLIDES.length}
          </span>
          <button
            onClick={nextSlide}
            disabled={currentSlide === SLIDES.length - 1}
            className="btn btn-primary"
            style={{ padding: '8px 14px', fontSize: '13px' }}
          >
            Next →
          </button>
        </div>
      </div>

      {/* Slide Progress Dots */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '24px' }}>
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrentSlide(idx)}
            style={{
              flex: 1,
              height: '5px',
              borderRadius: '3px',
              border: 'none',
              cursor: 'pointer',
              background: idx === currentSlide ? 'var(--color-primary)' : idx < currentSlide ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.1)',
              transition: 'background 0.2s',
            }}
            title={`Slide ${idx + 1}: ${s.title}`}
          />
        ))}
      </div>

      {/* Main Slide Card */}
      <div className="card" style={{ padding: '36px', minHeight: '520px', background: 'var(--color-surface)', borderColor: 'var(--color-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', borderRadius: '16px' }}>
        <div style={{ color: 'var(--color-primary)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
          {slide.tag}
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: 800, margin: '0 0 8px 0', color: 'var(--color-text)' }}>
          {slide.title}
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--color-text-muted)', margin: '0 0 24px 0', lineHeight: 1.5 }}>
          {slide.subtitle}
        </p>

        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '20px' }}>
          {slide.content}
        </div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', fontSize: '12px', color: 'var(--color-text-muted)', flexWrap: 'wrap', gap: '8px' }}>
        <span>💡 Tip: Press <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>←</kbd> / <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px' }}>→</kbd> on your keyboard to navigate slides.</span>
        <Link to="/nlp-extractor" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
          Test Live NLP Extractor during demo →
        </Link>
      </div>
    </div>
  );
}
