import SectionHead from "@/components/report/SectionHead";
import SectionNext from "@/components/report/SectionNext";
import Placeholder from "@/components/report/Placeholder";

export default function EmployerSection({ report }) {
  const { intro, team, scope } = report.employerInfo;
  return (
    <section className="section" id="employer">
      <div className="grid12">
        <SectionHead number="01" title="Employer" />
        <div className="col-content body">
          {intro || team ? (
            <>
              {intro && <p className="lead">{intro}</p>}
              {team && <p>{team}</p>}
              {scope && <p>{scope}</p>}
            </>
          ) : (
            <Placeholder />
          )}
        </div>
      </div>
      <SectionNext index={0} />
    </section>
  );
}