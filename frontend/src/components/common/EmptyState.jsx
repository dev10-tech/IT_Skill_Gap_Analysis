/**
 * EmptyState — shown when data is unavailable (e.g. salary, location, trends).
 * Per Design.md §17: display a clear message, not an empty chart.
 */
export default function EmptyState({ icon = '📭', title, description, children }) {
  return (
    <div className="empty-state" role="status" aria-label={title}>
      <div className="empty-state-icon" aria-hidden="true">{icon}</div>
      <div className="empty-state-title">{title}</div>
      {description && (
        <p className="empty-state-text">{description}</p>
      )}
      {children}
    </div>
  );
}
