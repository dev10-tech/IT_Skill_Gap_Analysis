import { useState, useEffect, useMemo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';
import { getRoles, getRoleSkills } from '../services/rolesService';
import DemoBanner from '../components/common/DemoBanner';

const PROFICIENCY_LEVELS = [
  { label: 'None (0%)', value: 0.0, color: 'var(--color-text-muted)' },
  { label: 'Beginner (33%)', value: 0.33, color: 'var(--color-warning)' },
  { label: 'Intermediate (66%)', value: 0.66, color: 'var(--color-primary)' },
  { label: 'Advanced (100%)', value: 1.0, color: 'var(--color-success)' },
];

const LOCAL_STORAGE_KEY = 'myskillgap_state_v1';

export default function MySkillGap() {
  const [roles, setRoles] = useState([]);
  const [selectedRoleSlug, setSelectedRoleSlug] = useState('fullstack-web');
  const [roleData, setRoleData] = useState(null);
  const [userSkills, setUserSkills] = useState({});
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  // Load saved state from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.roleSlug) setSelectedRoleSlug(parsed.roleSlug);
        if (parsed.skills) setUserSkills(parsed.skills);
      }
    } catch (e) {
      console.warn('Could not read from localStorage:', e);
    }
  }, []);

  // Fetch roles list
  useEffect(() => {
    async function loadRoles() {
      const res = await getRoles();
      setIsOffline(res.isOffline);
      setRoles(res.roles);
    }
    loadRoles();
  }, []);

  // Fetch skills for selected role
  useEffect(() => {
    async function loadRoleSkills() {
      setLoading(true);
      const res = await getRoleSkills(selectedRoleSlug);
      setRoleData(res.role);
      setLoading(false);
    }
    if (selectedRoleSlug) {
      loadRoleSkills();
    }
  }, [selectedRoleSlug]);

  // Persist selections
  const handleProficiencyChange = (skillName, val) => {
    setUserSkills((prev) => {
      const next = { ...prev, [skillName]: val };
      try {
        localStorage.setItem(
          LOCAL_STORAGE_KEY,
          JSON.stringify({ roleSlug: selectedRoleSlug, skills: next })
        );
      } catch (e) {
        console.warn('Failed to save to localStorage:', e);
      }
      return next;
    });
  };

  const handleRoleChange = (slug) => {
    setSelectedRoleSlug(slug);
    try {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ roleSlug: slug, skills: userSkills })
      );
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  };

  const resetAllSkills = () => {
    setUserSkills({});
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  // Calculations: Readiness score and radar data
  const analysis = useMemo(() => {
    if (!roleData || !roleData.all_skills || roleData.all_skills.length === 0) {
      return { readinessScore: 0, radarData: [], missingSkills: [], readyTier: 'Not Evaluated' };
    }

    const skills = roleData.all_skills;
    let weightedUserSum = 0;
    let totalDemandWeight = 0;

    const radarData = [];
    const missingSkills = [];

    skills.forEach((s) => {
      const userLevel = userSkills[s.skill] !== undefined ? userSkills[s.skill] : 0.0;
      const userScorePct = Math.round(userLevel * 100);
      const roleWeight = s.percentage || 20;

      weightedUserSum += userLevel * roleWeight;
      totalDemandWeight += roleWeight;

      if (radarData.length < 8) {
        radarData.push({
          subject: s.skill,
          RoleDemand: Math.min(100, Math.round(s.percentage * 1.5)),
          YourCapability: userScorePct,
        });
      }

      if (userLevel < 0.66) {
        missingSkills.push({
          skill: s.skill,
          tier: s.tier || 'Must-Have',
          demand: s.percentage,
          currentLevel: userLevel,
          gapWeight: Math.round((1.0 - userLevel) * (s.percentage || 15)),
        });
      }
    });

    const readinessScore = totalDemandWeight > 0 ? Math.round((weightedUserSum / totalDemandWeight) * 100) : 0;

    let readyTier = 'Foundation Level';
    let tierColor = 'var(--color-danger)';
    if (readinessScore >= 75) {
      readyTier = 'Job Ready (High Fit)';
      tierColor = 'var(--color-success)';
    } else if (readinessScore >= 50) {
      readyTier = 'Competitive Trainee';
      tierColor = 'var(--color-primary)';
    } else if (readinessScore >= 30) {
      readyTier = 'Emerging Competency';
      tierColor = 'var(--color-warning)';
    }

    missingSkills.sort((a, b) => b.gapWeight - a.gapWeight);

    return { readinessScore, readyTier, tierColor, radarData, missingSkills };
  }, [roleData, userSkills]);

  return (
    <div className="page-container">
      {isOffline && (
        <DemoBanner message="Running in offline mode with cached role benchmarks and local student skill profiles." />
      )}

      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 8px 0', color: 'var(--color-text)' }}>
          🎯 MySkillGap — Personal Readiness Analyzer
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 14 }}>
          Evaluate your technical profile against real industry job roles. Your selections are automatically saved in local storage.
        </p>
      </div>

      {/* Role Selector Tabs */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 24 }}>
        {roles.map((r) => {
          const active = r.slug === selectedRoleSlug;
          return (
            <button
              key={r.slug}
              onClick={() => handleRoleChange(r.slug)}
              style={{
                padding: '10px 16px',
                borderRadius: 'var(--radius-md, 8px)',
                border: active ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                background: active ? 'var(--color-primary)' : 'var(--color-surface)',
                color: active ? '#fff' : 'var(--color-text)',
                fontWeight: active ? 600 : 500,
                fontSize: 13,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
              }}
            >
              {r.name}
            </button>
          );
        })}
      </div>

      {/* Top Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
        <div className="kpi-card" style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 6 }}>Target Role</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)' }}>
            {roleData?.name || 'Loading...'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 4 }}>
            Market Share: {roleData?.percentage || 0}% ({roleData?.job_count || 0} jobs)
          </div>
        </div>

        <div className="kpi-card" style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 6 }}>Role Readiness Score</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontSize: 32, fontWeight: 800, color: analysis.tierColor }}>
              {analysis.readinessScore}%
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, color: analysis.tierColor }}>
              {analysis.readyTier}
            </span>
          </div>
          <div style={{ width: '100%', height: 6, background: 'var(--color-border-light, #f1f5f9)', borderRadius: 3, marginTop: 8, overflow: 'hidden' }}>
            <div style={{ width: `${analysis.readinessScore}%`, height: '100%', background: analysis.tierColor, transition: 'width 0.4s ease' }} />
          </div>
        </div>

        <div className="kpi-card" style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 6 }}>Priority Skill Gaps</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-danger)' }}>
            {analysis.missingSkills.length} <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-muted)' }}>skills to target</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 4 }}>
            Focus on {analysis.missingSkills[0]?.skill || 'Must-Have skills'} first
          </div>
        </div>
      </div>

      {/* Main Grid: Radar Chart + Skill Assessment Table */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 24, marginBottom: 28 }}>
        {/* Radar Chart */}
        <div style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px 0', color: 'var(--color-text)' }}>
            📊 Competency Radar: You vs Industry
          </h3>
          <div style={{ width: '100%', height: 320 }}>
            <ResponsiveContainer>
              <RadarChart data={analysis.radarData}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--color-text)', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="var(--color-text-muted)" />
                <Radar name="Target Role Demand" dataKey="RoleDemand" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.25} />
                <Radar name="Your Capability" dataKey="YourCapability" stroke="var(--color-success)" fill="var(--color-success)" fillOpacity={0.4} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Learning Roadmap Recommendations */}
        <div style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: 'var(--color-text)' }}>
              🚀 Prioritized Learning Roadmap
            </h3>
            <button
              onClick={resetAllSkills}
              style={{
                fontSize: 12,
                color: 'var(--color-text-muted)',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Reset Assessment
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 320, overflowY: 'auto' }}>
            {analysis.missingSkills.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 10px', color: 'var(--color-success)' }}>
                🎉 Outstanding! You meet or exceed all core requirements for this role.
              </div>
            ) : (
              analysis.missingSkills.slice(0, 5).map((m, idx) => (
                <div
                  key={m.skill}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: 'var(--color-bg)',
                    borderLeft: `4px solid ${idx === 0 ? 'var(--color-danger)' : 'var(--color-warning)'}`,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text)' }}>
                      #{idx + 1} {m.skill}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                      {m.tier} • Industry Demand: {m.demand}%
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '4px 8px',
                      borderRadius: 4,
                      background: m.currentLevel === 0 ? 'var(--color-danger-faint, #fef2f2)' : 'var(--color-warning-faint, #fffbeb)',
                      color: m.currentLevel === 0 ? 'var(--color-danger)' : 'var(--color-warning)',
                    }}
                  >
                    {m.currentLevel === 0 ? 'Missing' : 'Upgrade to Advanced'}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Skill Checklist & Proficiency Selector */}
      <div style={{ background: 'var(--color-surface)', padding: 20, borderRadius: 12, border: '1px solid var(--color-border)' }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px 0', color: 'var(--color-text)' }}>
          📋 Self-Assessment: Set Your Skill Proficiency
        </h3>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 16 }}>
          Select your proficiency level for each required skill below. Your readiness score and personalized roadmap update in real-time.
        </p>

        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading skills...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
            {(roleData?.all_skills || []).map((s) => {
              const currentVal = userSkills[s.skill] !== undefined ? userSkills[s.skill] : 0.0;
              return (
                <div
                  key={s.skill}
                  style={{
                    padding: 14,
                    borderRadius: 8,
                    border: '1px solid var(--color-border)',
                    background: 'var(--color-bg)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-text)' }}>{s.skill}</span>
                    <span
                      style={{
                        fontSize: 11,
                        padding: '2px 6px',
                        borderRadius: 4,
                        background: s.tier === 'Must-Have' ? 'var(--color-primary-faint, #eff6ff)' : 'var(--color-border-light, #f1f5f9)',
                        color: s.tier === 'Must-Have' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                        fontWeight: 600,
                      }}
                    >
                      {s.tier || 'Core'}
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
                    {PROFICIENCY_LEVELS.map((lvl) => {
                      const active = currentVal === lvl.value;
                      return (
                        <button
                          key={lvl.value}
                          type="button"
                          onClick={() => handleProficiencyChange(s.skill, lvl.value)}
                          style={{
                            padding: '6px 2px',
                            fontSize: 10,
                            borderRadius: 4,
                            border: active ? `1px solid ${lvl.color}` : '1px solid var(--color-border)',
                            background: active ? lvl.color : 'var(--color-surface)',
                            color: active ? '#fff' : 'var(--color-text-muted)',
                            cursor: 'pointer',
                            fontWeight: active ? 700 : 500,
                            textAlign: 'center',
                          }}
                        >
                          {lvl.label.split(' ')[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
