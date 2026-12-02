import { useState, useEffect } from 'react';
import { getCurriculumMap } from '../services/curriculumService';
import DemoBanner from '../components/common/DemoBanner';

export default function CurriculumCoverage() {
  const [data, setData] = useState(null);
  const [activeSem, setActiveSem] = useState(1);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    async function loadCurriculum() {
      const res = await getCurriculumMap();
      setIsOffline(res.isOffline);
      setData(res.data);
    }
    loadCurriculum();
  }, []);

  if (!data) {
    return <div style={{ padding: 40, textAlign: 'center' }}>Loading curriculum mapping...</div>;
  }

  const currentSemester = data.semesters.find((s) => s.semester === activeSem) || data.semesters[0];

  const getStatusBadge = (status) => {
    if (status === 'Covered') {
      return {
        bg: 'var(--color-success-faint, #f0fdf4)',
        color: 'var(--color-success, #16a34a)',
        border: '1px solid var(--color-success, #16a34a)',
      };
    }
    if (status === 'Partial') {
      return {
        bg: 'var(--color-warning-faint, #fffbeb)',
        color: 'var(--color-warning, #d97706)',
        border: '1px solid var(--color-warning, #d97706)',
      };
    }
    return {
      bg: 'var(--color-danger-faint, #fef2f2)',
      color: 'var(--color-danger, #dc2626)',
      border: '1px solid var(--color-danger, #dc2626)',
    };
  };

  return (
    <div className="page-container">
      {isOffline && (
        <DemoBanner message="Loaded academic curriculum matrix from local curated NEP-2020 dataset." />
      )}

      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: '0 0 8px 0', color: 'var(--color-text)' }}>
          🎓 Academic Curriculum Coverage Audit
        </h1>
        <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 14 }}>
          Empirical comparison between the <strong>{data.institution} — {data.program} ({data.curriculum_framework})</strong> syllabus and real-world IT job posting requirements.
        </p>
      </div>

      {/* Curation Notice */}
      <div
        style={{
          padding: '12px 16px',
          borderRadius: 8,
          background: 'var(--color-primary-faint, #eff6ff)',
          borderLeft: '4px solid var(--color-primary)',
          color: 'var(--color-text)',
          fontSize: 13,
          marginBottom: 24,
        }}
      >
        ℹ️ <strong>Academic Note:</strong> {data.curation_note}
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 28 }}>
        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Curriculum Alignment Score</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-primary)' }}>
            {data.summary_metrics.curriculum_coverage_score_pct}%
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Moderate-to-Strong coverage</div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Fully Covered Industry Skills</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-success)' }}>
            {data.summary_metrics.fully_covered_skills}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>SQL, Python, Java, Core OOP, DSA</div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Partially Covered Skills</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-warning)' }}>
            {data.summary_metrics.partially_covered_skills}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Cloud, Docker, Spring, Testing</div>
        </div>

        <div style={{ background: 'var(--color-surface)', padding: 18, borderRadius: 12, border: '1px solid var(--color-border)' }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 4 }}>Missing High-Demand Skills</div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--color-danger)' }}>
            {data.summary_metrics.missing_high_demand_skills}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Kubernetes, GenAI, Kafka, TS</div>
        </div>
      </div>

      {/* Semester Navigation */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {data.semesters.map((sem) => {
          const active = sem.semester === activeSem;
          return (
            <button
              key={sem.semester}
              onClick={() => setActiveSem(sem.semester)}
              style={{
                padding: '10px 18px',
                borderRadius: 8,
                border: active ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                background: active ? 'var(--color-primary)' : 'var(--color-surface)',
                color: active ? '#fff' : 'var(--color-text)',
                fontWeight: active ? 600 : 500,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Semester {sem.semester}
            </button>
          );
        })}
      </div>

      {/* Course Audit Table */}
      <div style={{ background: 'var(--color-surface)', borderRadius: 12, border: '1px solid var(--color-border)', overflow: 'hidden', marginBottom: 28 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)', background: 'var(--color-bg)' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: 'var(--color-text)' }}>
            {currentSemester.title}
          </h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <th style={{ padding: '12px 16px', width: 90 }}>Code</th>
                <th style={{ padding: '12px 16px' }}>Course Title</th>
                <th style={{ padding: '12px 16px', width: 80 }}>Credits</th>
                <th style={{ padding: '12px 16px' }}>Mapped Taxonomy Skills</th>
                <th style={{ padding: '12px 16px', width: 110 }}>Coverage</th>
                <th style={{ padding: '12px 16px' }}>Industry Alignment Note</th>
              </tr>
            </thead>
            <tbody>
              {currentSemester.courses.map((course) => {
                const badge = getStatusBadge(course.coverage_status);
                return (
                  <tr key={course.course_code} style={{ borderBottom: '1px solid var(--color-border-light)' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {course.course_code}
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 600, color: 'var(--color-text)' }}>
                      {course.course_name}
                    </td>
                    <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}>
                      {course.credits}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {course.mapped_skills.map((s) => (
                          <span
                            key={s}
                            style={{
                              fontSize: 11,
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
                    <td style={{ padding: '14px 16px' }}>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: 999,
                          background: badge.bg,
                          color: badge.color,
                          border: badge.border,
                        }}
                      >
                        {course.coverage_status}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)', fontSize: 12 }}>
                      {course.industry_alignment}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Missing High-Demand Skills Recommendation Box */}
      <div style={{ background: 'var(--color-surface)', padding: 22, borderRadius: 12, border: '1px solid var(--color-border)' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px 0', color: 'var(--color-danger)' }}>
          🚨 High-Priority Curriculum Reform Targets
        </h3>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 16 }}>
          These skills demonstrate double-digit hiring frequency in current job descriptions but are currently missing from the university core syllabus:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
          {data.missing_critical_skills.map((item) => (
            <div
              key={item.skill}
              style={{
                padding: 14,
                borderRadius: 8,
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderLeft: '4px solid var(--color-danger)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text)' }}>{item.skill}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-danger)' }}>
                  Demand: {item.industry_demand_pct}%
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                💡 <strong>Action:</strong> {item.recommendation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
