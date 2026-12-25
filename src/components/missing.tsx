export function MissingPage() {
  return (
    <main className="cb-main">
      <div className="cb-panel cb-missing">
        <h1>Page not found (404)</h1>
        <p>The page you requested does not exist on ChoirBellbird.</p>
        <a className="cb-btn cb-btn-plum" href="/">Back to directory</a>
      </div>
    </main>
  );
}
