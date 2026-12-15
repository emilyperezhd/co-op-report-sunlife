export default function SectionHead({ number, title, sticky = true }) {
  return (
    <div className={`sec-head${sticky ? " sec-head--sticky" : ""}`}>
      <div className="sec-num label">
        <span className="sec-rule" aria-hidden="true" />
        {number}
      </div>
      <h2 className="sec-title display">{title}</h2>
    </div>
  );
}