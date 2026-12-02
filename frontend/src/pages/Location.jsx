import { useEffect, useState } from 'react';
import { getLocationAnalysis } from '../services/locationService';
import LoadingState from '../components/common/LoadingState';

export default function Location() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocationAnalysis().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState height={300} />;

  return (
    <>
      <div className="page-header">
        <h2 className="page-title">Location & Work Mode Analysis</h2>
        <p className="page-subtitle">
          Preferred hiring locations, work modes, and job platforms — from primary survey (N=24 · Oct 2026).
        </p>
      </div>

      {/* Survey notice */}
      <div style={{
        background: 'rgba(34,197,94,0.08)',
        border: '1px solid rgba(34,197,94,0.25)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-4)',
        marginBottom: 'var(--space-5)',
        display: 'flex',
        gap: 'var(--space-3)',
        alignItems: 'flex-start',
      }} role="note">
        <span style={{ fontSize: 20 }}>✅</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)', marginBottom: 4 }}>
            Survey-Based Location Data
          </div>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
            {data?.note} Industry-side location data remains unavailable (Kaggle dataset has no location fields).
          </div>
        </div>
      </div>

      {/* Three data cards side by side */}
      <div className="chart-grid">
        {/* Location Preferences */}
        {data?.locationPreferences && (
          <div className="card" aria-label="Location preferences">
            <div className="card-header">
              <div>
                <div className="card-title">🏙️ Preferred Hiring Location</div>
                <div className="card-subtitle">Q11 — Survey responses (N=24)</div>
              </div>
              <span className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#16a34a', border: '1px solid rgba(34,197,94,0.3)' }}>SURVEY</span>
            </div>
            <div className="card-body">
              {data.locationPreferences.map((loc) => (
                <div key={loc.location} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{loc.location}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)' }}>
                      {loc.count} / 24 ({loc.pct}%)
                    </span>
                  </div>
                  <div style={{ height: 8, background: 'var(--color-border)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${loc.pct}%`, height: '100%', background: 'var(--color-primary)', borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Work Mode Preferences */}
        {data?.workModePreferences && (
          <div className="card" aria-label="Work mode preferences">
            <div className="card-header">
              <div>
                <div className="card-title">💼 Preferred Work Mode</div>
                <div className="card-subtitle">Q10 — Survey responses (N=24)</div>
              </div>
              <span className="badge" style={{ background: 'rgba(99,102,241,0.15)', color: '#6366f1', border: '1px solid rgba(99,102,241,0.3)' }}>SURVEY</span>
            </div>
            <div className="card-body">
              {data.workModePreferences.map((mode) => (
                <div key={mode.mode} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{mode.mode}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-secondary)' }}>
                      {mode.count} / 24 ({mode.pct}%)
                    </span>
                  </div>
                  <div style={{ height: 8, background: 'var(--color-border)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${mode.pct}%`, height: '100%', background: 'var(--color-secondary)', borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Job Platforms */}
      {data?.jobPlatforms && (
        <div className="card" style={{ marginTop: 'var(--space-5)' }} aria-label="Job platforms">
          <div className="card-header">
            <div>
              <div className="card-title">🔍 Primary Job Search Platform</div>
              <div className="card-subtitle">Q4 — Where respondents search for jobs (N=24)</div>
            </div>
            <span className="badge" style={{ background: 'rgba(34,197,94,0.15)', color: '#16a34a', border: '1px solid rgba(34,197,94,0.3)' }}>SURVEY</span>
          </div>
          <div className="card-body">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-3)' }}>
              {data.jobPlatforms.map((p, i) => (
                <div key={p.platform} style={{
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-4)',
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontSize: 28, fontWeight: 800,
                    color: i === 0 ? 'var(--color-primary)' : 'var(--color-text)',
                    marginBottom: 4,
                  }}>
                    {p.pct}%
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>{p.platform}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{p.count} respondents</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Industry side note */}
      <div style={{
        background: 'rgba(245,158,11,0.07)',
        border: '1px solid rgba(245,158,11,0.2)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-4)',
        marginTop: 'var(--space-5)',
        display: 'flex',
        gap: 'var(--space-3)',
        alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: 20 }}>⚠️</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-text)', marginBottom: 4 }}>
            Industry Location Data Unavailable
          </div>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
            The Kaggle IT Job Posts Descriptions dataset (10,000 records) does not include location fields.
            Industry-side geographic analysis will require a supplementary data source with geographic information.
          </div>
        </div>
      </div>
    </>
  );
}
