import { useEffect, useState } from 'react';
import { getTrendsAnalysis } from '../services/trendsService';
import EmptyState from '../components/common/EmptyState';
import LoadingState from '../components/common/LoadingState';

export default function Trends() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendsAnalysis().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState height={300} />;

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Skill Demand Trends</h2>
        <p className="page-subtitle">
          Skill demand over time — requires job postings with reliable dates.
        </p>
      </div>

      {/* Research context */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Planned Trend Views</div>
            <div className="card-subtitle">When time-stamped data is available, this page will show:</div>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
            {[
              { icon: '📈', title: 'Skill Demand Over Time', desc: 'Monthly/quarterly demand for selected skills' },
              { icon: '🚀', title: 'Emerging Skills', desc: 'Skills showing rising demand in recent periods' },
              { icon: '📉', title: 'Declining Skills', desc: 'Skills with decreasing posting frequency' },
              { icon: '📅', title: 'Period Comparison', desc: 'Year-over-year or quarter-over-quarter comparison' },
            ].map((item) => (
              <div key={item.title} style={{
                background: 'var(--color-bg)',
                border: '1px dashed var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-4)',
                opacity: 0.7,
              }}>
                <div style={{ fontSize: 24, marginBottom: 'var(--space-2)' }}>{item.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', marginBottom: 4 }}>{item.title}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Unavailable state per Design.md §12 and Rules.md §11 */}
      <div className="card">
        <EmptyState
          icon="📉"
          title="Trend Analysis Unavailable"
          description={data?.reason}
        >
          <div style={{
            background: 'var(--color-bg)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-4)',
            maxWidth: 500,
            textAlign: 'left',
            marginTop: 'var(--space-3)',
          }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>
              Research Rule (Rules.md §11)
            </div>
            <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
              Trend analysis requires valid posting dates. If the source has no reliable date,
              trend analysis is marked as unavailable. Artificial dates must not be created.
              For comparing datasets collected in different periods, the collection period
              must be clearly identified.
            </p>
          </div>

          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 'var(--space-3)', maxWidth: 480, textAlign: 'center' }}>
            Possible future data sources with posting dates: <strong>Adzuna API</strong> (requires credentials),
            supplementary Kaggle datasets with date fields.
          </p>
        </EmptyState>
      </div>
    </>
  );
}
