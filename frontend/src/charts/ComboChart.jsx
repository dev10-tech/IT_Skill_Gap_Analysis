/**
 * ComboChart — Visualizes top co-occurring skill pairs/triples by Support %
 * and co-occurrence count with interactive gradients.
 */
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.96)',
      backdropFilter: 'blur(8px)',
      border: '1px solid #E2E8F0',
      borderRadius: '10px',
      padding: '10px 14px',
      boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
    }}>
      <div style={{ fontWeight: 700, fontSize: 13, color: '#1E293B', marginBottom: 4 }}>
        {item.combo}
      </div>
      <div style={{ fontSize: 12, color: '#64748B', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <span>Support %:</span>
        <strong style={{ color: '#2563EB' }}>{item.support}%</strong>
      </div>
      <div style={{ fontSize: 12, color: '#64748B', display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 2 }}>
        <span>Co-occurrences:</span>
        <strong style={{ color: '#0F766E' }}>{item.count?.toLocaleString()}</strong>
      </div>
    </div>
  );
};

export default function ComboChart({ data = [] }) {
  if (!data || data.length === 0) return null;

  // Take top 6-8 combinations
  const displayData = data.slice(0, 8);

  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={displayData}
          margin={{ top: 5, right: 30, bottom: 5, left: 20 }}
        >
          <defs>
            <linearGradient id="comboGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563EB" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.9} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
          <XAxis
            type="number"
            tickFormatter={(v) => `${v}%`}
            tick={{ fontSize: 11, fill: '#64748B' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="combo"
            width={160}
            tick={{ fontSize: 11, fill: '#334155', fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="support"
            fill="url(#comboGradient)"
            radius={[0, 6, 6, 0]}
            barSize={18}
            animationDuration={800}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
