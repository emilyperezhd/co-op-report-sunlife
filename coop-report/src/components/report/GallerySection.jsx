import SectionHead from "@/components/report/SectionHead";
import SectionNext from "@/components/report/SectionNext";

export default function GallerySection({ report }) {
  const photos = report.photos.length
    ? report.photos
    : [{}, {}, {}, {}];

  return (
    <section className="section" id="photos">
      <div className="grid12">
        <SectionHead number="04" title="Photos" sticky={false} />
      </div>

      <div className="gallery">
        {photos.map((p, i) => (
          <figure className="gal-item" key={i}>
            <div className={`gal-frame${p.src ? "" : " gal-frame--empty"}`}>
              {p.src ? (
                <img src={p.src} alt={p.caption || `${report.term} photo`} />
              ) : (
                <span className="label">Photo to come</span>
              )}
            </div>
            {p.caption && <figcaption className="label">{p.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <SectionNext index={3} />
    </section>
  );
}