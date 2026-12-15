export default function Hero({ report }) {
  return (
    <header className="hero">
      <p className="label hero-label">
        {report.reportType} · {report.term}
      </p>
      <h1 className="hero-name display">{report.name}</h1>

      <div className="hero-rule" />

      <dl className="hero-meta">
        <div>
          <dt className="label">Role</dt>
          <dd>{report.role}</dd>
        </div>
        <div>
          <dt className="label">Employer</dt>
          <dd>{report.employer}</dd>
        </div>
        <div>
          <dt className="label">Term</dt>
          <dd>{report.term}</dd>
        </div>
        <div>
          <dt className="label">Report</dt>
          <dd>{report.reportType}</dd>
        </div>
      </dl>

      <div className="grid12 hero-lead-wrap">
        <p className="hero-abstract display">{report.abstract}</p>
      </div>
    </header>
  );
}