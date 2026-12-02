/**
 * KpiCard — enhanced with icon zone, gradient accent, hover lift.
 */

/* Icon map — inline SVG per accent type */
const ICONS = {
  primary: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  secondary: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  success: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  warning: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 22 22 22"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
};

export default function KpiCard({ label, value, note, accent = 'primary', icon }) {
  const displayValue = value == null ? '—' : value.toLocaleString();
  const isPending    = value == null;

  return (
    <div className="kpi-card">
      <div className={`kpi-card-accent ${accent}`} aria-hidden="true" />
      <div className={`kpi-card-icon ${accent}`} aria-hidden="true">
        {icon || ICONS[accent] || ICONS.primary}
      </div>
      <div className="kpi-card-body">
        <div className="kpi-card-label">{label}</div>
        <div className={`kpi-card-value${isPending ? ' pending' : ''}`}>{displayValue}</div>
        {note && <div className="kpi-card-note">{note}</div>}
      </div>
    </div>
  );
}
