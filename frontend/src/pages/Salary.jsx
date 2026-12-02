import { useEffect, useState } from 'react';
import { getSalaryAnalysis } from '../services/salaryService';
import EmptyState from '../components/common/EmptyState';
import LoadingState from '../components/common/LoadingState';

export default function Salary() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSalaryAnalysis().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState height={300} />;

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Salary Analysis</h2>
        <p className="page-subtitle">
          Salary distribution, median by experience, and salary by skill — when data is available.
        </p>
      </div>

      {/* Planned UI description */}
      <div className="card" style={{ marginBottom: 'var(--space-5)' }}>
        <div className="card-header">
          <div>
            <div className="card-title">Planned Salary Views</div>
            <div className="card-subtitle">When a data source with salary fields is integrated, this page will show:</div>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
            {[
              { icon: '📊', title: 'Salary Distribution', desc: 'Histogram of salary ranges across the dataset' },
              { icon: '🎓', title: 'Median by Experience', desc: 'Salary variation by years of experience' },
              { icon: '📍', title: 'Salary by Location', desc: 'Geographic variation in compensation' },
              { icon: '🛠️', title: 'Salary by Skill', desc: 'Compensation association per technical skill' },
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

      {/* Unavailable state */}
      <div className="card">
        <EmptyState
          icon="💰"
          title="Salary Analysis Not Yet Available"
          description={data?.reason}
        >
          <div style={{
            marginTop: 'var(--space-4)',
            background: 'var(--color-bg)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-4)',
            maxWidth: 560,
            textAlign: 'left',
          }}>
            <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>
              Current Dataset Field Availability
            </div>
            {[
              ['ID', 'Available'],
              ['Query', 'Available'],
              ['Job Title', 'Available'],
              ['Description', 'Available'],
              ['Salary Min', 'Not available in source'],
              ['Salary Max', 'Not available in source'],
              ['Currency', 'Not available in source'],
            ].map(([field, status]) => (
              <div key={field} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '6px 0', borderBottom: '1px solid var(--color-border-light)',
                fontSize: 13,
              }}>
                <span style={{ fontWeight: 500 }}>{field}</span>
                <span style={{
                  color: status === 'Available' ? 'var(--color-success)' : 'var(--color-danger)',
                  fontWeight: 600, fontSize: 12,
                }}>
                  {status === 'Available' ? '✓' : '✗'} {status}
                </span>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 'var(--space-3)', maxWidth: 480, textAlign: 'center' }}>
            Salary analysis will be enabled automatically once a compatible data source is integrated.
            No salary values will be fabricated — per project research rules.
          </p>
        </EmptyState>
      </div>
    </>
  );
}
