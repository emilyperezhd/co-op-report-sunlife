import SectionHead from "@/components/report/SectionHead";
import SectionNext from "@/components/report/SectionNext";
import Placeholder from "@/components/report/Placeholder";

export default function ConclusionSection({ report }) {
  return (
    <section className="section" id="conclusion">
      <div className="grid12">
        <SectionHead number="05" title="Conclusion" sticky={false} />
        <div className="conclusion-wrap">
          {report.conclusion ? (
            <p className="conclusion-text display">{report.conclusion}</p>
          ) : (
            <Placeholder />
          )}
        </div>
      </div>
      <SectionNext index={4} />
    </section>
  );
}