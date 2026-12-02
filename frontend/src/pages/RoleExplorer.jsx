import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRoles, getRoleSkills } from '../services/rolesService';
import DemoBanner from '../components/common/DemoBanner';

export default function RoleExplorer() {
  const [roles, setRoles] = useState([]);
  const [activeRoleSlug, setActiveRoleSlug] = useState('fullstack-web');
  const [roleDetail, setRoleDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadAllRoles() {
      const res = await getRoles();
      setIsOffline(res.isOffline);
      setRoles(res.roles);
      if (res.roles.length > 0) {
        setActiveRoleSlug(res.roles[0].slug);
      }
    }
    loadAllRoles();
  }, []);

  useEffect(() => {
    async function loadDetail() {
      if (!activeRoleSlug) return;
      setLoading(true);
      const res = await getRoleSkills(activeRoleSlug);
      setRoleDetail(res.role);
      setLoading(false);
    }
    loadDetail();
  }, [activeRoleSlug]);

  return (
    <div className="page-container">
      {isOffline && (
        <DemoBanner message="Displaying offline cached role clustering profiles derived from TF-IDF and KMeans analysis." />
      )}

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 8px 0', color: 'var(--color-text)' }}>
          🧭 Role Explorer — Clustered Career Pathways
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 14 }}>
          Explore the 6 empirical career specializations discovered through unsupervised clustering (TF-IDF + KMeans, silhouette-validated) across IT job postings.
        </p>
      </div>

      {/* Role Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 28 }}>
        {roles.map((r) => {
          const isSelected = r.slug === activeRoleSlug;
          return (
            <div
              key={r.slug}
              onClick={() => setActiveRoleSlug(r.slug)}
              style={{
                padding: 18,
                borderRadius: 12,
                border: isSelected ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                background: isSelected ? 'var(--color-primary-faint, #eff6ff)' : 'var(--color-surface)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.12)' : 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)' }}>ROLE #{r.id}</span>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '2px 8px',
                    borderRadius: 999,
                    background: isSelected ? 'var(--color-primary)' : 'var(--color-bg)',
                    color: isSelected ? '#fff' : 'var(--color-text-muted)',
                  }}
                >
                  {r.percentage}% market share
                </span>
              </div>

              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text)', marginBottom: 6 }}>
                {r.name}
              </div>

              <div style={{ fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.4, marginBottom: 12 }}>
                {r.description}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {(r.top_terms || []).slice(0, 4).map((term) => (
                  <span
                    key={term}
                    style={{
                      fontSize: 10,
                      padding: '2px 6px',
                      borderRadius: 4,
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    #{term}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Role Deep Dive */}
      {roleDetail && (
        <div style={{ background: 'var(--color-surface)', padding: 24, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 24, borderBottom: '1px solid var(--color-border)', paddingBottom: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Role Deep-Dive
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: '4px 0 6px 0', color: 'var(--color-text)' }}>
                {roleDetail.name}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)', maxWidth: 650 }}>
                {roleDetail.description}
              </p>
            </div>

            <button
              onClick={() => navigate('/my-skill-gap')}
              style={{
                padding: '10px 20px',
                background: 'var(--color-primary)',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              🎯 Evaluate Your Fit for this Role →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {/* Must-Have Skills */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)' }} />
                Must-Have Core Skills (&gt;20% demand)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(roleDetail.must_have_skills || []).map((s) => (
                  <div key={s.skill} style={{ background: 'var(--color-bg)', padding: '10px 12px', borderRadius: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                      <span style={{ color: 'var(--color-text)' }}>{s.skill}</span>
                      <span style={{ color: 'var(--color-primary)' }}>{s.percentage}%</span>
                    </div>
                    <div style={{ width: '100%', height: 6, background: 'var(--color-border)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, s.percentage * 1.5)}%`, height: '100%', background: 'var(--color-primary)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nice-to-Have Skills */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-secondary, #0f766e)' }} />
                Nice-to-Have Differentiators (8%–20%)
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(roleDetail.nice_to_have_skills || []).map((s) => (
                  <div key={s.skill} style={{ background: 'var(--color-bg)', padding: '10px 12px', borderRadius: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                      <span style={{ color: 'var(--color-text)' }}>{s.skill}</span>
                      <span style={{ color: 'var(--color-secondary, #0f766e)' }}>{s.percentage}%</span>
                    </div>
                    <div style={{ width: '100%', height: 6, background: 'var(--color-border)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${Math.min(100, s.percentage * 2)}%`, height: '100%', background: 'var(--color-secondary, #0f766e)' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Skill Bundles */}
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-warning)' }} />
                Frequently Co-Occurring Bundles
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {(roleDetail.skill_bundles || []).length === 0 ? (
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>No bundles recorded for this cluster.</div>
                ) : (
                  (roleDetail.skill_bundles || []).map((b) => (
                    <div
                      key={b.bundle}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 8,
                        background: 'var(--color-bg)',
                        border: '1px solid var(--color-border)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>{b.bundle}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-warning)' }}>{b.support_pct}% support</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
