/**
 * ErrorState — shown on API/load failures (Design.md §18).
 * Does NOT expose stack traces. Shows a safe user-facing message.
 */
export default function ErrorState({ title = 'Unable to load data', description, onRetry }) {
  return (
    <div className="empty-state" role="alert" aria-label={title}>
      <div className="empty-state-icon" aria-hidden="true">⚠️</div>
      <div className="empty-state-title">{title}</div>
      {description && (
        <p className="empty-state-text">{description}</p>
      )}
      {onRetry && (
        <button className="btn btn-outline" onClick={onRetry} aria-label="Retry loading data">
          Retry
        </button>
      )}
    </div>
  );
}
