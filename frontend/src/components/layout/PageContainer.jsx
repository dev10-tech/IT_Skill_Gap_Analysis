export default function PageContainer({ children }) {
  return (
    <main className="main-content" id="main-content" tabIndex={-1}>
      <div className="page-container">
        {children}
      </div>
    </main>
  );
}
