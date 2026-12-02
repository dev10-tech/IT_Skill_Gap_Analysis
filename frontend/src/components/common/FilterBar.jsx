/**
 * FilterBar — consistent filter controls across analytics pages (Design.md §15).
 * Receives filter config and calls onApply/onReset.
 */
export default function FilterBar({ filters, values, onChange, onApply, onReset }) {
  return (
    <div className="filter-bar" role="search" aria-label="Analysis filters">
      {filters.map((f) => (
        <div className="filter-group" key={f.key}>
          <label className="filter-label" htmlFor={`filter-${f.key}`}>
            {f.label}
          </label>
          {f.type === 'select' ? (
            <select
              id={`filter-${f.key}`}
              className="filter-select"
              value={values[f.key] || 'all'}
              onChange={(e) => onChange(f.key, e.target.value)}
              aria-label={f.label}
            >
              <option value="all">All</option>
              {f.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`filter-${f.key}`}
              type={f.type || 'text'}
              className="filter-input"
              placeholder={f.placeholder || ''}
              value={values[f.key] || ''}
              onChange={(e) => onChange(f.key, e.target.value)}
              aria-label={f.label}
            />
          )}
        </div>
      ))}
      <div className="filter-actions">
        <button className="btn btn-primary" onClick={onApply} id="filter-apply-btn">
          Apply Filters
        </button>
        <button className="btn btn-outline" onClick={onReset} id="filter-reset-btn">
          Reset
        </button>
      </div>
    </div>
  );
}
