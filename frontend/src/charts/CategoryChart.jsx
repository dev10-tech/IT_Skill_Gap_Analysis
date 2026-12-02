/**
 * CategoryChart — Interactive Donut & Radial visualization for Skill Categories.
 * Provides a clean donut chart with glowing slices, custom tooltip with percentage & count,
 * and an interactive legend.
 */
import React, { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const CATEGORY_COLORS = {
  'Programming Languages': '#2563EB',
  'Databases': '#0D9488',
  'Cloud': '#8B5CF6',
  'DevOps': '#F59E0B',
  'Frontend': '#10B981',
  'Backend': '#EC4899',
  'AI/ML': '#06B6D4',
  'Data Science': '#6366F1',
  'Testing/QA': '#64748B',
  'Tools/Platforms': '#3B82F6',
};

const DEFAULT_COLORS = [
  '#2563EB', '#0D9488', '#8B5CF6', '#F59E0B', '#10B981',
  '#EC4899', '#06B6D4', '#6366F1', '#64748B'
];

const getColor = (cat, idx) => CATEGORY_COLORS[cat] || DEFAULT_COLORS[idx % DEFAULT_COLORS.length];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  const color = item.payload.fill || getColor(item.name, 0);

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.96)',
      backdropFilter: 'blur(8px)',
      border: '1px solid #E2E8F0',
      borderRadius: '10px',
      padding: '10px 14px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
      minWidth: 150
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <span style={{
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: color,
          display: 'inline-block'
        }} />
        <span style={{ fontWeight: 700, fontSize: 13, color: '#1E293B' }}>{item.name}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B' }}>
        <span>Market Share:</span>
        <strong style={{ color: '#0F172A' }}>{item.value}%</strong>
      </div>
      {item.payload.count && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', marginTop: 3 }}>
          <span>Job Mentions:</span>
          <strong style={{ color: color }}>{item.payload.count.toLocaleString()}</strong>
        </div>
      )}
    </div>
  );
};

export default function CategoryChart({ data = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!data || data.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#94A3B8' }}>No category data available</div>;
  }

  const chartData = data.map((item, idx) => ({
    ...item,
    fill: getColor(item.category, idx),
  }));

  return (
    <div style={{ width: '100%', height: 290, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
          <Tooltip content={<CustomTooltip />} />
          <Pie
            data={chartData}
            dataKey="share"
            nameKey="category"
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            cornerRadius={4}
            animationDuration={800}
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.fill}
                stroke={activeIndex === index ? '#1E293B' : 'transparent'}
                strokeWidth={activeIndex === index ? 2 : 0}
                style={{
                  outline: 'none',
                  cursor: 'pointer',
                  filter: activeIndex === index ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' : 'none',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </Pie>
          <Legend
            layout="horizontal"
            verticalAlign="bottom"
            align="center"
            iconType="circle"
            wrapperStyle={{ paddingTop: '10px', fontSize: '11px' }}
            formatter={(value) => <span style={{ color: '#475569', fontWeight: 500 }}>{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
