import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SECTIONS } from "@/components/report/sections";

export default function ReportHeader({ term }) {
  const [active, setActive] = useState(SECTIONS[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const found = SECTIONS.find((s) => s.id === visible[0].target.id);
          if (found) setActive(found);
        }
      },
      { rootMargin: "-64px 0px -55% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="report-header">
      <Link to="/" className="hdr-home label">
        ← Home
      </Link>
      <span className="hdr-term label">{term}</span>
      <span className="hdr-section label">
        <span className="hdr-section-num">{active.number}</span>
        {active.label}
      </span>
    </header>
  );
}