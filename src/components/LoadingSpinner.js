export default function LoadingSpinner() {
  return (
    <div className="loading-wrap">
      <div className="spinner-ring" />
      <p className="loading-label">Analysing your application…</p>
      <p className="loading-sub">This usually takes 10–15 seconds.</p>
    </div>
  );
}
