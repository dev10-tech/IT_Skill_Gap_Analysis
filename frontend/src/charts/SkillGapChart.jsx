/**
 * SkillGapChart — Grouped horizontal bar chart.
 * Industry Demand vs Student Skill, side by side.
 * Design.md §8 — "Grouped horizontal bar chart".
 */
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const industry = payload.find((p) => p.dataKey === 'industryDemand');
  const student  = payload.find((p) => p.dataKey === 'studentSkill');
  const gap = industry && student
    ? (industry.value - student.value).toFixed(1)
    : null;

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 10,
      padding: '10px 14px',
      boxShadow: '0 8px 24px rgba(0,0,0,.12)',
      minWidth: 190,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 13 }}>{label}</div>
      {industry && (
        <div style={{ fontSize: 12, color: '#2563EB', display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span>Industry Demand</span>
          <strong>{industry.value}%</strong>
        </div>
      )}
      {student && (
        <div style={{ fontSize: 12, color: '#0F766E', display: 'flex', justifyContent: 'space-between', gap: 16, marginTop: 2 }}>
          <span>Student Skill</span>
          <strong>{student.value}%</strong>
        </div>
      )}
      {gap !== null && (
        <div style={{
          fontSize: 12,
          color: parseFloat(gap) > 0 ? '#DC2626' : '#16A34A',
          marginTop: 6,
          paddingTop: 6,
          borderTop: '1px solid #F1F5F9',
          fontWeight: 700,
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <span>Observed Gap</span>
          <span>{parseFloat(gap) > 0 ? '+' : ''}{gap}%</span>
        </div>
      )}
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <div style={{ display: 'flex', gap: 20, justifyContent: 'center', padding: '8px 0 0', fontSize: 12 }}>
    {payload?.map((entry) => (
      <div key={entry.value} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 12, height: 12, borderRadius: 3, background: entry.color }} />
        <span style={{ color: '#64748B', fontWeight: 600 }}>
          {entry.value === 'industryDemand' ? 'Industry Demand' : 'Student Skill'}
        </span>
      </div>
    ))}
  </div>
);

export default function SkillGapChart({ data }) {
  const chartData = [...data]
    .sort((a, b) => b.gap - a.gap)
    .slice(0, 10)
    .map((d) => ({
      name: d.skill,
      industryDemand: d.industryDemand,
      studentSkill: d.studentSkill,
    }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ top: 4, right: 24, bottom: 4, left: 8 }}
        barCategoryGap="30%"
      >
        {/* Gradient defs */}
        <defs>
          <linearGradient id="gradIndustry" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#2563EB" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity={0.8} />
          </linearGradient>
          <linearGradient id="gradStudent" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#0F766E" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity={0.8} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
        <XAxis
          type="number"
          domain={[0, 50]}
          tickFormatter={(v) => `${v}%`}
          tick={{ fontSize: 11, fill: '#64748B' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={122}
          tick={{ fontSize: 12, fill: '#0F172A', fontWeight: 500 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(37,99,235,.04)' }} />
        <Legend content={<CustomLegend />} />
        <ReferenceLine x={0} stroke="#E2E8F0" />
        <Bar dataKey="industryDemand" fill="url(#gradIndustry)" barSize={10} radius={[0, 4, 4, 0]} animationDuration={700} />
        <Bar dataKey="studentSkill"   fill="url(#gradStudent)"  barSize={10} radius={[0, 4, 4, 0]} animationDuration={900} />
      </BarChart>
    </ResponsiveContainer>
  );
}
