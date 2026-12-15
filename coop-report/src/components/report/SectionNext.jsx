import { SECTIONS } from "@/components/report/sections";

export default function SectionNext({ index }) {
  const next = SECTIONS[index + 1];
  if (!next) return null;

  return (
    <div className="sec-next">
      <a href={`#${next.id}`} className="label">
        Next — {next.number} {next.label}
        <span className="sec-next-arrow" aria-hidden="true" />
      </a>
    </div>
  );
}