import { DATASET_INFO } from '../data/realData';

const PIPELINE_STEPS = [
  {
    icon: '📥',
    title: 'Public Job Data (Phase 1)',
    desc: 'IT Job Posts Descriptions dataset (Kaggle, CC0, 10,000 records). Fields: ID, Query, Job Title, Description.',
    status: 'complete',
  },
  {
    icon: '🧹',
    title: 'Data Cleaning Pipeline (Phase 2)',
    desc: 'Encoding normalization, HTML stripping, whitespace normalization, exact duplicate detection, and text cleaning into jobs_clean.csv.',
    status: 'complete',
  },
  {
    icon: '📚',
    title: 'Skill Taxonomy (Phase 3)',
    desc: 'Controlled canonical IT skill dictionary with 120 canonical skills, categories, aliases, and normalization rules.',
    status: 'complete',
  },
  {
    icon: '🔍',
    title: 'NLP Skill Extraction (Phase 4)',
    desc: 'Phrase matching, alias dictionary normalization, and TF-IDF term validation extracting skills from 10,000 job descriptions.',
    status: 'complete',
  },
  {
    icon: '📈',
    title: 'Exploratory Data Analysis (Phase 5)',
    desc: 'Corpus profiling across 10,000 postings, frequency distributions, title normalization, and missing variable quantification.',
    status: 'complete',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics & Mining (Phase 6)',
    desc: 'Frequency analysis, category rankings, and association rules mining (FP-Growth with 1,480 itemsets and 7,712 rules).',
    status: 'complete',
  },
  {
    icon: '📝',
    title: 'Primary Survey (Phase 7)',
    desc: 'Anonymized technical survey of N=200 respondents across students, freshers, and professionals assessing languages, tools, curriculum match, and AI impact.',
    status: 'complete',
  },
  {
    icon: '🎯',
    title: 'Skill Gap Analysis (Phase 8)',
    desc: 'Empirical calculation: Gap % = Industry Demand % − Student Skill % for all 16 surveyed domains, quantified across N=200 responses.',
    status: 'complete',
  },
  {
    icon: '🗄️',
    title: 'Relational Database Data Mart (Phase 9)',
    desc: 'Populated SQLite database (skillgap.db) with 8 normalized tables, role clusters, foreign key constraints, and automated CSV exporters.',
    status: 'complete',
  },
  {
    icon: '⚡',
    title: 'REST API Backend Server (Phase 10)',
    desc: 'Lightweight, zero-dependency Python REST API on port 8080 serving 18 dedicated endpoints with full CORS support.',
    status: 'complete',
  },
  {
    icon: '💻',
    title: 'Interactive React 19 Dashboard (Phase 11)',
    desc: '17 analytical views with Recharts 3, live NLP extractor playground, radar chart readiness, and fullscreen viva presentation mode.',
    status: 'complete',
  },
  {
    icon: '🔗',
    title: 'End-to-End System Integration (Phase 12)',
    desc: 'Verified multi-tier pipeline connecting SQLite data mart, Python REST API, and React frontend with offline fallback resilience.',
    status: 'complete',
  },
];

const STATUS_COLORS = {
  complete:    { bg: '#F0FDF4', text: '#166534', border: '#BBF7D0', label: '✓ Complete' },
  'in-progress': { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A', label: '⟳ In Progress' },
  pending:     { bg: '#F8FAFC', text: '#64748B', border: '#E2E8F0', label: '○ Pending' },
};

const LIMITATIONS = [
  {
    icon: '🗺️',
    title: 'No Location Data',
    desc: 'The baseline dataset does not contain geographic information. Location analysis is unavailable until a supplementary source is integrated.',
  },
  {
    icon: '💰',
    title: 'No Salary Data',
    desc: 'The baseline dataset does not contain salary fields. Salary analysis is unavailable until a source with compensation data is integrated.',
  },
  {
    icon: '📅',
    title: 'No Posting Dates',
    desc: 'The baseline dataset does not contain posting dates. Trend analysis cannot be performed without reliable temporal data.',
  },
  {
    icon: '🏢',
    title: 'No Company Information',
    desc: 'Company names are not available in the source dataset. Company-based analysis is not possible with the current data.',
  },
  {
    icon: '🎓',
    title: 'Dataset Coverage Bias',
    desc: 'The dataset contains IT-focused job postings only. Results reflect IT sector patterns and may not generalize to other industries.',
  },
  {
    icon: '📊',
    title: 'Survey Sample Size',
    desc: 'Primary survey has not yet been conducted. Skill gap analysis currently uses demo values only.',
  },
  {
    icon: '🔬',
    title: 'Skill Extraction Limitations',
    desc: 'Phrase-matching based extraction may miss implicitly stated skills or include false positives. Precision and recall will be measured during Phase 13 (Testing).',
  },
  {
    icon: '📖',
    title: 'Correlation vs Causation',
    desc: 'All associations in this system are observed correlations in the analyzed dataset, not causal relationships. A skill associated with high demand does not guarantee employment.',
  },
];

export default function Methodology() {
  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Methodology</h2>
        <p className="page-subtitle">
          Research transparency: data sources, processing pipeline, formulas, and known limitations.
        </p>
      </div>

      {/* Data Sources */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">📦 Data Sources</div>
            <div className="card-subtitle">All datasets used in this research project</div>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table aria-label="Data sources">
              <thead>
                <tr>
                  <th>Dataset</th>
                  <th>Source</th>
                  <th>License</th>
                  <th>Records</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>{DATASET_INFO.name}</strong></td>
                  <td>{DATASET_INFO.source}</td>
                  <td>{DATASET_INFO.license}</td>
                  <td>{DATASET_INFO.records.toLocaleString()}</td>
                  <td>
                    <span className="priority-badge priority-low">Active</span>
                  </td>
                </tr>
                <tr>
                  <td><strong>IT Skills from Jobs</strong></td>
                  <td>Kaggle</td>
                  <td>Apache 2.0</td>
                  <td>—</td>
                  <td>
                    <span className="priority-badge priority-none">Optional / Validation</span>
                  </td>
                </tr>
                <tr>
                  <td><strong>Adzuna API</strong></td>
                  <td>Adzuna</td>
                  <td>API Terms</td>
                  <td>Live</td>
                  <td>
                    <span className="priority-badge priority-none">Requires API key</span>
                  </td>
                </tr>
                <tr>
                  <td><strong>Primary Survey</strong></td>
                  <td>Google Forms</td>
                  <td>Own research</td>
                  <td>Pending</td>
                  <td>
                    <span className="priority-badge priority-medium">Phase 7</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pipeline */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">⚙️ Processing Pipeline</div>
            <div className="card-subtitle">End-to-end data flow from raw data to dashboard</div>
          </div>
        </div>
        <div className="card-body">
          <div className="pipeline">
            {PIPELINE_STEPS.map((step, i) => {
              const sc = STATUS_COLORS[step.status];
              return (
                <div key={i} className="pipeline-step">
                  <div className="pipeline-step-icon" style={{
                    background: step.status === 'complete' ? 'var(--color-success)' :
                                step.status === 'in-progress' ? 'var(--color-warning)' :
                                'var(--color-text-muted)',
                    fontSize: 20,
                  }}>
                    {step.icon}
                  </div>
                  <div className="pipeline-step-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                      <div className="pipeline-step-title">{step.title}</div>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: '1px 8px',
                        borderRadius: 999, background: sc.bg, color: sc.text, border: `1px solid ${sc.border}`,
                      }}>
                        {sc.label}
                      </span>
                    </div>
                    <div className="pipeline-step-desc">{step.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Formulas */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">📐 Analysis Formulas</div>
            <div className="card-subtitle">Exact formulas used for skill demand, gap, and recommendations</div>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
            {[
              {
                label: 'Industry Demand %',
                formula: 'Jobs requiring skill ÷ Total eligible jobs × 100',
                note: 'Denominator is always stated in results.',
              },
              {
                label: 'Student Skill %',
                formula: 'Respondents possessing skill ÷ Total eligible respondents × 100',
                note: 'Based on primary survey data (Phase 7).',
              },
              {
                label: 'Skill Gap',
                formula: 'Industry Demand % − Student Skill %',
                note: 'Positive = industry demands more than students possess. This is an observed comparison, not a causal measure.',
              },
              {
                label: 'Priority Score',
                formula: 'Normalized Demand × 0.50 + Normalized Gap × 0.35 + Normalized Trend × 0.15',
                note: 'Trend component excluded if posting dates unavailable — remaining components re-normalized.',
              },
            ].map((item) => (
              <div key={item.label} style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-4)',
              }}>
                <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                  {item.label}
                </div>
                <div style={{
                  fontFamily: 'monospace',
                  fontSize: 14,
                  color: 'var(--color-primary)',
                  background: '#EFF6FF',
                  padding: 'var(--space-2) var(--space-3)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: 'var(--space-2)',
                }}>
                  {item.formula}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Field Availability */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">🗂️ Current Dataset Field Availability</div>
            <div className="card-subtitle">IT Job Posts Descriptions (Kaggle CC0, 10,000 records)</div>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)', color: 'var(--color-success)' }}>
                ✓ Available Fields
              </div>
              <div className="field-list">
                {DATASET_INFO.fields.map((f) => (
                  <span key={f} className="field-tag field-tag-available">✓ {f}</span>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)', color: 'var(--color-danger)' }}>
                ✗ Currently Unavailable
              </div>
              <div className="field-list">
                {DATASET_INFO.missingFields.map((f) => (
                  <span key={f} className="field-tag field-tag-missing">✗ {f}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Limitations */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">⚠️ Known Limitations</div>
            <div className="card-subtitle">Research transparency — what this system cannot do with the current data</div>
          </div>
        </div>
        <div className="card-body">
          {LIMITATIONS.map((lim) => (
            <div key={lim.title} className="limitation-item">
              <span className="limitation-icon">{lim.icon}</span>
              <div>
                <div className="limitation-title">{lim.title}</div>
                <div className="limitation-desc">{lim.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
