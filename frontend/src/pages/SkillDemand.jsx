import { useEffect, useState } from 'react';
import { getSkillDemand } from '../services/skillDemandService';
import FilterBar from '../components/common/FilterBar';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import SkillDemandChart from '../charts/SkillDemandChart';
import CategoryChart from '../charts/CategoryChart';

const CATEGORY_OPTIONS = [
  { value: 'Programming Languages', label: 'Programming Languages' },
  { value: 'Databases', label: 'Databases' },
  { value: 'Cloud', label: 'Cloud' },
  { value: 'DevOps', label: 'DevOps' },
  { value: 'Frontend', label: 'Frontend' },
  { value: 'Backend', label: 'Backend' },
  { value: 'AI/ML', label: 'AI/ML' },
  { value: 'Data Science', label: 'Data Science' },
];

const FILTER_CONFIG = [
  { key: 'category', label: 'Skill Category', type: 'select', options: CATEGORY_OPTIONS },
  { key: 'jobRole', label: 'Job Role', type: 'select', options: [
    { value: 'Software Engineer', label: 'Software Engineer' },
    { value: 'Data Scientist', label: 'Data Scientist' },
    { value: 'Data Engineer', label: 'Data Engineer' },
    { value: 'DevOps Engineer', label: 'DevOps Engineer' },
  ]},
];

export default function SkillDemand() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ category: 'all', jobRole: 'all' });
  const [appliedFilters, setAppliedFilters] = useState({ category: 'all', jobRole: 'all' });
  const [view, setView] = useState('industry'); // 'industry' | 'student'

  const load = async (f = appliedFilters) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getSkillDemand(f);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load skill demand data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleApply = () => {
    setAppliedFilters({ ...filters });
    load(filters);
  };

  const handleReset = () => {
    const reset = { category: 'all', jobRole: 'all' };
    setFilters(reset);
    setAppliedFilters(reset);
    load(reset);
  };

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Skill Demand Analysis</h2>
        <p className="page-subtitle">
          Industry demand from Kaggle IT jobs dataset (10,000 records) vs. student skill awareness from primary survey (N=200).
        </p>
      </div>

      {/* View Toggle */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        <button
          type="button"
          className={`btn ${view === 'industry' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setView('industry')}
        >
          🏭 Industry Demand (Jobs Dataset)
        </button>
        <button
          type="button"
          className={`btn ${view === 'student' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setView('student')}
        >
          🎓 Student Skills (Survey N=200)
        </button>
      </div>

      <FilterBar
        filters={FILTER_CONFIG}
        values={filters}
        onChange={(key, val) => setFilters((prev) => ({ ...prev, [key]: val }))}
        onApply={handleApply}
        onReset={handleReset}
      />

      {loading ? (
        <LoadingState height={400} />
      ) : error ? (
        <ErrorState title="Unable to load skill demand" description={error} onRetry={() => load()} />
      ) : (
        <>
          {view === 'industry' && (
            <>
              {/* Industry Charts */}
              <div className="chart-grid-2" style={{ marginBottom: 'var(--space-5)' }}>
                <div className="card" aria-label="Top skills by demand">
                  <div className="card-header">
                    <div>
                      <div className="card-title">Top Skills — Industry Demand</div>
                      <div className="card-subtitle">
                        % of job postings containing each skill — {data.skills.length} skills tracked
                      </div>
                    </div>
                    <span className="badge" style={{ background: 'rgba(99,102,241,0.15)', color: '#6366f1', border: '1px solid rgba(99,102,241,0.3)' }}>INDUSTRY</span>
                  </div>
                  <div className="card-body">
                    <SkillDemandChart data={data.skills} />
                  </div>
                </div>

                <div className="card" aria-label="Skill category breakdown">
                  <div className="card-header">
                    <div>
                      <div className="card-title">Category Breakdown</div>
                      <div className="card-subtitle">Share by skill category — Industry dataset</div>
                    </div>
                  </div>
                  <div className="card-body">
                    <CategoryChart data={data.categories} />
                  </div>
                </div>
              </div>

              {/* Industry Ranking Table */}
              <div className="card" aria-label="Skill ranking table">
                <div className="card-header">
                  <div>
                    <div className="card-title">Industry Skill Ranking</div>
                    <div className="card-subtitle">
                      Rank | Skill | Category | Est. Jobs | Demand % — Kaggle IT Jobs Dataset
                    </div>
                  </div>
                </div>
                <div className="card-body" style={{ padding: 0 }}>
                  <div className="table-wrapper">
                    <table aria-label="Skill demand rankings">
                      <thead>
                        <tr>
                          <th>Rank</th>
                          <th>Skill</th>
                          <th>Category</th>
                          <th>Est. Jobs</th>
                          <th>Demand %</th>
                          <th>Demand Bar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.skills
                          .sort((a, b) => b.demand - a.demand)
                          .map((skill, i) => (
                            <tr key={skill.skill}>
                              <td>
                                <span style={{ fontWeight: 700, color: i < 3 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>
                                  #{i + 1}
                                </span>
                              </td>
                              <td>
                                <span style={{ fontWeight: 600 }}>{skill.skill}</span>
                              </td>
                              <td>
                                <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{skill.category}</span>
                              </td>
                              <td>{(skill.count ?? 0).toLocaleString()}</td>
                              <td>
                                <strong style={{ color: 'var(--color-primary)' }}>{skill.demand}%</strong>
                              </td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 120 }}>
                                  <div style={{ flex: 1, height: 6, background: 'var(--color-border)', borderRadius: 999, overflow: 'hidden' }}>
                                    <div style={{ width: `${(skill.demand / 50) * 100}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 999 }} />
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          {view === 'student' && data.studentSkills && (
            <>
              {/* Student Skills Table */}
              <div className="card" aria-label="Student skill awareness">
                <div className="card-header">
                  <div>
                    <div className="card-title">Student Skill Awareness — Survey Data</div>
                    <div className="card-subtitle">
                      % of survey respondents who mentioned each skill (Q6 + Q7) — N=200, Oct 2026
                    </div>
                  </div>
                  <span className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#16a34a', border: '1px solid rgba(34,197,94,0.3)' }}>SURVEY</span>
                </div>
                <div className="card-body" style={{ padding: 0 }}>
                  <div className="table-wrapper">
                    <table aria-label="Student skills">
                      <thead>
                        <tr>
                          <th>Rank</th>
                          <th>Skill</th>
                          <th>Category</th>
                          <th>Respondents</th>
                          <th>Awareness %</th>
                          <th>Skill Bar</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.studentSkills
                          .sort((a, b) => b.pct - a.pct)
                          .map((skill, i) => (
                            <tr key={skill.skill}>
                              <td>
                                <span style={{ fontWeight: 700, color: i < 3 ? 'var(--color-success)' : 'var(--color-text-muted)' }}>
                                  #{i + 1}
                                </span>
                              </td>
                              <td><span style={{ fontWeight: 600 }}>{skill.skill}</span></td>
                              <td><span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{skill.category}</span></td>
                              <td>{skill.count} / 200</td>
                              <td><strong style={{ color: 'var(--color-success)' }}>{skill.pct}%</strong></td>
                              <td>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 120 }}>
                                  <div style={{ flex: 1, height: 6, background: 'var(--color-border)', borderRadius: 999, overflow: 'hidden' }}>
                                    <div style={{ width: `${(skill.pct / 100) * 100}%`, height: '100%', background: 'var(--color-success)', borderRadius: 999 }} />
                                  </div>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </>
          )}

          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 'var(--space-3)', textAlign: 'center' }}>
            Industry data: Kaggle IT Jobs Dataset (10,000 records, CC0) &nbsp;|&nbsp;
            Student data: Primary survey — N=200 respondents, Oct 2026
          </p>
        </>
      )}
    </>
  );
}
