import { GALLERY_PHOTOS } from "@/components/site/images";

export const SUMMER_2026 = {
  slug: "summer-2026",
  termNumber: "Term 01",
  term: "Summer 2026",
  name: "Emily Perez",
  role: "Front-End Developer Co-op",
  employer: "Sun Life Financial",
  reportType: "Co-op Work Report",
  descriptor:
    "Front-end development on the Solstice team, an internal innovation challenge, and two extra student gigs.",
  placeholder: false,

  abstract: `During my co-op term at Sun Life, I worked as a Front-End Developer on the Solstice team, while also taking on cross-functional initiatives beyond my core role. I contributed to enterprise-scale digital solutions, collaborated with multidisciplinary teams, competed in an internal innovation challenge, and picked up two additional student gigs along the way. This site walks through what I built, what I learned, and where I want to take it next.`,

  employerInfo: {
    intro: `Sun Life Financial is a Canadian financial services company offering insurance, wealth, and asset management products. Founded in 1865 and headquartered in Toronto, Sun Life now has more than 34,000 employees, and roughly 200 co-op students, serving clients across Canada, the U.S., the U.K., and parts of Asia. I worked out of the Waterloo and Toronto offices.`,
    team: `I worked on the Solstice team, which builds "One Sun" experiences used across every line of business at Sun Life. The goal is to reduce call center volume and improve the customer experience by giving clients more digital self-serve capabilities instead of needing to call in. The team is made up of one product owner, one scrum master, three QA specialists, three software engineers, and three front-end developers — including myself — and we work together to bring projects to life end-to-end, from requirements through to QA and release.`,
  },

  goals: {
    intro: `Coming into this term, I mostly wanted to get outside the classroom and see what building software for real people actually feels like.`,
    items: [
      {
        title: "Job-related goals",
        text: `Get real experience working on a team, not just a group project — actually being part of a product from start to finish, learning how to work within an Agile/Scrum setup with daily updates and tools like Jira to track my work, and understanding what it takes to bring something from an idea to something people use.`,
      },
      {
        title: "Skills I wanted to build",
        text: `Get more comfortable with front-end development in general — writing cleaner components, understanding accessibility, and getting better at communicating with people outside of engineering, like QA and business analysts.`,
      },
      {
        title: "Technologies I wanted to use",
        text: `Learn new technologies and tools I hadn't been exposed to in school, get a better sense of how the front end connects to everything else in a bigger system, and hopefully get some hands-on exposure to AI along the way.`,
      },
      {
        title: "Reflecting back",
        text: `Looking back, I got pretty much everything I hoped for and then some. I worked on real, end-to-end projects with a full team, picked up new front-end skills and tools, and the AI piece turned into way more than I expected — I ended up helping build an AI governance platform through the Innovation Challenge that's now used by leadership within Canadian Operations to speed up governance reviews and cut down on the back-and-forth teams used to spend chasing missing information.`,
      },
    ],
  },

  work: [
    {
      number: "03.1",
      title: "Primary Role: Front-End Developer",
      paragraphs: [
        `As a Front-End Developer, I contributed to the design and development of reusable user interface components that support Sun Life's digital customer experiences. My work focused on creating maintainable, accessible, and user-friendly solutions while collaborating closely with developers, quality assurance teams, designers, business analysts, and project stakeholders.`,
        `Day to day, that meant working primarily in React and JavaScript, integrating with back-end services built in Java, and using Jira to plan and track my work through an Agile/Scrum process — with Microsoft Copilot helping speed up parts of the workflow along the way.`,
      ],
    },
    {
      number: "03.2",
      title: "Banking Information Micro Front-End",
      paragraphs: [
        `One of my primary projects was the development of a reusable Banking Information Micro Front End (MFE), designed for integration across multiple business lines and customer journeys. The component enables users to securely view, add, and update banking information while supporting required validation processes. It was initially built for the Group Benefits Claims journey but intentionally designed for reuse across future applications.`,
      ],
      bullets: [
        "Building user-facing interfaces for banking information entry and updates",
        "Implementing form validation for transit numbers, institution numbers, and account numbers",
        "Managing user interactions and error handling workflows",
        "Ensuring accessibility and usability standards were maintained",
        "Supporting a consistent user experience across different applications and journeys",
        "Supporting QA testers by clarifying requirements and helping track down issues during test cycles",
      ],
      closing: `Through this project, I gained valuable experience building enterprise-level reusable components while learning how front-end systems interact with APIs, validation services, and backend applications.`,
      imageKey: "banking",
      imageCaption: "Interface preview",
    },
    {
      number: "03.3",
      title: "Pencil Notifications Micro Front-End",
      paragraphs: [
        `I also contributed to Pencil Notifications, another reusable micro front-end solution aimed at improving communication with Sun Life clients, delivering timely notifications and updates through digital channels while keeping the experience simple and accessible.`,
      ],
      bullets: [
        "Supporting front-end design and implementation activities",
        "Developing intuitive notification interfaces",
        "Enhancing accessibility and user engagement",
        "Helping create reusable functionality leveraged across multiple applications and journeys",
        "Supporting QA testers with requirement clarifications and issue reproduction",
      ],
      closing: `This project reinforced the importance of designing scalable components that can be shared across enterprise platforms while maintaining a high-quality user experience.`,
      imageKey: "pencil",
      imageCaption: "Interface preview",
    },
    {
      number: "03.4",
      title: "Student Innovation Challenge: SunScore",
      paragraphs: [
        `One of the most impactful experiences of my term was the DBTS Student Innovation Challenge. Over four months, I worked with students from different disciplines to identify a business problem, design a solution, build a working prototype, and present the results to Sun Life leadership.`,
        `The challenge resulted in SunScore, an AI-powered governance and project prioritization platform built to address inefficiencies in governance review, where teams often spend significant time gathering missing information and running multiple review cycles before making a decision.`,
      ],
      bullets: [
        "Automatically ingests project information from Microsoft Lists and ServiceNow",
        "Evaluates initiatives using a standardized framework",
        "Assesses business value, technical feasibility, and data readiness",
        "Generates recommendations, risk assessments, and gap analyses",
        "Provides evidence-based scoring and auditability",
      ],
      closing: `I contributed to the design, Microsoft Copilot Agent, AI workflow development, governance scoring framework, and the presentation materials for senior stakeholders.`,
      imageKey: "sunscore",
      imageCaption: "Interface preview",
    },
    {
      number: "03.5",
      title: "Student Gigs Beyond the Core Role",
      paragraphs: [
        `Beyond my core role, I picked up two "gigs" through Sun Life's internal opportunity marketplace — a program that lets employees apply for part-time positions on other teams, on top of their regular job, to get exposure to different areas of the business.`,
      ],
      subsections: [
        {
          title: "API Software Engineering Gig",
          text: `I worked alongside another team on API migration projects, which exposed me to backend integration and enterprise system architecture. It gave me a deeper appreciation for API design, service integration, and large-scale technology modernization efforts.`,
        },
        {
          title: "AI Strategy and Transformation Gig",
          text: `A highlight of my co-op term was that SunScore didn't end when the competition did. The solution attracted interest from leaders within Canadian Operations, including feedback on its value for data quality, portfolio visibility, and governance processes, with multiple stakeholders interested in broader adoption. Because of that impact, I was given the opportunity to keep working on the agent beyond the competition through an additional role with the AI Strategy and Transformation team, letting the project evolve from a student concept into an actively used governance solution. The long-term vision for SunScore goes beyond AI project reviews — it's being designed as a scalable governance capability that could eventually support additional processes, business units, and strategic initiatives across Sun Life. This showed me firsthand how a proof-of-concept idea can grow into something with enterprise-wide potential.`,
        },
      ],
    },
    {
      number: "03.6",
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
      number: "03.7",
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

  photos: GALLERY_PHOTOS,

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