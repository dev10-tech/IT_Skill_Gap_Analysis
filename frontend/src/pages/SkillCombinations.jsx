import { useEffect, useState } from 'react';
import { getSkillCombinations } from '../services/combinationsService';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';

import ComboChart from '../charts/ComboChart';

export default function SkillCombinations() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getSkillCombinations();
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to load combinations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <LoadingState height={300} />;
  if (error) return <ErrorState title="Unable to load combinations" description={error} onRetry={load} />;

  const { combos, associationRules } = data;

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Skill Combinations & Association Rules</h2>
        <p className="page-subtitle">
          Frequently co-occurring skill sets and association rules computed from primary survey (N=200).
          Skills from Q6 (languages) + Q7 (tools) were combined per respondent.
        </p>
      </div>

      {/* Top Combinations */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Frequent Skill Combinations</div>
            <div className="card-subtitle">Top skill pairs by co-occurrence support — Primary survey (N=200)</div>
          </div>
          <span className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#16a34a', border: '1px solid rgba(34,197,94,0.3)' }}>SURVEY N=200</span>
        </div>
        <div className="card-body">
          <div style={{ marginBottom: 'var(--space-5)', borderBottom: '1px solid var(--color-border-light)', paddingBottom: 'var(--space-4)' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Co-occurrence Support Chart (%)
            </div>
            <ComboChart data={combos} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-3)' }}>
            {combos.map((combo, i) => (
              <div key={combo.combo} style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-4)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{
                    fontWeight: 700, fontSize: 'var(--text-sm)',
                    color: i < 3 ? 'var(--color-primary)' : 'var(--color-text)',
                  }}>
                    #{i + 1}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--color-text-muted)', background: 'var(--color-surface)', padding: '2px 8px', borderRadius: 999, border: '1px solid var(--color-border)' }}>
                    Support: {combo.support}%
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-text)' }}>
                  {combo.combo.split(' + ').map((skill, si) => (
                    <span key={si}>
                      {si > 0 && <span style={{ color: 'var(--color-text-muted)', padding: '0 4px' }}>+</span>}
                      <span style={{
                        background: 'var(--color-primary)', color: 'white',
                        padding: '2px 8px', borderRadius: 4, fontSize: 12,
                      }}>
                        {skill}
                      </span>
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 8 }}>
                  {combo.count} of 200 respondents ({combo.support}%)
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Association Rules Table */}
      <div className="card" aria-label="Association rules table">
        <div className="card-header">
          <div>
            <div className="card-title">Association Rules</div>
            <div className="card-subtitle">
              Rule | Support | Confidence | Lift — Computed from real survey responses (N=200)
            </div>
          </div>
          <span className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#16a34a', border: '1px solid rgba(34,197,94,0.3)' }}>SURVEY N=200</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="table-wrapper">
            <table aria-label="Association rules">
              <thead>
                <tr>
                  <th>If skill present</th>
                  <th>Then skill also present</th>
                  <th>Support</th>
                  <th>Confidence</th>
                  <th>Lift</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {associationRules.map((rule, i) => (
                  <tr key={i}>
                    <td>
                      <span style={{
                        background: '#EFF6FF', color: '#1E40AF',
                        padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontSize: 12,
                      }}>
                        {rule.antecedent}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        background: '#F0FDF4', color: '#166534',
                        padding: '2px 8px', borderRadius: 4, fontWeight: 600, fontSize: 12,
                      }}>
                        {rule.consequent}
                      </span>
                    </td>
                    <td>{(rule.support * 100).toFixed(1)}%</td>
                    <td>
                      <strong style={{ color: rule.confidence > 0.8 ? 'var(--color-success)' : 'var(--color-text)' }}>
                        {(rule.confidence * 100).toFixed(0)}%
                      </strong>
                    </td>
                    <td>
                      <strong style={{ color: rule.lift > 3 ? 'var(--color-primary)' : 'var(--color-text)' }}>
                        {rule.lift.toFixed(2)}
                      </strong>
                    </td>
                    <td style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{rule.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 'var(--space-3)', textAlign: 'center' }}>
        Support = proportion of survey respondents who have both skills. Confidence = conditional probability.
        Lift &gt; 1 indicates positive association. All values computed from real survey data (N=200).
      </p>
    </>
  );
}
