import SectionHead from "@/components/report/SectionHead";
import SectionNext from "@/components/report/SectionNext";
import Placeholder from "@/components/report/Placeholder";

export default function GoalsSection({ report }) {
  const { intro, items } = report.goals;
  return (
    <section className="section" id="goals">
      <div className="grid12">
        <SectionHead number="02" title="Goals" />
        <div className="col-content">
          {items.length ? (
            <>
              {intro && <p className="body goals-intro">{intro}</p>}
              <div className="goals">
                {items.map((g, i) => (
                  <div className="goal" key={g.title}>
                    <div className="goal-num label">G{i + 1}</div>
                    <h3 className="display">{g.title}</h3>
                    <p>{g.text}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <Placeholder />
          )}
        </div>
      </div>
      <SectionNext index={1} />
    </section>
  );
}