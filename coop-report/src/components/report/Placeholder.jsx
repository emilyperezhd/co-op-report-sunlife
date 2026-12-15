export default function Placeholder({ text = "Coming soon." }) {
  return (
    <div className="placeholder-line">
      <span>{text}</span>
      <span className="status-tag">In progress</span>
    </div>
  );
}