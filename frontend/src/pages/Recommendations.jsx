import { useEffect, useState } from 'react';
import { getRecommendations } from '../services/recommendationsService';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

const PRIORITY_COLORS = {
  High:   { bg: '#FEE2E2', text: '#991B1B', accent: '#DC2626' },
  Medium: { bg: '#FEF3C7', text: '#92400E', accent: '#D97706' },
  Low:    { bg: '#F0FDF4', text: '#166534', accent: '#16A34A' },
};

const PRIORITY_OPTIONS = ['all', 'High', 'Medium', 'Low'];

export default function Recommendations() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState('all');

  const load = async (pf = priorityFilter) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getRecommendations({ priority: pf });
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load recommendations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handlePriorityChange = (p) => {
    setPriorityFilter(p);
    load(p);
  };

  if (loading) return <LoadingState height={300} />;
  if (error) return <ErrorState title="Unable to load recommendations" description={error} onRetry={() => load()} />;

  const { recommendations } = data;

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Recommended Skill Priorities & Action Matrix</h2>
        <p className="page-subtitle">
          Evidence-based curriculum and strategic skill recommendations derived from observed market demand and Phase 8 skill gap analysis
          (Primary survey · N=200 validated respondents · Oct 2026).
        </p>
      </div>

      {/* Research note */}
      <div className="unavailable-banner" role="note" style={{ marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 18 }}>ℹ️</span>
        <div>
          <div className="unavailable-banner-title">Priority Score Formula (PRD §FR-11)</div>
          <div className="unavailable-banner-text">
            Priority Score = (Industry Demand % × 0.50) + (max(0, Gap %) × 0.35) + Strategic Weight.
            Scores are computed from empirical job listings (10,000 Kaggle IT jobs) contrasted with N=200 validated survey responses.
          </div>
        </div>
      </div>

      {/* Priority Filter */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }} role="group" aria-label="Filter by priority">
        {PRIORITY_OPTIONS.map((p) => (
          <button
            key={p}
            id={`priority-filter-${p}`}
            className={`btn ${priorityFilter === p ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => handlePriorityChange(p)}
            aria-pressed={priorityFilter === p}
          >
            {p === 'all' ? 'All Priorities' : p}
          </button>
        ))}
      </div>

      {recommendations.length === 0 ? (
        <div className="card">
          <div style={{ padding: 'var(--space-12)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No recommendations found for the selected priority.
          </div>
        </div>
      ) : (
        <div className="rec-grid">
          {recommendations.map((rec) => {
            const colors = PRIORITY_COLORS[rec.priority] || PRIORITY_COLORS.Low;
            return (
              <article key={rec.id} className="rec-card" aria-label={`Recommendation: ${rec.skill}`}>
                <div className="rec-card-top">
                  <div>
                    <div className="rec-card-skill">{rec.skill}</div>
                    <div className="rec-card-category">{rec.category}</div>
                    <span
                      className="priority-badge"
                      style={{ background: colors.bg, color: colors.text, marginTop: 8, display: 'inline-flex' }}
                    >
                      {rec.priority} Priority
                    </span>
                  </div>
                  <div className="rec-score">
                    <div className="rec-score-value" style={{ color: colors.accent }}>
                      {rec.priorityScore}
                    </div>
                    <div className="rec-score-label">Priority Score</div>
                  </div>
                </div>

                <div className="rec-card-stats">
                  <div>
                    <div className="rec-stat-label">Industry Demand</div>
                    <div className="rec-stat-value" style={{ color: 'var(--color-primary)' }}>
                      {rec.industryDemand}%
                    </div>
                  </div>
                  <div>
                    <div className="rec-stat-label">Student Skill</div>
                    <div className="rec-stat-value" style={{ color: 'var(--color-secondary)' }}>
                      {rec.studentSkill}%
                    </div>
                  </div>
                  <div>
                    <div className="rec-stat-label">Observed Gap</div>
                    <div className="rec-stat-value danger">
                      +{rec.observedGap}%
                    </div>
                  </div>
                </div>

                <div className="rec-card-reason">
                  <div className="rec-reason-label">Why Recommended</div>
                  <div className="rec-reason-text">{rec.reason}</div>
                </div>

                <div style={{
                  padding: 'var(--space-3) var(--space-5)',
                  borderTop: '1px solid var(--color-border-light)',
                  background: 'var(--color-bg)',
                  fontSize: 11,
                  color: 'var(--color-text-muted)',
                }}>
                  ✅ Based on real primary survey data (N=24) · Oct 2026
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
