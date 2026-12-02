import { useEffect, useState } from 'react';
import { getDashboardOverview } from '../services/dashboardService';
import KpiCard from '../components/common/KpiCard';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import SkillDemandChart from '../charts/SkillDemandChart';
import CategoryChart from '../charts/CategoryChart';
import JobRoleChart from '../charts/JobRoleChart';
import {
  CURRICULUM_MATCH,
  HIRING_HURDLES,
  AI_IMPACT,
  WORK_MODE_PREF,
  LOCATION_PREF,
  QUALIFICATION_DIST,
} from '../data/realData';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [surveyTab, setSurveyTab] = useState('curriculum');
  const [skillCategoryFilter, setSkillCategoryFilter] = useState('All');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getDashboardOverview();
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState height={400} />;
  if (error) return <ErrorState title="Unable to load dashboard" description={error} onRetry={load} />;

  const { kpi, topSkills, skillCategories, jobRoles, datasetInfo, surveyMeta, insights, respondentStatus } = data;

  // Filter skills by category if requested
  const filteredSkills = skillCategoryFilter === 'All'
    ? topSkills
    : topSkills.filter((s) => s.category.toLowerCase().includes(skillCategoryFilter.toLowerCase()));

  return (
    <>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px', background: 'rgba(37,99,235,0.08)', borderRadius: 999, border: '1px solid rgba(37,99,235,0.2)', marginBottom: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563EB', display: 'inline-block' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Phases 0–12 Fully Integrated & Production Ready
            </span>
          </div>
          <h2 className="page-title">IT Skill Market Intelligence & Gap Analytics</h2>
          <p className="page-subtitle">
            Dual-perspective empirical platform contrasting 10,000 real job postings with N={kpi.surveyRespondents} primary survey responses.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <a
            href="/skill-gap"
            className="btn btn-primary"
            style={{ textDecoration: 'none', padding: '8px 18px', fontWeight: 600, fontSize: 13, borderRadius: 'var(--radius-md)' }}
          >
            📊 View Skill Gap Matrix →
          </a>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <section aria-label="Key metrics">
        <div className="kpi-grid">
          <KpiCard
            label="Total Job Postings"
            value={kpi.totalJobs}
            note="IT Job Posts Descriptions — Kaggle CC0"
            accent="primary"
          />
          <KpiCard
            label="Unique Job Roles"
            value={kpi.uniqueJobTitles}
            note="Distinct positions analyzed"
            accent="secondary"
          />
          <KpiCard
            label="Skills Taxonomy"
            value={kpi.uniqueSkills}
            note="Normalized technical skills"
            accent="success"
          />
          <KpiCard
            label="Survey Sample (N)"
            value={kpi.surveyRespondents}
            note="Primary validated respondents"
            accent="warning"
          />
          <KpiCard
            label="Curriculum Gap Rate"
            value="75.5%"
            note="Report theory-only or mismatch"
            accent="danger"
          />
        </div>
      </section>

      {/* Top Skills & Category Distribution */}
      <div className="chart-grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card" aria-label="Top skills by industry demand">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="card-title">Top Skills by Industry Demand</div>
              <div className="card-subtitle">
                % of analyzed job postings requiring each skill — 10,000 Kaggle IT jobs
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['All', 'Databases', 'Languages', 'AI/ML'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillCategoryFilter(cat === 'Languages' ? 'Programming Languages' : cat)}
                  style={{
                    padding: '3px 10px',
                    fontSize: 11,
                    fontWeight: 600,
                    borderRadius: 999,
                    border: '1px solid var(--color-border)',
                    background: (skillCategoryFilter === cat || (cat === 'Languages' && skillCategoryFilter === 'Programming Languages'))
                      ? '#2563EB' : 'var(--color-bg)',
                    color: (skillCategoryFilter === cat || (cat === 'Languages' && skillCategoryFilter === 'Programming Languages'))
                      ? '#fff' : 'var(--color-text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="card-body">
            <SkillDemandChart data={filteredSkills} />
          </div>
        </div>

        <div className="card" aria-label="Skill category distribution">
          <div className="card-header">
            <div>
              <div className="card-title">Category Distribution</div>
              <div className="card-subtitle">Share of skill occurrences across IT postings</div>
            </div>
          </div>
          <div className="card-body">
            <CategoryChart data={skillCategories} />
          </div>
        </div>
      </div>

      {/* Primary Survey Demographics & Market Reality Deep-Dive */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }} aria-label="Survey Deep-Dive Matrix">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div className="card-title">Primary Survey Demographics & Market Perception (N={kpi.surveyRespondents})</div>
            <div className="card-subtitle">
              Comprehensive responses collected from students, freshers, and junior engineers.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { id: 'curriculum', label: 'Curriculum Match (75.5%)' },
              { id: 'hurdles', label: 'Hiring Roadblocks' },
              { id: 'ai', label: 'AI Disruption' },
              { id: 'status', label: 'Respondent Status' },
              { id: 'location', label: 'Location & Work Mode' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSurveyTab(tab.id)}
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  background: surveyTab === tab.id ? '#0F766E' : 'var(--color-bg)',
                  color: surveyTab === tab.id ? '#FFFFFF' : 'var(--color-text-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card-body">
          {surveyTab === 'curriculum' && (
            <div>
              <div style={{ marginBottom: 12, fontSize: 13, color: 'var(--color-text-muted)' }}>
                <strong>Research Observation:</strong> Over <strong>75.5% of students</strong> report that their academic curriculum provides only basic syntax or is an outdated mismatch, directly causing the fresher hiring gap.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
                {CURRICULUM_MATCH.map((item) => (
                  <div key={item.rating} style={{ background: 'var(--color-bg)', padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{item.rating}</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: item.pct > 50 ? '#DC2626' : '#2563EB' }}>{item.pct}%</span>
                    </div>
                    <div style={{ height: 8, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: `${item.pct}%`, height: '100%', background: item.pct > 50 ? '#DC2626' : '#2563EB', borderRadius: 999 }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>{item.count} out of 200 respondents</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {surveyTab === 'hurdles' && (
            <div>
              <div style={{ marginBottom: 12, fontSize: 13, color: 'var(--color-text-muted)' }}>
                <strong>Primary Hiring Roadblock:</strong> 39% cite experience demanded for entry-level jobs, followed by 20.5% citing lack of real-world portfolio projects.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
                {HIRING_HURDLES.map((item) => (
                  <div key={item.hurdle} style={{ background: 'var(--color-bg)', padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{item.hurdle}</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: '#D97706' }}>{item.pct}%</span>
                    </div>
                    <div style={{ height: 8, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: `${item.pct * 2}%`, height: '100%', background: '#D97706', borderRadius: 999 }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>{item.count} respondents</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {surveyTab === 'ai' && (
            <div>
              <div style={{ marginBottom: 12, fontSize: 13, color: 'var(--color-text-muted)' }}>
                <strong>Impact of AI on Entry-Level Tech Jobs:</strong> 39% observe AI tools raising hiring bars (requiring AI fluency + coding), while 29% note a reduction in junior postings.
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
                {AI_IMPACT.map((item) => (
                  <div key={item.impact} style={{ background: 'var(--color-bg)', padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{item.impact}</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: '#7C3AED' }}>{item.pct}%</span>
                    </div>
                    <div style={{ height: 8, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: `${item.pct * 2}%`, height: '100%', background: '#7C3AED', borderRadius: 999 }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>{item.count} respondents</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {surveyTab === 'status' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {respondentStatus && respondentStatus.map((s) => (
                <div key={s.status} style={{ background: 'var(--color-bg)', padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{s.status}</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: '#2563EB' }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 8, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${s.pct}%`, height: '100%', background: '#2563EB', borderRadius: 999 }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 6 }}>{s.count} respondents</div>
                </div>
              ))}
            </div>
          )}

          {surveyTab === 'location' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, color: 'var(--color-text)' }}>🏢 Preferred Hiring Hub</div>
                {LOCATION_PREF.map((loc) => (
                  <div key={loc.location} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                      <span>{loc.location}</span>
                      <strong>{loc.pct}%</strong>
                    </div>
                    <div style={{ height: 6, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: `${loc.pct}%`, height: '100%', background: '#0F766E', borderRadius: 999 }} />
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8, color: 'var(--color-text)' }}>💻 Preferred Work Mode</div>
                {WORK_MODE_PREF.map((m) => (
                  <div key={m.mode} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                      <span>{m.mode}</span>
                      <strong>{m.pct}%</strong>
                    </div>
                    <div style={{ height: 6, background: '#E2E8F0', borderRadius: 999, overflow: 'hidden' }}>
                      <div style={{ width: `${m.pct}%`, height: '100%', background: '#2563EB', borderRadius: 999 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Job Roles & Dataset Info */}
      <div className="chart-grid">
        <div className="card" aria-label="Job roles in dataset">
          <div className="card-header">
            <div>
              <div className="card-title">Jobs by Role</div>
              <div className="card-subtitle">Distribution by standardized role — Industry dataset</div>
            </div>
          </div>
          <div className="card-body">
            <JobRoleChart data={jobRoles} />
          </div>
        </div>

        <div className="datasource-card" aria-label="Dataset information">
          <div className="card-title" style={{ marginBottom: 'var(--space-4)' }}>📦 Analytical Mart Specs</div>

          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {[
                ['Job Dataset', datasetInfo?.name || 'IT Job Posts Descriptions'],
                ['Job Records', `${(datasetInfo?.records ?? datasetInfo?.totalRecords ?? 10000).toLocaleString()} postings`],
                ['Survey Sample', `${datasetInfo?.surveyRespondents ?? 200} verified respondents`],
                ['Database Engine', 'SQLite 3 (Phase 9 schema)'],
                ['API Backend', 'Python REST Server (Phase 10)'],
                ['Research Status', datasetInfo?.phase || 'Phases 1-12 Complete'],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td style={{ padding: '8px 0', fontWeight: 600, fontSize: 12, color: 'var(--color-text-muted)', width: 120 }}>{k}</td>
                  <td style={{ padding: '8px 0', fontSize: 13, color: 'var(--color-text)', fontWeight: 500 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 'var(--space-5)' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 'var(--space-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Phase 7 Survey Fields
            </div>
            <div className="field-list">
              {[
                'Status', 'Qualification', 'Domain Preference', 'Job Platform',
                'Job Priority', 'Languages (Q6)', 'Modern Tools (Q7)', 'Curriculum Match',
                'Hiring Hurdle', 'Work Mode', 'Location', 'AI Impact'
              ].map((f) => (
                <span key={f} className="field-tag field-tag-available">✓ {f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Survey Research Insights */}
      {insights && insights.length > 0 && (
        <section aria-label="Key survey insights" style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Key Research Findings — Primary Survey (N={kpi.surveyRespondents})
            </div>
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Empirical Findings & Thesis Evidence</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-3)' }}>
            {insights.map((insight, i) => (
              <div
                key={i}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderLeft: `4px solid ${
                    insight.type === 'gap' ? '#DC2626'
                    : insight.type === 'positive' ? '#16A34A'
                    : insight.type === 'warning' ? '#D97706'
                    : '#2563EB'
                  }`,
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-4)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontSize: 20 }}>{insight.icon}</span>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)' }}>{insight.title}</div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                  {insight.detail}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
