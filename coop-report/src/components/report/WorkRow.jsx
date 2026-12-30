import { SECTION_IMAGES } from "@/components/site/images";

export default function WorkRow({ item }) {
  const image = item.imageKey ? SECTION_IMAGES[item.imageKey] : null;

  return (
    <article className="work-row">
      <div className="work-num label">{item.number}</div>

      <div className="work-left">
        <div className="work-head">
          <h3 className="display">{item.title}</h3>
        </div>

        {image && (
          <figure className="work-figure">
            <img src={image} alt={item.title} />
            {item.imageCaption && <figcaption className="label">{item.imageCaption}</figcaption>}
          </figure>
        )}
      </div>

      <div className="work-body">
        {item.paragraphs?.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        {item.bullets && (
          <ul className="bullets">
            {item.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}

        {item.closing && <p>{item.closing}</p>}

        {item.subsections && (
          <div className="subs">
            {item.subsections.map((s) => (
              <div className="sub" key={s.title}>
                <h4 className="display">{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        )}

        {item.twoColumn && (
          <div className="skill-cols">
            {[item.twoColumn.left, item.twoColumn.right].map((col) => (
              <div className="skill-col" key={col.heading}>
                <h4 className="label">{col.heading}</h4>
                <ul>
                  {col.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}