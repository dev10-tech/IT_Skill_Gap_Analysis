import { useState, useEffect } from 'react';
import { getEvaluationMetrics, getSensitivityAnalysis } from '../services/evaluationService';
import DemoBanner from '../components/common/DemoBanner';

export default function ModelEvaluation() {
  const [evalData, setEvalData] = useState(null);
  const [sensData, setSensData] = useState(null);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    async function loadData() {
      const [eRes, sRes] = await Promise.all([getEvaluationMetrics(), getSensitivityAnalysis()]);
      setIsOffline(eRes.isOffline || sRes.isOffline);
      setEvalData(eRes.data);
      setSensData(sRes.data);
    }
    loadData();
  }, []);

  if (!evalData || !sensData) {
    return <div style={{ padding: 40, textAlign: 'center' }}>Loading evaluation metrics...</div>;
  }

  const { overall, ambiguous_skills } = evalData;

  return (
    <div className="page-container">
      {isOffline && (
        <DemoBanner message="Loaded research validation metrics from local evaluation benchmark data." />
      )}

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 8px 0', color: 'var(--color-text)' }}>
          🔬 Model Evaluation & Research Validity
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 14 }}>
          Quantitative validation of the NLP Skill Extraction engine against a 250-posting gold standard and Monte Carlo sensitivity testing of curriculum priority scores.
        </p>
      </div>

      {/* Overall Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 28 }}>
        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Precision</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-primary)' }}>
            {(overall.precision * 100).toFixed(1)}%
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Low false positive rate across tokens</div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Recall</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-success)' }}>
            {(overall.recall * 100).toFixed(1)}%
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Captures full technical breadth</div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>F1-Score</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-primary-dark, #1d4ed8)' }}>
            {(overall.f1_score * 100).toFixed(1)}%
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Harmonic mean of precision & recall</div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Audited Sample Size</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-text)' }}>
            {evalData.evaluation_sample_size || 50}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>From {evalData.total_gold_template_size || 250} sampled postings</div>
        </div>
      </div>

      {/* Tricky Skills Disambiguation Table */}
      <div style={{ background: 'var(--color-surface)', borderRadius: 12, border: '1px solid var(--color-border)', overflow: 'hidden', marginBottom: 28 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg)' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--color-text)' }}>
            🎯 Disambiguation Analysis: Boundary-Ambiguous Tokens
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: 13, color: 'var(--color-text-muted)' }}>
            Specialized regular expression rules and contextual boundary windows prevent false positive matches with common English words.
          </p>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <th style={{ padding: '12px 16px', width: 90 }}>Skill</th>
                <th style={{ padding: '12px 16px', width: 80 }}>Precision</th>
                <th style={{ padding: '12px 16px', width: 80 }}>Recall</th>
                <th style={{ padding: '12px 16px', width: 80 }}>F1-Score</th>
                <th style={{ padding: '12px 16px' }}>NLP Disambiguation Rule & Engineering Solution</th>
              </tr>
            </thead>
            <tbody>
              {ambiguous_skills.map((item) => (
                <tr key={item.skill} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {item.skill}
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: item.precision >= 0.8 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                    {(item.precision * 100).toFixed(1)}%
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--color-success)' }}>
                    {(item.recall * 100).toFixed(1)}%
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-text)' }}>
                    {(item.f1_score * 100).toFixed(1)}%
                  </td>
                  <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)', fontSize: 12 }}>
                    {item.challenge}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sensitivity Analysis Table */}
      <div style={{ background: 'var(--color-surface)', borderRadius: 12, border: '1px solid var(--color-border)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg)' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--color-text)' }}>
            ⚖️ Priority Score Sensitivity Permutation Analysis
          </h3>
          <p style={{ margin: '4px 0 0 0', fontSize: 13, color: 'var(--color-text-muted)' }}>
            Permuting demand ($w_d$), gap ($w_g$), and strategic ($w_s$) weights across 5 policy regimes confirms rank stability.
          </p>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <th style={{ padding: '12px 16px' }}>Policy Regime</th>
                <th style={{ padding: '12px 16px' }}>Weights ($w_d, w_g, w_s$)</th>
                <th style={{ padding: '12px 16px', width: 140 }}>Spearman Rank $\rho$</th>
                <th style={{ padding: '12px 16px', width: 130 }}>Rank Stability</th>
                <th style={{ padding: '12px 16px' }}>Top 5 Prioritized Skills</th>
              </tr>
            </thead>
            <tbody>
              {sensData.regimes_evaluated.map((r) => (
                <tr key={r.regime_name} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-text)' }}>
                    {r.regime_name}
                  </td>
                  <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)', fontSize: 12 }}>
                    {r.weights.demand * 100}% Demand, {r.weights.gap * 100}% Gap, {r.weights.strategic * 100}% Strategic
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: r.spearman_correlation >= 0.95 ? 'var(--color-success)' : 'var(--color-primary)' }}>
                    {r.spearman_correlation.toFixed(4)}
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--color-success)' }}>
                    {r.rank_stability_pct}%
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                      {(r.top_5_skills || []).map((s) => (
                        <span
                          key={s}
                          style={{
                            fontSize: 10,
                            padding: '2px 6px',
                            borderRadius: 4,
                            background: 'var(--color-bg)',
                            border: '1px solid var(--color-border)',
                            color: 'var(--color-text)',
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ padding: '14px 20px', background: 'var(--color-success-faint, #f0fdf4)', borderTop: '1px solid var(--color-border)', fontSize: 13, color: 'var(--color-success, #16a34a)' }}>
          ✅ <strong>Robustness Finding:</strong> {sensData.key_finding}
        </div>
      </div>
    </div>
  );
}
