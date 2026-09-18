import { useState, useEffect } from "react";

/* ============================================================
   LOCAL IMAGES
   Put your photo in /Images (already there — nice) and import it
   here with a name of your choosing. Then plug that name into
   SECTION_IMAGES or GALLERY_PHOTOS below. That's it — no upload
   button, no URL box, just imports.
   ============================================================ */
import bankingImg from "../Images/bankingDrawer.png";
import pencilImg from "../Images/pencilNotification.png";
import agentImg from "../Images/agent.png";
//import image1 from "../Images/image1.png";
import image2 from "../Images/image2.png";
//import image3 from "../Images/image3.png";
//import image4 from "../Images/image4.png";
//import image5 from "../Images/image5.png";
//import image6 from "../Images/image6.png";
//import image7 from "../Images/image7.png";
//import image8 from "../Images/image8.png";
import image9 from "../Images/image9.png";
import image10 from "../Images/image10.png";
import image11 from "../Images/image11.png";
//import image12 from "../Images/image12.png";
//import image13 from "../Images/image13.png";

// Which image shows in each "The Work" project card (matched by imageKey below).
const SECTION_IMAGES = {
  banking: bankingImg,
  pencil: pencilImg,
  sunscore: agentImg,
};

// Bonus gallery photos. Add more rows any time — just import the file above first.
const GALLERY_PHOTOS = [
  //{ src: image1, caption: "" },
  { src: image2, caption: "" },
  //{ src: image3, caption: "" },
  //{ src: image4, caption: "" },
  //{ src: image5, caption: "" },
  //{ src: image6, caption: "" },
  //{ src: image7, caption: "" },
  //{ src: image8, caption: "" },
  { src: image9, caption: "" },
  { src: image10, caption: "" },
  { src: image11, caption: "" },
  //{ src: image12, caption: "" },
  //{ src: image13, caption: "" },
];

/* ============================================================
   EDIT YOUR CONTENT HERE. Nothing on the page is typeable —
   change the text below and it updates the site.
   ============================================================ */
const CONTENT = {
  name: "Emily",
  role: "Front-End Developer Co-op",
  term: "Summer 2026",
  employer: "Sun Life Financial",

  abstract: `During my co-op term at Sun Life, I worked as a Front-End Developer on the Solstice team, while also taking on cross-functional initiatives beyond my core role. I contributed to enterprise-scale digital solutions, collaborated with multidisciplinary teams, competed in an internal innovation challenge, and picked up two additional student gigs along the way. This site walks through what I built, what I learned, and where I want to take it next.`,

  employerInfo: {
    intro: `Sun Life Financial is a Canadian financial services company offering insurance, wealth, and asset management products. 
    Founded in 1865 and headquartered in Toronto, Sun Life now has more than 34,000 employees, and roughly 200 co-op students, serving clients across Canada, the U.S., 
    the U.K., and parts of Asia. I worked out of the Waterloo and Toronto offices.`,
    team: `I worked on the Solstice team, which builds "One Sun" experiences used across every line of business at Sun Life. 
    The goal is to reduce call center volume and improve the customer experience by giving clients more digital self-serve capabilities 
    instead of needing to call in. The team is made up of one product owner, one scrum master, three QA specialists, three 
    software engineers, and three front-end developers — including myself — and we work together to bring projects to life end-to-end, 
    from requirements through to QA and release.`,
  },

    goals: {
    intro: `Coming into this term, I mostly wanted to get outside the classroom and see what building software for real people actually feels like.`,
    jobGoals: `Get real experience working on a team, not just a group project — actually being part of a product from start to finish, learning how to work within an Agile/Scrum setup with daily updates and tools like Jira to track my work, and understanding what it takes to bring something from an idea to something people use.`,
    skillsWanted: `Get more comfortable with front-end development in general — writing cleaner components, understanding accessibility, and getting better at communicating with people outside of engineering, like QA and business analysts.`,
    techWanted: `Learn new technologies and tools I hadn't been exposed to in school, get a better sense of how the front end connects to everything else in a bigger system, and hopefully get some hands-on exposure to AI along the way.`,
    reflection: `Looking back, I got pretty much everything I hoped for and then some. I worked on real, end-to-end projects with a full team, picked up new front-end skills and tools, and the AI piece turned into way more than I expected — I ended up helping build an AI governance platform through the Innovation Challenge that's now used by leadership within Canadian Operations to speed up governance reviews and cut down on the back-and-forth teams used to spend chasing missing information.`,
  },

  jobSections: [
    {
      color: "gold",
      title: "Primary Role: Front-End Developer",
      paragraphs: [
        `As a Front-End Developer, I contributed to the design and development of reusable user interface components that support 
        Sun Life's digital customer experiences. My work focused on creating maintainable, accessible, and user-friendly solutions 
        while collaborating closely with developers, quality assurance teams, designers, business analysts, and project stakeholders.`,
        `Day to day, that meant working primarily in React and JavaScript, integrating with back-end services built in Java, and using 
        Jira to plan and track my work through an Agile/Scrum process — with Microsoft Copilot helping speed up parts of the workflow 
        along the way.`,
      ],
    },
    {
      color: "coral",
      title: "Banking Information Micro Front-End",
      imageKey: "banking",
      paragraphs: [
        `One of my primary projects was the development of a reusable Banking Information Micro Front End (MFE), designed for 
        integration across multiple business lines and customer journeys. The component enables users to securely view, add, and 
        update banking information while supporting required validation processes. It was initially built for the Group Benefits Claims 
        journey but intentionally designed for reuse across future applications.`,
      ],
      bullets: [
        "Building user-facing interfaces for banking information entry and updates",
        "Implementing form validation for transit numbers, institution numbers, and account numbers",
        "Managing user interactions and error handling workflows",
        "Ensuring accessibility and usability standards were maintained",
        "Supporting a consistent user experience across different applications and journeys",
        "Supporting QA testers by clarifying requirements and helping track down issues during test cycles",
      ],
      closing: `Through this project, I gained valuable experience building enterprise-level reusable components while learning 
      how front-end systems interact with APIs, validation services, and backend applications.`,
    },
    {
      color: "teal",
      title: "Pencil Notifications Micro Front-End",
      imageKey: "pencil",
      paragraphs: [
        `I also contributed to Pencil Notifications, another reusable micro front-end solution aimed at improving communication 
        with Sun Life clients, delivering timely notifications and updates through digital channels while keeping the experience 
        simple and accessible.`,
      ],
      bullets: [
        "Supporting front-end design and implementation activities",
        "Developing intuitive notification interfaces",
        "Enhancing accessibility and user engagement",
        "Helping create reusable functionality leveraged across multiple applications and journeys",
        "Supporting QA testers with requirement clarifications and issue reproduction",
      ],
      closing: `This project reinforced the importance of designing scalable components that can be shared across enterprise 
      platforms while maintaining a high-quality user experience.`,
    },
    {
      color: "purple",
      title: "Student Innovation Challenge: SunScore",
      imageKey: "sunscore",
      paragraphs: [
        `One of the most impactful experiences of my term was the DBTS Student Innovation Challenge. Over four months, I worked 
        with students from different disciplines to identify a business problem, design a solution, build a working prototype, 
        and present the results to Sun Life leadership.`,
        `The challenge resulted in SunScore, an AI-powered governance and project prioritization platform built to address 
        inefficiencies in governance review, where teams often spend significant time gathering missing information and running 
        multiple review cycles before making a decision.`,
      ],
      bullets: [
        "Automatically ingests project information from Microsoft Lists and ServiceNow",
        "Evaluates initiatives using a standardized framework",
        "Assesses business value, technical feasibility, and data readiness",
        "Generates recommendations, risk assessments, and gap analyses",
        "Provides evidence-based scoring and auditability",
      ],
      closing: `I contributed to the design, Microsoft Copilot Agent, AI workflow development, governance scoring framework, 
      and the presentation materials for senior stakeholders.`,
    },
    {
      color: "coral",
      title: "Student Gigs Beyond the Core Role",
      paragraphs: [
        `Beyond my core role, I picked up two "gigs" through Sun Life's internal opportunity marketplace — a program that lets employees 
        apply for part-time positions on other teams, on top of their regular job, to get exposure to different areas of the business.`,
      ],
      subsections: [
        {
          subtitle: "API Software Engineering Gig",
          text: `I worked alongside another team on API migration projects, which exposed me to backend integration and enterprise 
          system architecture. It gave me a deeper appreciation for API design, service integration, and large-scale technology 
          modernization efforts.`,
        },
        {
          subtitle: "AI Strategy and Transformation Gig",
          text: `A highlight of my co-op term was that SunScore didn't end when the competition did. The solution attracted interest from 
          leaders within Canadian Operations, including feedback on its value for data quality, portfolio visibility, and governance processes, 
          with multiple stakeholders interested in broader adoption. Because of that impact, I was given the opportunity to keep working 
          on the agent beyond the competition through an additional role with the AI Strategy and Transformation team, letting 
          the project evolve from a student concept into an actively used governance solution. The long-term vision for 
          SunScore goes beyond AI project reviews — it's being designed as a scalable governance capability that could eventually 
          support additional processes, business units, and strategic initiatives across Sun Life. This showed me firsthand how a 
          proof-of-concept idea can grow into something with enterprise-wide potential.`,
        },
      ],
    },
    {
      color: "teal",
      title: "Student Engagement and Networking",
      paragraphs: [
        `Beyond technical work, Sun Life gave me plenty of chances to build relationships and engage with the broader student community. Throughout the term I attended:`,
      ],
      bullets: [
        "Nominated for a student BOLDER award out of almost 200 students to represent my learn all the time mindset",
        "Beat the Boss networking events in both the Waterloo and Toronto offices",
        "Student networking and professional development sessions",
        "Team lunches and social events",
        "Team-building activities and games",
        "Student-focused community events across the organization",
        "The DBTS Student Innovation Challenge, collaborating with students across multiple teams for the full term",
      ],
      closing: `These experiences helped me build professional relationships, learn from senior leaders, and get a feel for different career paths within Sun Life.`,
    },
    {
      color: "purple",
      title: "Skills Developed",
      twoColumn: {
        left: {
          heading: "Technical",
          bullets: [
            "Front-end development using reusable component-based architectures",
            "User experience and accessibility design",
            "Enterprise application development",
            "API integration and end-to-end systems thinking",
            "AI governance and workflow automation concepts",
            "Cross-functional collaboration within a large tech organization",
            "Hands-on experience with React, Java, and Microsoft Copilot in an enterprise setting",
          ],
        },
        right: {
          heading: "Professional",
          bullets: [
            "Communication and stakeholder engagement",
            "Team collaboration across multiple business groups",
            "Problem solving in complex enterprise environments",
            "Adaptability when balancing multiple projects",
            "Presentation and storytelling for leadership audiences",
            "Working in an Agile/Scrum environment, including daily updates and sprint tracking in Jira",
          ],
        },
      },
    },
  ],

  conclusion: `My co-op term at Sun Life gave me a unique opportunity to contribute to impactful enterprise technology initiatives while exploring areas beyond my primary role. From developing reusable customer-facing micro front-ends, to participating in API migration work, to helping create and scale an AI governance solution through the Student Innovation Challenge, I gained experience across several areas of technology and business operations. The most rewarding part was watching an idea from the Innovation Challenge grow into a solution with continued organizational support — that, combined with the relationships built through networking and cross-functional collaboration, gave me a real boost in both technical skill and professional confidence heading into my next role.`,

  acknowledgments: [
    {
      name: "Monica Blake",
      role: "Manager, Front-End",
      note: "Monica got me started in the role and never stopped backing me from there — she showed up to every event and presentation I had this term and made sure I felt supported the whole way through.",
    },
    {
      name: "Audriana Andrews & Flora Liao",
      role: "Front-End Developers",
      note: "My fellow front-end developers on the team, always willing to break down a task or walk through a problem with me. Between the two of them, I never ran out of people to learn from.",
    },
    {
      name: "Megha Suri & Noah Farhood",
      role: "Software Engineers",
      note: "As part of my API gig, Megha and Noah took the time to walk me through processes I'd never worked with before.",
    },
    {
      name: "Carlos Orencio",
      role: "Director, AI Initiatives",
      note: "Carlos opened the door for me to contribute to the CDNOps agent, and when the term could have ended there, he created a gig so I could keep building on it.",
    },
  ],
};

/* ============================================================ */

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap";

const COLORS = {
  gold: { fg: "#B8790A", bg: "#FFF4DA", line: "#F2A900" },
  coral: { fg: "#C4432B", bg: "#FFE7E0", line: "#FF6F59" },
  teal: { fg: "#0E8377", bg: "#DFF6F2", line: "#12B5A6" },
  purple: { fg: "#5B4FCB", bg: "#EDEBFF", line: "#7C6FF2" },
};

// Blobs scattered down the whole page, not just the hero.
// top is a % of total page height; each entry alternates sides.
const BLOB_FIELD = [
  { color: "#FFD98A", size: 260, top: "0%", side: "left", offset: -60 },
  { color: "#FF9E8E", size: 220, top: "4%", side: "right", offset: -70 },
  { color: "#9BE3DB", size: 200, top: "11%", side: "left", offset: "38%" },
  { color: "#C9C2FF", size: 230, top: "20%", side: "right", offset: -40 },
  { color: "#FFD98A", size: 190, top: "30%", side: "left", offset: -50 },
  { color: "#9BE3DB", size: 240, top: "40%", side: "right", offset: -60 },
  { color: "#FF9E8E", size: 210, top: "50%", side: "left", offset: -30 },
  { color: "#C9C2FF", size: 260, top: "60%", side: "right", offset: -80 },
  { color: "#FFD98A", size: 220, top: "70%", side: "left", offset: -40 },
  { color: "#9BE3DB", size: 200, top: "80%", side: "right", offset: -50 },
  { color: "#FF9E8E", size: 230, top: "89%", side: "left", offset: -60 },
  { color: "#C9C2FF", size: 210, top: "97%", side: "right", offset: -50 },
];

function SunMark({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" fill="none">
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const inner = 38,
          outer = i % 2 === 0 ? 56 : 48;
        const x1 = 60 + Math.cos(angle) * inner,
          y1 = 60 + Math.sin(angle) * inner;
        const x2 = 60 + Math.cos(angle) * outer,
          y2 = 60 + Math.sin(angle) * outer;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F2A900" strokeWidth="5" strokeLinecap="round" />;
      })}
      <circle cx="60" cy="60" r="30" fill="#F2A900" />
    </svg>
  );
}

function Blob({ color, style }) {
  return (
    <svg viewBox="0 0 200 200" style={{ position: "absolute", opacity: 0.3, ...style }}>
      <path
        fill={color}
        d="M45.3,-58.4C58.6,-49.6,69.3,-35.5,73.6,-19.6C77.9,-3.7,75.8,14,68.1,28.9C60.5,43.8,47.2,55.9,32.1,63.5C17,71.1,0,74.2,-16.6,71.3C-33.2,68.4,-49.4,59.5,-60.6,46C-71.8,32.5,-78,14.4,-76.4,-2.8C-74.8,-20,-65.4,-36.3,-52.1,-45.4C-38.8,-54.5,-21.6,-56.4,-3.4,-52.2C14.8,-48,29.6,-37.8,45.3,-58.4Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

function BlobField() {
  return (
    <div className="blob-field" aria-hidden="true">
      {BLOB_FIELD.map((b, i) => (
        <Blob
          key={i}
          color={b.color}
          style={{
            width: b.size,
            top: b.top,
            [b.side]: b.offset,
          }}
        />
      ))}
    </div>
  );
}

function SectionHead({ color, eyebrow, title, subtitle }) {
  const c = COLORS[color];
  return (
    <div className="section-head">
      <span className="eyebrow" style={{ color: c.fg, background: c.bg }}>
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function JobCard({ item }) {
  const c = COLORS[item.color];
  const image = item.imageKey ? SECTION_IMAGES[item.imageKey] : null;
  return (
    <div className="job-card" style={{ borderColor: c.line }}>
      <div className="job-card-tab" style={{ background: c.line }} />
      <h3 style={{ color: c.fg }}>{item.title}</h3>
      {item.paragraphs?.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {item.imageKey && image && (
        <div className="section-image">
          <img src={image} alt="" />
        </div>
      )}
      {item.imageKey && !image && (
        <p className="placeholder">
          No image set for "{item.imageKey}" — import a file at the top of App.jsx and add it to SECTION_IMAGES.
        </p>
      )}
      {item.bullets && (
        <ul>
          {item.bullets.map((b, i) => (
            <li key={i}>
              <span className="li-dot" style={{ background: c.line }} />
              {b}
            </li>
          ))}
        </ul>
      )}
      {item.closing && <p>{item.closing}</p>}
      {item.subsections && (
        <div className="subsections">
          {item.subsections.map((s, i) => (
            <div key={i} className="subsection">
              <h4 style={{ color: c.fg }}>{s.subtitle}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      )}
      {item.twoColumn && (
        <div className="two-col">
          {[item.twoColumn.left, item.twoColumn.right].map((col, i) => (
            <div key={i}>
              <h4 style={{ color: c.fg }}>{col.heading}</h4>
              <ul>
                {col.bullets.map((b, j) => (
                  <li key={j}>
                    <span className="li-dot" style={{ background: c.line }} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CoopReportSite() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_HREF;
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const navItems = [
    { id: "abstract", label: "Intro" },
    { id: "employer", label: "Employer" },
    { id: "goals", label: "Goals" },
    { id: "job", label: "The Work" },
    { id: "gallery", label: "Photos" },
    { id: "conclusion", label: "Conclusion" },
    { id: "acknowledgments", label: "Thanks" },
  ];

  return (
    <div className="page">
      <style>{`
        :root {
          --ink: #24222f;
          --ink-soft: #6a6579;
          --cream: #fffaf0;
          --paper: #ffffff;
          --line: rgba(36,34,47,0.10);
          --gold: #F2A900;
          --content-width: 1180px;
        }
        * { box-sizing: border-box; }
        .page { position: relative; font-family: 'Inter', system-ui, sans-serif; background: var(--cream); color: var(--ink); min-height: 100vh; overflow-x: hidden; padding-top: 54px; }
        .display { font-family: 'Baloo 2', 'Inter', sans-serif; }
        @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }

        .blob-field { position: absolute; inset: 0; height: 100%; overflow: hidden; pointer-events: none; z-index: 0; }
        .blob-field svg { position: absolute; }

        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 30;
          display: flex; align-items: center; gap: 6px; justify-content: center; flex-wrap: wrap;
          padding: 10px 16px; background: rgba(255,250,240,0.9); backdrop-filter: blur(8px);
          border-bottom: 2px solid var(--line);
        }
        .nav-logo { width: 26px; height: 26px; margin-right: 6px; }
        .nav button {
          font-family: 'Baloo 2', sans-serif; font-weight: 600; font-size: 14px;
          color: var(--ink); background: transparent; border: none; padding: 8px 14px;
          border-radius: 999px; cursor: pointer;
        }
        .nav button:hover { background: #FFF0CC; }
        .nav button:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }

        .hero { position: relative; z-index: 1; overflow: hidden; padding: 80px 40px 90px; text-align: center; }
        .hero-inner { position: relative; z-index: 2; max-width: 880px; margin: 0 auto; }
        .hero h1 { font-size: clamp(34px, 6vw, 58px); font-weight: 800; line-height: 1.08; margin: 10px 0 8px; }
        .hero .accent { color: var(--gold); }
        .hero-meta { font-size: 17px; color: var(--ink-soft); font-weight: 500; margin-bottom: 18px; }
        .hero-abstract { font-size: 17px; line-height: 1.7; color: var(--ink); max-width: 70ch; margin: 0 auto; }

        section { position: relative; z-index: 1; max-width: var(--content-width); margin: 0 auto; padding: 50px 40px; }
        @media (max-width: 640px) { .hero { padding-left: 20px; padding-right: 20px; } section { padding-left: 20px; padding-right: 20px; } }
        .section-head { margin-bottom: 24px; text-align: center; }
        .eyebrow { display: inline-block; font-family: 'Baloo 2', sans-serif; font-weight: 700; font-size: 13px; padding: 5px 14px; border-radius: 999px; margin-bottom: 10px; }
        .section-head h2 { font-family: 'Baloo 2', sans-serif; font-size: 30px; font-weight: 700; margin: 0 0 8px; }
        .section-head p { margin: 0 auto; max-width: 64ch; color: var(--ink-soft); font-size: 15px; }

        .plain-card { background: var(--paper); border: 2px solid var(--line); border-radius: 20px; padding: 26px 28px; }
        .plain-card p { line-height: 1.7; margin: 0 0 12px; }
        .plain-card p:last-child { margin-bottom: 0; }
        .placeholder { color: #A9822F; font-style: italic; background: #FFF7E6; border-radius: 10px; padding: 10px 14px; display: block; margin-top: 8px; }

        .goals-grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); margin-top: 16px; }
        .goal-tile { background: var(--paper); border: 2px dashed #F2A900; border-radius: 16px; padding: 16px 18px; }
        .goal-tile h4 { font-family: 'Baloo 2', sans-serif; margin: 0 0 8px; font-size: 15px; color: #B8790A; }
        .goal-tile p { margin: 0; font-size: 14.5px; line-height: 1.6; color: var(--ink-soft); }

        .job-list { display: flex; flex-direction: column; gap: 20px; }
        .job-card { position: relative; background: var(--paper); border: 2px solid; border-radius: 20px; padding: 24px 26px 24px 30px; overflow: hidden; }
        .job-card-tab { position: absolute; left: 0; top: 0; bottom: 0; width: 8px; }
        .job-card h3 { font-family: 'Baloo 2', sans-serif; font-size: 20px; margin: 0 0 12px; }
        .job-card h4 { font-family: 'Baloo 2', sans-serif; font-size: 15px; margin: 0 0 6px; }
        .job-card p { line-height: 1.7; margin: 0 0 12px; }
        .job-card ul { margin: 0 0 12px; padding-left: 0; list-style: none; }
        .job-card li { display: flex; align-items: flex-start; gap: 10px; font-size: 15px; line-height: 1.6; margin-bottom: 8px; }
        .li-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 7px; flex-shrink: 0; }
        .subsections { display: grid; gap: 16px; margin-top: 4px; }
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 4px; }
        @media (max-width: 560px) { .two-col { grid-template-columns: 1fr; } }

        .section-image { margin: 4px 0 16px; border-radius: 14px; overflow: hidden; }
        .section-image img { width: 100%; max-height: 360px; object-fit: cover; display: block; }

        .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
        @media (max-width: 700px) { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }
        .photo-tile { position: relative; background: var(--paper); border-radius: 14px; padding: 12px 12px 14px; box-shadow: 0 6px 16px rgba(36,34,47,0.10); transform: rotate(-1.5deg); }
        .photo-tile:nth-child(even) { transform: rotate(1.5deg); }
        .photo-tile img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 10px; display: block; }
        .photo-tile .caption { width: 100%; font-size: 14px; padding: 10px 4px 0; text-align: center; color: var(--ink-soft); }

        .ack-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
        .ack-card { background: var(--paper); border: 2px solid var(--line); border-radius: 18px; padding: 22px 18px; text-align: center; }
        .ack-avatar { width: 52px; height: 52px; border-radius: 50%; background: linear-gradient(135deg, #F2A900, #FF6F59); margin: 0 auto 12px; display: flex; align-items: center; justify-content: center; color: #fff; font-family: 'Baloo 2', sans-serif; font-weight: 700; }
        .ack-card h4 { font-family: 'Baloo 2', sans-serif; margin: 0 0 4px; font-size: 15.5px; }
        .ack-card .ack-role { font-size: 12.5px; color: var(--ink-soft); margin-bottom: 8px; }
        .ack-card .ack-note { font-size: 13.5px; line-height: 1.5; color: var(--ink-soft); }

        footer { position: relative; z-index: 1; text-align: center; padding: 30px 24px 50px; color: var(--ink-soft); font-size: 13px; }
      `}</style>

      <BlobField />

      <nav className="nav" aria-label="Section navigation">
        <SunMark className="nav-logo" />
        {navItems.map((n) => (
          <button key={n.id} onClick={() => scrollTo(n.id)}>
            {n.label}
          </button>
        ))}
      </nav>

      <header className="hero" id="top">
        <div className="hero-inner">
          <SunMark className="nav-logo" style={{ width: 40, height: 40 }} />
          <h1 className="display">
            {CONTENT.name}'s <span className="accent">Co-op</span> Work Report
          </h1>
          <p className="hero-meta">
            {CONTENT.role} · {CONTENT.employer} · {CONTENT.term}
          </p>
          <p className="hero-abstract">{CONTENT.abstract}</p>
        </div>
      </header>

      <section id="employer">
        <SectionHead color="coral" eyebrow="Employer" title="About Sun Life" />
        <div className="plain-card">
          <p>{CONTENT.employerInfo.intro}</p>
          <p>{CONTENT.employerInfo.team}</p>
        </div>
      </section>

      <section id="goals">
        <SectionHead
          color="teal"
          eyebrow="Goals"
          title="What I hoped to get out of it"
          subtitle={CONTENT.goals.intro}
        />
        <div className="goals-grid">
          <div className="goal-tile">
            <h4>Job-related goals</h4>
            <p>{CONTENT.goals.jobGoals}</p>
          </div>
          <div className="goal-tile">
            <h4>Skills I wanted to build</h4>
            <p>{CONTENT.goals.skillsWanted}</p>
          </div>
          <div className="goal-tile">
            <h4>Technologies I wanted to use</h4>
            <p>{CONTENT.goals.techWanted}</p>
          </div>
          <div className="goal-tile">
            <h4>Reflecting back</h4>
            <p>{CONTENT.goals.reflection}</p>
          </div>
        </div>
      </section>

      <section id="job">
        <SectionHead color="purple" eyebrow="The Work" title="What I actually did" />
        <div className="job-list">
          {CONTENT.jobSections.map((item, i) => (
            <JobCard item={item} key={i} />
          ))}
        </div>
      </section>

      <section id="gallery">
        <SectionHead color="gold" eyebrow="Photos" title="A few snapshots" />
        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((p, i) => (
            <div className="photo-tile" key={i}>
              <img src={p.src} alt={p.caption || "Co-op photo"} />
              {p.caption && <div className="caption">{p.caption}</div>}
            </div>
          ))}
        </div>
      </section>

      <section id="conclusion">
        <SectionHead color="coral" eyebrow="Conclusion" title="Wrapping it up" />
        <div className="plain-card">
          <p>{CONTENT.conclusion}</p>
        </div>
      </section>

      <section id="acknowledgments">
        <SectionHead color="teal" eyebrow="Thank you" title="Acknowledgments" />
        <div className="ack-grid">
          {CONTENT.acknowledgments.map((a, i) => (
            <div className="ack-card" key={i}>
              <div className="ack-avatar">?</div>
              <h4>{a.name}</h4>
              <div className="ack-role">{a.role}</div>
              <div className="ack-note">{a.note}</div>
            </div>
          ))}
        </div>
      </section>

      <footer>Made for my {CONTENT.employer} co-op term.</footer>
    </div>
  );
}