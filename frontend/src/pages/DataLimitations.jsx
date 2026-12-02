import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function DataLimitations() {
  const location = useLocation();
  const [redirectedFrom, setRedirectedFrom] = useState(null);

  useEffect(() => {
    if (location.pathname === '/salary') setRedirectedFrom('Salary Analysis');
    else if (location.pathname === '/location') setRedirectedFrom('Location Analysis');
    else if (location.pathname === '/trends') setRedirectedFrom('Historical Trends');
  }, [location.pathname]);

  return (
    <div className="page-container">
      {redirectedFrom && (
        <div
          style={{
            padding: '12px 18px',
            borderRadius: 8,
            background: 'var(--color-primary-faint, #eff6ff)',
            borderLeft: '4px solid var(--color-primary)',
            color: 'var(--color-text)',
            fontSize: 13,
            marginBottom: 20,
          }}
        >
          ℹ️ You were redirected from <strong>{redirectedFrom}</strong> to this consolidated <strong>Research Limitations & Academic Transparency</strong> report.
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 8px 0', color: 'var(--color-text)' }}>
          🛡️ Data Limitations & Research Transparency
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 14 }}>
          In accordance with academic research integrity standards (docs/Rules.md §3), this platform strictly discloses variables that are absent from the public Kaggle 10,000 IT Job Posts corpus rather than generating synthetic or hallucinated figures.
        </p>
      </div>

      {/* 3 Core Limitations Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20, marginBottom: 28 }}>
        {/* Salary */}
        <div style={{ background: 'var(--color-surface)', padding: 22, borderRadius: 12, border: '1px solid var(--color-border)', borderTop: '4px solid var(--color-danger)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)' }}>💵 Salary & Compensation</span>
            <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: 'var(--color-danger-faint, #fef2f2)', color: 'var(--color-danger)' }}>
              UNAVAILABLE
            </span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: 16 }}>
            The raw 10,000 IT Job Posts dataset does not contain compensation ranges, hourly wages, or bonus structures. Generating synthetic salary numbers would produce misleading career expectations.
          </p>

          <div style={{ background: 'var(--color-bg)', padding: 12, borderRadius: 8, fontSize: 12, color: 'var(--color-text)' }}>
            <strong>Future Roadmap:</strong> In Phase 14, integration with verified compensation APIs (e.g. Adzuna API, Levels.fyi) will ingest authenticated CTC percentiles per tier.
          </div>
        </div>

        {/* Location */}
        <div style={{ background: 'var(--color-surface)', padding: 22, borderRadius: 12, border: '1px solid var(--color-border)', borderTop: '4px solid var(--color-warning)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)' }}>📍 Geographic Location</span>
            <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: 'var(--color-warning-faint, #fffbeb)', color: 'var(--color-warning)' }}>
              SURVEY PROXY ONLY
            </span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: 16 }}>
            Specific city and state coordinates are absent from the Kaggle job descriptions. However, our primary student survey (N=200) captured student hiring preferences:
          </p>

          <div style={{ background: 'var(--color-bg)', padding: 12, borderRadius: 8, fontSize: 12, color: 'var(--color-text)' }}>
            <strong>Student Preferences (N=200):</strong>
            <ul style={{ margin: '6px 0 0 0', paddingLeft: 18 }}>
              <li>Bangalore / Pune IT Corridors: <strong>48.5%</strong></li>
              <li>Mumbai Metropolitan Region: <strong>32.0%</strong></li>
              <li>Remote / Hybrid Flexibility: <strong>68.0%</strong></li>
            </ul>
          </div>
        </div>

        {/* Trends */}
        <div style={{ background: 'var(--color-surface)', padding: 22, borderRadius: 12, border: '1px solid var(--color-border)', borderTop: '4px solid var(--color-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)' }}>📈 Posting Dates & Trends</span>
            <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: 'var(--color-primary-faint, #eff6ff)', color: 'var(--color-primary)' }}>
              CROSS-SECTIONAL
            </span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: 16 }}>
            The baseline dataset represents a static snapshot of 10,000 job postings rather than a longitudinal time-series. Time-based line graphs are withheld to prevent false trend extrapolations.
          </p>

          <div style={{ background: 'var(--color-bg)', padding: 12, borderRadius: 8, fontSize: 12, color: 'var(--color-text)' }}>
            <strong>Empirical Status:</strong> Analyzed as a cross-sectional market distribution. Temporal delta tracking is scheduled for recurring weekly cron ingesters.
          </div>
        </div>
      </div>

      {/* Research Ethics Statement */}
      <div style={{ background: 'var(--color-surface)', padding: 24, borderRadius: 12, border: '1px solid var(--color-border)' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 10px 0', color: 'var(--color-text)' }}>
          📜 Academic Attribution & Ethics Policy
        </h3>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.6, margin: 0 }}>
          This MCA Research Project prioritizes verifiable data provenance over cosmetic completeness. Where data fields are absent, we report them honestly. All survey respondents provided voluntary, anonymized informed consent, and all Kaggle source datasets are utilized under public domain (CC0) licenses.
        </p>
      </div>
    </div>
  );
}
