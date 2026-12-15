import { Link } from "react-router-dom";

export default function TermCard({
  to,
  termNumber,
  name,
  year,
  employer,
  descriptor,
  variant = "light",
  status,
}) {
  return (
    <Link to={to} className={`term-card term-card--${variant}`}>
      <span className="label term-card-label">{termNumber}</span>
      <span className="term-card-name display">
        {name} {year}
      </span>
      {employer && <span className="label term-card-employer">{employer}</span>}
      <span className="term-card-desc">{descriptor}</span>
      <span className="term-card-foot">
        {status ? <span className="status-tag">{status}</span> : <span />}
        <span className="term-card-action label">
          Open report
          <span className="term-card-arrow" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}