/**
 * LoadingState — skeleton placeholder while data loads (Design.md §16).
 */
export default function LoadingState({ rows = 3, height = 200 }) {
  return (
    <div aria-busy="true" aria-label="Loading data" role="status">
      <div
        style={{
          height,
          background: 'linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s infinite',
          borderRadius: '8px',
        }}
      />
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
