import { useState, useEffect, useRef, useCallback } from "react";

const DEFAULT_DATA = {
  name: "Your Name",
  role: "Front End Engineer Co-op",
  term: "Fall 2026",
  tagline: "A running record of what I built, broke, and learned this term.",
  stats: [
    { label: "Team", value: "Add your team" },
    { label: "Duration", value: "4 months" },
    { label: "Manager", value: "Add their name" },
    { label: "Tech stack", value: "React, TypeScript..." },
  ],
  reportText: "",
  photos: [],
  highlights: [""],
};

const STORAGE_KEY = "coop-report-v1";
const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap";

function useAutosizeTextarea(value) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }, [value]);
  return ref;
}

function resizeImage(file, maxWidth = 1000, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not load image"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function SunMark({ className, spin }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      style={spin ? { animation: "spin 60s linear infinite" } : undefined}
    >
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const inner = 40,
          outer = i % 2 === 0 ? 58 : 50;
        const x1 = 60 + Math.cos(angle) * inner,
          y1 = 60 + Math.sin(angle) * inner;
        const x2 = 60 + Math.cos(angle) * outer,
          y2 = 60 + Math.sin(angle) * outer;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--gold)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="60" cy="60" r="32" fill="var(--gold)" />
      <path
        d="M60 28 A32 32 0 0 1 60 92 L60 28"
        fill="none"
        stroke="var(--navy-deep)"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <path d="M38 74 Q60 60 82 46" stroke="var(--navy-deep)" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />
    </svg>
  );
}

function EditableField({ value, onChange, placeholder, className, tag = "input" }) {
  if (tag === "textarea") {
    return (
      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={className}
        rows={1}
      />
    );
  }
  return (
    <input
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={className}
    />
  );
}

export default function CoopReportSite() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [status, setStatus] = useState("loading"); // loading | ready
  const [saveState, setSaveState] = useState("idle"); // idle | saving | saved
  const saveTimer = useRef(null);
  const fileInputRef = useRef(null);
  const reportRef = useAutosizeTextarea(data.reportText);
  const hasLoaded = useRef(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_HREF;
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setData({ ...DEFAULT_DATA, ...JSON.parse(saved) });
      }
      } catch (e) {
        // no saved data yet, keep defaults
      } finally {
        hasLoaded.current = true;
        setStatus("ready");
      }
    })();
  }, []);

  const persist = useCallback((next) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    setSaveState("saving");
    saveTimer.current = setTimeout(async () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        setSaveState("saved");
      } catch (e) {
        setSaveState("idle");
      }
    }, 700);
  }, []);

  const update = useCallback(
    (patch) => {
      setData((prev) => {
        const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
        if (hasLoaded.current) persist(next);
        return next;
      });
    },
    [persist]
  );

  const updateStat = (i, field, val) => {
    update((prev) => {
      const stats = prev.stats.map((s, idx) => (idx === i ? { ...s, [field]: val } : s));
      return { ...prev, stats };
    });
  };

  const updateHighlight = (i, val) => {
    update((prev) => {
      const highlights = prev.highlights.map((h, idx) => (idx === i ? val : h));
      return { ...prev, highlights };
    });
  };

  const addHighlight = () => update((prev) => ({ ...prev, highlights: [...prev.highlights, ""] }));
  const removeHighlight = (i) =>
    update((prev) => ({ ...prev, highlights: prev.highlights.filter((_, idx) => idx !== i) }));

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const newPhotos = [];
    for (const f of files) {
      try {
        const dataUrl = await resizeImage(f);
        newPhotos.push({ src: dataUrl, caption: "" });
      } catch (e) {
        /* skip file that failed to load */
      }
    }
    update((prev) => ({ ...prev, photos: [...prev.photos, ...newPhotos] }));
  };

  const updateCaption = (i, val) => {
    update((prev) => {
      const photos = prev.photos.map((p, idx) => (idx === i ? { ...p, caption: val } : p));
      return { ...prev, photos };
    });
  };

  const removePhoto = (i) => update((prev) => ({ ...prev, photos: prev.photos.filter((_, idx) => idx !== i) }));

  const wordCount = data.reportText.trim() ? data.reportText.trim().split(/\s+/).length : 0;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page">
      <style>{`
        :root {
          --navy-deep: #0c2338;
          --navy: #14304d;
          --navy-soft: #2c4a68;
          --gold: #f2a900;
          --gold-light: #f8cf6b;
          --cream: #fdfaf3;
          --paper: #fffefb;
          --ink: #1c2733;
          --ink-soft: #5c6773;
          --line: rgba(20, 48, 77, 0.14);
        }
        * { box-sizing: border-box; }
        .page {
          font-family: 'Inter', system-ui, sans-serif;
          background: var(--cream);
          color: var(--ink);
          min-height: 100vh;
        }
        .display {
          font-family: 'Fraunces', Georgia, serif;
        }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }

        /* ---- Nav ---- */
        .nav {
          position: sticky;
          top: 0;
          z-index: 20;
          display: flex;
          gap: 4px;
          justify-content: center;
          flex-wrap: wrap;
          padding: 12px 16px;
          background: rgba(253, 250, 243, 0.9);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--line);
        }
        .nav button {
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: var(--navy-soft);
          background: transparent;
          border: none;
          padding: 8px 14px;
          border-radius: 999px;
          cursor: pointer;
        }
        .nav button:hover { background: var(--line); color: var(--navy-deep); }
        .nav button:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }

        /* ---- Hero ---- */
        .hero {
          position: relative;
          overflow: hidden;
          background: radial-gradient(circle at 85% 10%, var(--navy-soft), var(--navy-deep) 60%);
          color: #fdfaf3;
          padding: 64px 24px 72px;
        }
        .hero-inner {
          max-width: 880px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .hero-sun {
          position: absolute;
          top: -30px;
          right: -20px;
          width: 220px;
          height: 220px;
          opacity: 0.9;
          z-index: 1;
        }
        .eyebrow {
          font-size: 14px;
          color: var(--gold-light);
          margin: 0 0 10px;
        }
        .hero h1 {
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 500;
          line-height: 1.1;
          margin: 0 0 14px;
          max-width: 14ch;
        }
        .hero-name-input {
          background: transparent;
          border: none;
          border-bottom: 2px solid rgba(255,255,255,0.25);
          color: #fdfaf3;
          font-family: 'Fraunces', Georgia, serif;
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 500;
          line-height: 1.1;
          padding: 2px 0;
          width: 100%;
          max-width: 14ch;
        }
        .hero-name-input:focus { outline: none; border-bottom-color: var(--gold); }
        .hero-sub {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
          color: var(--gold-light);
          font-size: 16px;
          margin-bottom: 20px;
        }
        .hero-sub input {
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(255,255,255,0.3);
          color: var(--gold-light);
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          padding: 2px 2px;
        }
        .hero-sub input:focus { outline: none; border-bottom-color: var(--gold); }
        .hero-sub .dot { opacity: 0.5; }
        .hero-tagline {
          width: 100%;
          max-width: 46ch;
          background: transparent;
          border: none;
          resize: none;
          color: rgba(253,250,243,0.82);
          font-family: 'Inter', sans-serif;
          font-size: 16.5px;
          line-height: 1.6;
        }
        .hero-tagline:focus { outline: none; }

        /* ---- Sections ---- */
        section { max-width: 880px; margin: 0 auto; padding: 56px 24px; }
        .section-head { margin-bottom: 28px; }
        .section-head h2 { font-size: 26px; font-weight: 500; margin: 0 0 6px; color: var(--navy-deep); }
        .section-head p { margin: 0; color: var(--ink-soft); font-size: 15px; }

        /* ---- Snapshot ---- */
        .stat-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 14px;
        }
        .stat-card {
          background: var(--paper);
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 18px 18px 16px;
        }
        .stat-card .bullet { width: 9px; height: 9px; border-radius: 50%; background: var(--gold); margin-bottom: 10px; }
        .stat-card label { display: block; font-size: 12.5px; color: var(--ink-soft); margin-bottom: 6px; }
        .stat-card input {
          width: 100%;
          border: none;
          border-bottom: 1px solid transparent;
          background: transparent;
          font-family: 'Fraunces', Georgia, serif;
          font-size: 17px;
          color: var(--navy-deep);
          padding: 2px 0;
        }
        .stat-card input:focus { outline: none; border-bottom-color: var(--gold); }

        /* ---- Report ---- */
        .paper-card {
          background: var(--paper);
          border: 1px solid var(--line);
          border-radius: 12px;
          box-shadow: 0 1px 0 var(--line);
          overflow: hidden;
        }
        .paper-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 22px;
          border-bottom: 1px solid var(--line);
          font-size: 13px;
          color: var(--ink-soft);
        }
        .paper-body {
          background-image: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 31px,
            var(--line) 32px
          );
          padding: 22px 26px 34px;
        }
        .paper-body textarea {
          width: 100%;
          min-height: 260px;
          border: none;
          resize: none;
          background: transparent;
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 32px;
          color: var(--ink);
        }
        .paper-body textarea:focus { outline: none; }
        .paper-body textarea::placeholder { color: #a9a08a; }

        /* ---- Gallery ---- */
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        .photo-tile {
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          background: var(--paper);
          border: 1px solid var(--line);
        }
        .photo-tile img { width: 100%; height: 160px; object-fit: cover; display: block; }
        .photo-tile input {
          width: 100%;
          border: none;
          background: transparent;
          font-size: 13px;
          padding: 10px 12px;
          color: var(--ink-soft);
        }
        .photo-tile input:focus { outline: none; }
        .photo-remove {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: none;
          background: rgba(12, 35, 56, 0.72);
          color: #fdfaf3;
          font-size: 14px;
          line-height: 1;
          cursor: pointer;
        }
        .photo-remove:hover { background: var(--navy-deep); }
        .upload-tile {
          border: 1.5px dashed rgba(242, 169, 0, 0.55);
          border-radius: 10px;
          min-height: 210px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(242, 169, 0, 0.05);
          cursor: pointer;
          color: var(--navy-soft);
          font-size: 13.5px;
          text-align: center;
          padding: 16px;
        }
        .upload-tile:hover { background: rgba(242, 169, 0, 0.1); }
        .upload-tile svg { width: 30px; height: 30px; }

        /* ---- Highlights ---- */
        .highlight-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid var(--line);
        }
        .highlight-row:last-of-type { border-bottom: none; }
        .highlight-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); flex-shrink: 0; }
        .highlight-row input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: 15.5px;
          color: var(--ink);
          padding: 4px 0;
        }
        .highlight-row input:focus { outline: none; }
        .highlight-remove {
          border: none;
          background: transparent;
          color: var(--ink-soft);
          cursor: pointer;
          font-size: 13px;
          padding: 4px 6px;
        }
        .highlight-remove:hover { color: var(--navy-deep); }
        .add-highlight {
          margin-top: 14px;
          border: none;
          background: var(--navy-deep);
          color: #fdfaf3;
          font-size: 13.5px;
          font-weight: 500;
          padding: 9px 16px;
          border-radius: 999px;
          cursor: pointer;
        }
        .add-highlight:hover { background: var(--navy); }

        footer {
          text-align: center;
          padding: 32px 24px 48px;
          color: var(--ink-soft);
          font-size: 13px;
        }
        .save-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 6px;
          font-size: 12.5px;
        }
        .save-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }

        .loading-wrap {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--navy-soft);
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      {status === "loading" ? (
        <div className="loading-wrap">Loading your report…</div>
      ) : (
        <>
          <nav className="nav" aria-label="Section navigation">
            <button onClick={() => scrollTo("snapshot")}>Snapshot</button>
            <button onClick={() => scrollTo("report")}>My report</button>
            <button onClick={() => scrollTo("gallery")}>Photos</button>
            <button onClick={() => scrollTo("highlights")}>Highlights</button>
          </nav>

          <header className="hero" id="top">
            <SunMark className="hero-sun" spin />
            <div className="hero-inner">
              <p className="eyebrow">Co-op term report</p>
              <input
                className="hero-name-input"
                value={data.name}
                onChange={(e) => update({ name: e.target.value })}
                aria-label="Your name"
              />
              <div className="hero-sub">
                <input
                  value={data.role}
                  onChange={(e) => update({ role: e.target.value })}
                  aria-label="Your role"
                  size={Math.max(data.role.length, 8)}
                />
                <span className="dot">·</span>
                <span>Sun Life Financial</span>
                <span className="dot">·</span>
                <input
                  value={data.term}
                  onChange={(e) => update({ term: e.target.value })}
                  aria-label="Term"
                  size={Math.max(data.term.length, 6)}
                />
              </div>
              <textarea
                className="hero-tagline"
                value={data.tagline}
                onChange={(e) => update({ tagline: e.target.value })}
                placeholder="Add a one-line summary of your term"
                rows={2}
              />
            </div>
          </header>

          <section id="snapshot">
            <div className="section-head">
              <h2 className="display">Snapshot</h2>
              <p>The basics, at a glance.</p>
            </div>
            <div className="stat-grid">
              {data.stats.map((s, i) => (
                <div className="stat-card" key={i}>
                  <div className="bullet" />
                  <label>
                    <input
                      value={s.label}
                      onChange={(e) => updateStat(i, "label", e.target.value)}
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "var(--ink-soft)" }}
                      aria-label="Stat label"
                    />
                  </label>
                  <input
                    value={s.value}
                    onChange={(e) => updateStat(i, "value", e.target.value)}
                    aria-label="Stat value"
                  />
                </div>
              ))}
            </div>
          </section>

          <section id="report">
            <div className="section-head">
              <h2 className="display">My report</h2>
              <p>Write it here whenever you have time — it saves as you go.</p>
            </div>
            <div className="paper-card">
              <div className="paper-toolbar">
                <span>Draft</span>
                <span>{wordCount} words</span>
              </div>
              <div className="paper-body">
                <textarea
                  ref={reportRef}
                  value={data.reportText}
                  onChange={(e) => update({ reportText: e.target.value })}
                  placeholder="Start writing your co-op report here. What did you work on? What did you learn? What would you tell the next co-op?"
                />
              </div>
            </div>
          </section>

          <section id="gallery">
            <div className="section-head">
              <h2 className="display">Photos</h2>
              <p>Screenshots, whiteboards, office days — whatever tells the story.</p>
            </div>
            <div className="gallery-grid">
              {data.photos.map((p, i) => (
                <div className="photo-tile" key={i}>
                  <img src={p.src} alt={p.caption || "Co-op photo"} />
                  <button className="photo-remove" onClick={() => removePhoto(i)} aria-label="Remove photo">
                    ×
                  </button>
                  <input
                    value={p.caption}
                    onChange={(e) => updateCaption(i, e.target.value)}
                    placeholder="Add a caption"
                  />
                </div>
              ))}
              <label className="upload-tile">
                <SunMark className="upload-icon" />
                <span>Add photos</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={(e) => {
                    handleFiles(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          </section>

          <section id="highlights">
            <div className="section-head">
              <h2 className="display">Highlights</h2>
              <p>A few moments worth remembering from this term.</p>
            </div>
            <div className="paper-card" style={{ padding: "8px 22px" }}>
              {data.highlights.map((h, i) => (
                <div className="highlight-row" key={i}>
                  <span className="highlight-dot" />
                  <input
                    value={h}
                    onChange={(e) => updateHighlight(i, e.target.value)}
                    placeholder="e.g. Shipped my first component to production"
                  />
                  {data.highlights.length > 1 && (
                    <button className="highlight-remove" onClick={() => removeHighlight(i)} aria-label="Remove">
                      remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button className="add-highlight" onClick={addHighlight}>
              + Add highlight
            </button>
          </section>

          <footer>
            <div>Made for my Sun Life Financial co-op term.</div>
            <div className="save-pill">
              <span className="save-dot" />
              {saveState === "saving" ? "Saving…" : "Saved to this browser"}
            </div>
          </footer>
        </>
      )}
    </div>
  );
}