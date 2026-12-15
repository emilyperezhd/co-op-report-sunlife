import SectionHead from "@/components/report/SectionHead";
import SectionNext from "@/components/report/SectionNext";
import WorkRow from "@/components/report/WorkRow";
import Placeholder from "@/components/report/Placeholder";

export default function WorkSection({ report }) {
  return (
    <section className="section" id="work">
      <div className="grid12">
        <SectionHead number="03" title="The Work" sticky={false} />
      </div>

      {report.work.length ? (
        <div className="work-list">
          {report.work.map((item) => (
            <WorkRow item={item} key={item.number} />
          ))}
        </div>
      ) : (
        <div className="grid12 work-empty">
          <div className="col-content">
            <Placeholder />
          </div>
        </div>
      )}
      <SectionNext index={2} />
    </section>
  );
}