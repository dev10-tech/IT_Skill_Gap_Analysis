export default function Header({ pageTitle, onMenuClick, sidebarOpen }) {
  return (
    <header className="header" role="banner">
      <button
        className={`header-menu-btn btn${sidebarOpen ? ' active' : ''}`}
        onClick={onMenuClick}
        aria-label={sidebarOpen ? "Slide close sidebar (Ctrl+B)" : "Slide open sidebar (Ctrl+B)"}
        title={sidebarOpen ? "Slide close sidebar (Ctrl+B)" : "Slide open sidebar (Ctrl+B)"}
        id="mobile-menu-btn"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <h1 className="header-page-title">{pageTitle}</h1>

      <div className="header-badges">
        <span className="badge badge-phase" title="Phase 7 Survey & Phase 8 Skill Gap Analysis Complete">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
          Phase 7 & 8: Active ✓
        </span>
        <span
          className="badge"
          style={{ background: 'rgba(34,197,94,0.15)', color: '#16a34a', border: '1px solid rgba(34,197,94,0.3)', fontWeight: 700 }}
          title="Real primary survey data — N=200 respondents, Oct 2026"
        >
          ✅ Real Survey · N=200
        </span>
        <span
          className="badge badge-info"
          title="Dataset: IT Job Posts Descriptions (Kaggle CC0, 10,000 records)"
        >
          10,000 Jobs Dataset
        </span>
      </div>
    </header>
  );
}
