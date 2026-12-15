import { useEffect } from "react";
import TermCard from "@/components/home/TermCard";
import { SUMMER_2026 } from "@/components/report/content-summer";
import { FALL_2026 } from "@/components/report/content-fall";

export default function HomePage() {
  useEffect(() => {
    document.title = "Co-op Work Reports · Emily Perez";
  }, []);

  return (
    <div className="site home">
      <div className="home-strip label">
        <span>Co-op Work Reports</span>
        <span className="home-strip-right">Emily Perez</span>
      </div>

      <main className="home-main">
        <p className="label home-eyebrow">Emily Perez · Computer Science Student</p>

        <h1 className="home-title display">
          Every co-op term,
          <br />
          <em>written up in full.</em>
        </h1>

        <p className="home-intro">
          I'm Emily Perez, a computer science student. This is where I keep my co-op work
          reports — one per term, with the projects I worked on, the teams I was on, and
          what I took away from it. Pick a term to read its report.
        </p>

        <div className="term-cards">
          <TermCard
            to="/summer-2026"
            termNumber={SUMMER_2026.termNumber}
            name="Summer"
            year="2026"
            employer={SUMMER_2026.employer}
            descriptor={SUMMER_2026.descriptor}
            variant="light"
          />
          <TermCard
            to="/fall-2026"
            termNumber={FALL_2026.termNumber}
            name="Fall"
            year="2026"
            employer={FALL_2026.employer}
            descriptor={FALL_2026.descriptor}
            variant="dark"
          />
        </div>
      </main>

      <div className="home-foot label">
        Employer · Goals · The Work · Photos · Conclusion · Acknowledgments
      </div>
    </div>
  );
}