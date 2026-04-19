'use client';

export function PanelHeader({ id, title }) {
  return (
    <div className="panel-header">
      <span className="panel-header-id">{id}</span>
      <span className="panel-header-title">{title}</span>
    </div>
  );
}

export function ReportCard({ text }) {
  if (!text) return null;
  return (
    <div className="report-box">
      {text.split('\n').map((line, i) => {
        // Highlight key-value lines
        const isHeader = line.includes('REPORT') || line.trim() === '';
        const isBullet = line.startsWith('•') || line.startsWith('►');
        const isKeyVal = line.includes(' : ') && !line.startsWith('•');

        if (isKeyVal) {
          const [key, ...rest] = line.split(' : ');
          return (
            <div key={i}>
              <span style={{ color: 'var(--dim)' }}>{key} : </span>
              <span className="report-highlight">{rest.join(' : ')}</span>
            </div>
          );
        }

        if (line.startsWith('ANALYST VERDICT') || line.startsWith('COMMANDER\'S BRIEF')) {
          return (
            <div key={i} style={{ marginTop: 8, color: 'var(--cyan)' }}>
              {line}
            </div>
          );
        }

        return (
          <div key={i} style={{ color: isBullet ? 'var(--text)' : isHeader ? 'var(--green)' : undefined }}>
            {line || '\u00A0'}
          </div>
        );
      })}
    </div>
  );
}

export function MetricsRow({ metrics }) {
  return (
    <div className="metrics-row">
      {metrics.map(({ label, value }, i) => (
        <div className="metric-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
          <div className="metric-label">{label}</div>
          <div className="metric-value">{value || 'N/A'}</div>
        </div>
      ))}
    </div>
  );
}

export function LoadingSpinner({ text = 'PROCESSING ANALYSIS' }) {
  return (
    <div className="loading-overlay">
      <div className="spinner-ring" />
      <div className="loading-text">
        [ {text}
        <span className="loading-dots">
          <span>.</span><span>.</span><span>.</span>
        </span>
        ]
      </div>
    </div>
  );
}

export function Alert({ type = 'info', children }) {
  return (
    <div className={`alert alert-${type}`}>
      <span>{children}</span>
    </div>
  );
}
