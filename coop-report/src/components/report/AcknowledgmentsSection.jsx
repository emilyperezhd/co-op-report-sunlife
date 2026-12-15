import SectionHead from "@/components/report/SectionHead";
import Placeholder from "@/components/report/Placeholder";

export default function AcknowledgmentsSection({ report }) {
  const people = report.acknowledgments;
  return (
    <section className="section" id="acknowledgments">
      <div className="grid12">
        <SectionHead number="06" title="Acknowledgments" sticky={false} />
      </div>

      {people.length ? (
        <div className="acks">
          {people.map((a) => (
            <div className="ack" key={a.name}>
              <h3 className="display">{a.name}</h3>
              <div className="ack-role label">{a.role}</div>
              <p>{a.note}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid12 work-empty">
          <div className="col-content">
            <Placeholder />
          </div>
        </div>
      )}
    </section>
  );
}