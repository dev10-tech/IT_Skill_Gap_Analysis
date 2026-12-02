/**
 * DemoBanner — shown on every page that uses demo/mock data.
 * Required per PRD §10: "Synthetic data must be clearly labeled as synthetic."
 */
export default function DemoBanner({ message }) {
  return (
    <div className="demo-banner" role="alert" aria-label="Demo data notice">
      <span className="demo-banner-icon" aria-hidden="true">⚠️</span>
      <div>
        <div className="demo-banner-title">DEMO DATA — Not Real Research Results</div>
        <div className="demo-banner-text">
          {message ||
            'All values on this page are illustrative mock data used for UI demonstration only. ' +
            'Real analytics will replace this data once the Python pipeline and Spring Boot API integration is complete ' +
            '(Phases 4–12).'}
        </div>
      </div>
    </div>
  );
}
