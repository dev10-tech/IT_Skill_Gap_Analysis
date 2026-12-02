/**
 * JobRoleChart — Horizontal bar chart for jobs by role.
 */
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';

const COLORS = ['#2563EB', '#0F766E', '#7C3AED', '#D97706', '#059669', '#DC2626', '#0891B2', '#64748B'];

export default function JobRoleChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 40, bottom: 4, left: 16 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
        <XAxis
          type="number"
          tick={{ fontSize: 11, fill: '#64748B' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => v.toLocaleString()}
        />
        <YAxis
          type="category"
          dataKey="role"
          width={150}
          tick={{ fontSize: 11, fill: '#0F172A' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          formatter={(value) => [value.toLocaleString(), 'Job Postings']}
          contentStyle={{ borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 13 }}
        />
        <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={18}
          label={{ position: 'right', fontSize: 11, fill: '#64748B', formatter: (v) => v.toLocaleString() }}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
