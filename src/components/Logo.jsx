export default function Logo({ compact = false }) {
  return (
    <div className={`brand ${compact ? "brand--compact" : ""}`}>
      <div className="brand-mark" aria-hidden="true">
        <span className="brand-dot" />
        <span className="brand-arc brand-arc--one" />
        <span className="brand-arc brand-arc--two" />
      </div>
      {!compact && (
        <div>
          <strong>Cadence</strong>
          <small>SaaS</small>
        </div>
      )}
    </div>
  );
}
