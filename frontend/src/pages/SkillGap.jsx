import { useEffect, useState, useMemo } from 'react';
import { getSkillGap } from '../services/skillGapService';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import SkillGapChart from '../charts/SkillGapChart';
import RadarSkillChart from '../charts/RadarSkillChart';

const CATEGORY_COLORS = {
  Databases: 'chip-db',
  'Cloud Computing': 'chip-cloud',
  DevOps: 'chip-devops',
  'AI / ML': 'chip-aiml',
  'Data Engineering': 'chip-ds',
  'Programming Languages': 'chip-lang',
  'Backend Architecture': 'chip-be',
  'Frontend / Web': 'chip-fe',
  'Full-Stack Frameworks': 'chip-fe',
  'Testing / QA': 'chip-other',
  Cybersecurity: 'chip-other',
  'Systems Programming': 'chip-other',
  'Modern Systems': 'chip-other',
  'Enterprise Platforms': 'chip-other',
  'Web Development': 'chip-other',
};

export default function SkillGap() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chartView, setChartView] = useState('bar');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSkill, setExpandedSkill] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getSkillGap();
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load skill gap data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const { gapData, surveyMeta } = data || { gapData: [], surveyMeta: { respondents: 200 } };

  // Filtered skills based on tab and search
  const filteredSkills = useMemo(() => {
    return gapData.filter((item) => {
      const matchesSearch =
        item.skill.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      if (selectedStatus === 'all') return true;
      if (selectedStatus === 'high-priority') return item.priority === 'High';
      if (selectedStatus === 'surplus') return item.status === 'Student Surplus';
      if (selectedStatus === 'balanced') return item.status === 'Balanced';
      return true;
    });
  }, [gapData, searchQuery, selectedStatus]);

  if (loading) return <LoadingState height={400} />;
  if (error) return <ErrorState title="Unable to load skill gap data" description={error} onRetry={load} />;

  const highPriorityCount = gapData.filter((d) => d.priority === 'High').length;
  const surplusCount = gapData.filter((d) => d.status === 'Student Surplus').length;
  const balancedCount = gapData.filter((d) => d.status === 'Balanced').length;

  const avgStudentSkill = (gapData.reduce((acc, d) => acc + d.studentSkill, 0) / (gapData.length || 1)).toFixed(1);
  const avgIndustryDemand = (gapData.reduce((acc, d) => acc + d.industryDemand, 0) / (gapData.length || 1)).toFixed(1);

  return (
    <>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px', background: 'rgba(37,99,235,0.08)', borderRadius: 999, border: '1px solid rgba(37,99,235,0.2)', marginBottom: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563EB', display: 'inline-block' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Phase 8 Analytical Engine Active
            </span>
          </div>
          <h2 className="page-title">Industry Demand vs Student Skill Gap</h2>
          <p className="page-subtitle">
            Quantitative analysis contrasting empirical job postings (10,000 Kaggle IT jobs) with primary survey capability profiles (N={surveyMeta.respondents}).
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(16,185,129,0.05))',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}>
            <span style={{ fontSize: 20 }}>🎓</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#166534', textTransform: 'uppercase' }}>Validated Baseline</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#14532D' }}>N={surveyMeta.respondents} Respondents</div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary KPI Ribbon */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 'var(--space-4)',
        marginBottom: 'var(--space-6)',
      }}>
        <div className="card" style={{ padding: 'var(--space-4)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #2563EB, #60A5FA)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Avg Student Skill</span>
            <span style={{ fontSize: 18 }}>👨‍🎓</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#2563EB', margin: '4px 0' }}>{avgStudentSkill}%</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>High foundational language awareness</div>
        </div>

        <div className="card" style={{ padding: 'var(--space-4)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #0F766E, #14B8A6)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Avg Industry Demand</span>
            <span style={{ fontSize: 18 }}>💼</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#0F766E', margin: '4px 0' }}>{avgIndustryDemand}%</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Baseline across 10,000 job descriptions</div>
        </div>

        <div className="card" style={{ padding: 'var(--space-4)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #D97706, #F59E0B)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Strategic High Priority</span>
            <span style={{ fontSize: 18 }}>🔥</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#D97706', margin: '4px 0' }}>{highPriorityCount} Skills</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Cloud, DevOps, AI, and Big Data</div>
        </div>

        <div className="card" style={{ padding: 'var(--space-4)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, #16A34A, #22C55E)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Curriculum Gap Signal</span>
            <span style={{ fontSize: 18 }}>⚠️</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#16A34A', margin: '4px 0' }}>75.5%</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Report theory-only syllabus in survey</div>
        </div>
      </div>

      {/* Interactive Filter & Search Bar */}
      <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: '12px 18px',
        marginBottom: 'var(--space-5)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        boxShadow: 'var(--shadow-sm)',
      }}>
        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: `All Skills (${gapData.length})` },
            { id: 'high-priority', label: `High Priority (${highPriorityCount})` },
            { id: 'surplus', label: `Student Surplus (${surplusCount})` },
            { id: 'balanced', label: `Balanced / Emerging (${balancedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedStatus(tab.id)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: 12,
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: selectedStatus === tab.id ? '#2563EB' : 'var(--color-bg)',
                color: selectedStatus === tab.id ? '#FFFFFF' : 'var(--color-text-muted)',
                boxShadow: selectedStatus === tab.id ? '0 2px 8px rgba(37,99,235,0.3)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 220 }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)', fontSize: 13 }}>🔍</span>
            <input
              type="text"
              placeholder="Search skill or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '7px 12px 7px 32px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-bg)',
                fontSize: 13,
                color: 'var(--color-text)',
                outline: 'none',
              }}
            />
          </div>
        </div>
      </div>

      {/* Visual Analytics Chart View */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }} aria-label="Skill gap comparison chart">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="card-title">
              {chartView === 'bar' ? 'Industry Demand vs Student Skill (Comparative Bar Chart)' : 'Multi-Axis Radial Overlay (Radar Analysis)'}
            </div>
            <div className="card-subtitle">
              Contrasting market job postings requirement against student survey capability (N={surveyMeta.respondents}).
            </div>
          </div>
          <div style={{ display: 'inline-flex', background: 'var(--color-bg)', padding: '3px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <button
              type="button"
              className={`btn ${chartView === 'bar' ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '4px 12px', fontSize: 12, borderRadius: 'var(--radius-sm)', border: 'none' }}
              onClick={() => setChartView('bar')}
            >
              📊 Horizontal Bars
            </button>
            <button
              type="button"
              className={`btn ${chartView === 'radar' ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '4px 12px', fontSize: 12, borderRadius: 'var(--radius-sm)', border: 'none' }}
              onClick={() => setChartView('radar')}
            >
              🕸️ Radar Overlay
            </button>
          </div>
        </div>
        <div className="card-body">
          {chartView === 'bar' ? (
            <SkillGapChart data={filteredSkills} />
          ) : (
            <RadarSkillChart data={filteredSkills} />
          )}
        </div>
      </div>

      {/* Skill Gap Detail Table */}
      <div className="card" aria-label="Skill gap detail table">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="card-title">Skill Gap Analytical Matrix ({filteredSkills.length} Skills)</div>
            <div className="card-subtitle">
              Ranked by Priority Score = `(Demand % × 0.50) + (max(0, Gap %) × 0.35) + Strategic Weight`
            </div>
          </div>
        </div>

        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table aria-label="Skill gap details">
              <thead>
                <tr>
                  <th style={{ width: 50, textAlign: 'center' }}>Rank</th>
                  <th>Skill & Category</th>
                  <th style={{ width: 140 }}>Industry Demand</th>
                  <th style={{ width: 140 }}>Student Skill</th>
                  <th style={{ width: 180 }}>Market Gap</th>
                  <th style={{ width: 110, textAlign: 'center' }}>Priority</th>
                  <th style={{ width: 130 }}>Status</th>
                  <th style={{ width: 90, textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredSkills.map((row, idx) => {
                  const isExpanded = expandedSkill === row.skill;
                  const chipClass = CATEGORY_COLORS[row.category] || 'chip-other';

                  return (
                    <tr key={row.skill} style={{ transition: 'background 0.15s ease' }}>
                      <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                        #{idx + 1}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)' }}>{row.skill}</span>
                          <span className={`category-chip ${chipClass}`}>{row.category}</span>
                        </div>
                        {row.description && (
                          <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>{row.description}</div>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontWeight: 700, color: '#2563EB', fontSize: 13 }}>{row.industryDemand}%</span>
                          <div style={{ width: 50, height: 6, background: '#EFF6FF', borderRadius: 999, overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(row.industryDemand * 3, 100)}%`, height: '100%', background: '#2563EB', borderRadius: 999 }} />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontWeight: 700, color: '#0F766E', fontSize: 13 }}>{row.studentSkill}%</span>
                          <div style={{ width: 50, height: 6, background: '#F0FDFA', borderRadius: 999, overflow: 'hidden' }}>
                            <div style={{ width: `${Math.min(row.studentSkill, 100)}%`, height: '100%', background: '#0F766E', borderRadius: 999 }} />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{
                            fontWeight: 700,
                            fontSize: 12,
                            padding: '2px 8px',
                            borderRadius: 6,
                            background: row.gap > 0 ? 'rgba(220,38,38,0.1)' : 'rgba(22,163,74,0.1)',
                            color: row.gap > 0 ? '#DC2626' : '#16A34A',
                          }}>
                            {row.gap > 0 ? `+${row.gap.toFixed(1)}%` : `${row.gap.toFixed(1)}%`}
                          </span>
                          <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                            Score: <strong>{row.priorityScore}</strong>
                          </span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`priority-badge priority-${row.priority ? row.priority.toLowerCase() : 'none'}`}>
                          {row.priority}
                        </span>
                      </td>
                      <td>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: row.status === 'Student Surplus' ? 'rgba(22,163,74,0.1)' : 'rgba(37,99,235,0.1)',
                          color: row.status === 'Student Surplus' ? '#15803D' : '#1D4ED8',
                          border: `1px solid ${row.status === 'Student Surplus' ? 'rgba(22,163,74,0.25)' : 'rgba(37,99,235,0.25)'}`,
                        }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: row.status === 'Student Surplus' ? '#16A34A' : '#2563EB' }} />
                          {row.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button
                          type="button"
                          onClick={() => setExpandedSkill(isExpanded ? null : row.skill)}
                          style={{
                            background: isExpanded ? 'rgba(37,99,235,0.1)' : 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '4px 8px',
                            cursor: 'pointer',
                            fontSize: 11,
                            fontWeight: 600,
                            color: isExpanded ? '#2563EB' : 'var(--color-text-muted)',
                          }}
                        >
                          {isExpanded ? 'Hide' : 'Details'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Expanded Skill Recommendation Drawer */}
      {expandedSkill && (
        <div style={{
          marginTop: 'var(--space-4)',
          background: 'linear-gradient(135deg, rgba(37,99,235,0.05), rgba(15,118,110,0.05))',
          border: '1px solid rgba(37,99,235,0.2)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-5)',
        }}>
          {(() => {
            const item = gapData.find((d) => d.skill === expandedSkill);
            if (!item) return null;
            return (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
                <div style={{ flex: 1, minWidth: 280 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--color-text)' }}>{item.skill}</span>
                    <span className="priority-badge priority-high">Priority Score: {item.priorityScore}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 12 }}>
                    {item.description}
                  </div>
                  <div style={{ background: 'var(--color-surface)', padding: 14, borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', marginBottom: 4 }}>
                      🎯 Recommended Curriculum Action
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--color-text)', lineHeight: 1.6 }}>
                      {item.recommendation}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedSkill(null)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-surface)',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  ✕ Close Details
                </button>
              </div>
            );
          })()}
        </div>
      )}

      {/* Footer methodology annotation */}
      <div style={{
        marginTop: 'var(--space-6)',
        padding: 'var(--space-4)',
        background: 'rgba(248,250,252,0.8)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        textAlign: 'center',
        fontSize: 12,
        color: 'var(--color-text-muted)',
      }}>
        Primary survey: <strong>{surveyMeta.respondents} validated respondents</strong> (Oct 2026, Anonymized PII) &nbsp;•&nbsp;
        Industry benchmark: <strong>10,000 job postings</strong> (Kaggle IT Job Posts Descriptions CC0) &nbsp;•&nbsp;
        Complies with IEEE Research Methodology & PRD.md §FR-10
      </div>
    </>
  );
}
