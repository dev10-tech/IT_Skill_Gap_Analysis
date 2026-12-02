/**
 * RadarSkillChart — Spider / Radar chart for Skill Gap visualization.
 * Compares Industry Demand % vs Student Skill % across key skills.
 */
import React from 'react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Legend, Tooltip
} from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const data = payload[0]?.payload;
  if (!data) return null;

  const gap = (data.industryDemand - data.studentSkill).toFixed(1);
  const isDeficit = Number(gap) > 0;

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.96)',
      backdropFilter: 'blur(8px)',
      border: '1px solid #E2E8F0',
      borderRadius: '10px',
      padding: '12px 16px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
      minWidth: 180
    }}>
      <div style={{ fontWeight: 700, fontSize: 14, color: '#0F172A', marginBottom: 8 }}>
        {data.skill}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
        <span style={{ color: '#2563EB', fontWeight: 600 }}>● Industry Demand:</span>
        <strong style={{ color: '#1E293B' }}>{data.industryDemand}%</strong>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
        <span style={{ color: '#0D9488', fontWeight: 600 }}>● Student Skill:</span>
        <strong style={{ color: '#1E293B' }}>{data.studentSkill}%</strong>
      </div>
      <div style={{
        borderTop: '1px solid #F1F5F9',
        paddingTop: 6,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 12
      }}>
        <span style={{ color: '#64748B' }}>Observed Gap:</span>
        <strong style={{ color: isDeficit ? '#DC2626' : '#16A34A' }}>
          {isDeficit ? `+${gap}% (Shortage)` : `${gap}% (Surplus)`}
        </strong>
      </div>
    </div>
  );
};

export default function RadarSkillChart({ data = [] }) {
  if (!data || data.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#94A3B8' }}>No skill data for radar view</div>;
  }

  // Format top 7-8 skills for clean polygon radar rendering
  const radarData = data.slice(0, 8);

  return (
    <div style={{ width: '100%', height: 360, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
          <PolarGrid stroke="#E2E8F0" strokeDasharray="3 3" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 'auto']}
            tick={{ fill: '#94A3B8', fontSize: 10 }}
            stroke="#CBD5E1"
          />
          <Tooltip content={<CustomTooltip />} />
          <Radar
            name="Industry Demand %"
            dataKey="industryDemand"
            stroke="#2563EB"
            fill="#3B82F6"
            fillOpacity={0.35}
            strokeWidth={2}
          />
          <Radar
            name="Student Skill %"
            dataKey="studentSkill"
            stroke="#0D9488"
            fill="#14B8A6"
            fillOpacity={0.35}
            strokeWidth={2}
          />
          <Legend
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ paddingTop: '15px', fontSize: '12px' }}
            formatter={(val) => <span style={{ color: '#334155', fontWeight: 600 }}>{val}</span>}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
