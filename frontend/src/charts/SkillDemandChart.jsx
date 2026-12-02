/**
 * SkillDemandChart — Horizontal bar chart with gradient fills.
 * Chart type: horizontal bar (Design.md §21 — "Ranking → Horizontal bar chart").
 * Uses linearGradient SVG defs for a polished visual.
 */
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';

/* Category → gradient stop colors */
const CATEGORY_COLORS = {
  'Programming Languages': ['#2563EB', '#60A5FA'],
  'Databases':             ['#0F766E', '#2DD4BF'],
  'Cloud':                 ['#7C3AED', '#A78BFA'],
  'DevOps':                ['#D97706', '#FCD34D'],
  'Frontend':              ['#DB2777', '#F472B6'],
  'Backend':               ['#DC2626', '#F87171'],
  'AI/ML':                 ['#059669', '#34D399'],
  'Data Science':          ['#0891B2', '#38BDF8'],
};

const DEFAULT_GRAD = ['#2563EB', '#3B82F6'];

function getGrad(category) {
  return CATEGORY_COLORS[category] || DEFAULT_GRAD;
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #E2E8F0',
      borderRadius: 10,
      padding: '10px 14px',
      boxShadow: '0 8px 24px rgba(0,0,0,.12)',
      minWidth: 160,
    }}>
      <div style={{ fontWeight: 700, marginBottom: 4, fontSize: 13 }}>{label}</div>
      <div style={{ fontSize: 13, color: '#64748B' }}>
        Demand: <strong style={{ color: '#2563EB' }}>{d.demand}%</strong>
      </div>
      {d.count && (
        <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
          ~{d.count.toLocaleString()} job postings (demo)
        </div>
      )}
      {d.category && (
        <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 1 }}>
          {d.category}
        </div>
      )}
    </div>
  );
};

export default function SkillDemandChart({ data }) {
  const chartData = [...data]
    .sort((a, b) => b.demand - a.demand)
    .slice(0, 12)
    .map((d) => ({
      name: d.skill,
      demand: d.demand,
      count: d.count,
      category: d.category,
    }));

  /* Build unique gradient IDs */
  const gradIds = chartData.map((_, i) => `sdGrad${i}`);

  return (
    <div style={{ width: '100%' }}>
      {/* SVG defs for gradients — rendered once outside chart */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {chartData.map((d, i) => {
            const [c1, c2] = getGrad(d.category);
            return (
              <linearGradient key={i} id={gradIds[i]} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor={c1} stopOpacity={1} />
                <stop offset="100%" stopColor={c2} stopOpacity={0.75} />
              </linearGradient>
            );
          })}
        </defs>
      </svg>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 4, right: 56, bottom: 4, left: 8 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
            stroke="#F1F5F9"
          />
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
            width={118}
            tick={{ fontSize: 12, fill: '#0F172A', fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(37,99,235,.05)' }} />
          <Bar
            dataKey="demand"
            radius={[0, 6, 6, 0]}
            barSize={18}
            isAnimationActive
            animationDuration={800}
            animationEasing="ease-out"
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={`url(#${gradIds[i]})`} />
            ))}
            <LabelList
              dataKey="demand"
              position="right"
              formatter={(v) => `${v}%`}
              style={{ fontSize: 11, fill: '#64748B', fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
