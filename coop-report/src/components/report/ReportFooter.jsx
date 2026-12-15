import { Link } from "react-router-dom";

export default function ReportFooter({ report }) {
  return (
    <footer className="report-footer">
      <div className="footer-top">
        <div>
          <p className="footer-name display">{report.name}</p>
          <p className="footer-term label">{report.reportType}</p>
        </div>
        <div className="footer-links label">
          <Link to="/">Home</Link>
          <Link to="/summer-2026">Summer 2026</Link>
          <Link to="/fall-2026">Fall 2026</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <p className="footer-bottom label">
        {report.name} · {report.role} · {report.employer} · {report.term}
      </p>
    </footer>
  );
}