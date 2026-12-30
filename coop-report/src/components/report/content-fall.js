import { GALLERY_PHOTOS } from "@/components/site/images";

export const FALL_2026 = {
  slug: "fall-2026",
  termNumber: "Term 02",
  term: "Fall 2026",
  name: "Emily Perez",
  role: "Front-End Developer Co-op",
  employer: "Sunlife Financial",
  reportType: "Co-op Work Report",
  descriptor:
    "A second term focused on shared digital tools, application development, and broader team responsibilities.",
  placeholder: false,

  abstract: `During my second co-op term at Sunlife, I contributed to shared website features, modernized backend services, and built a prototype for a student innovation challenge. I also contributed to a Canadian Operations-wide project to organize information about employee-created AI tools and took on additional team responsibilities.`,

  employerInfo: {
    intro: `Sunlife Financial is a Canadian financial services company that provides insurance, wealth management, and asset management products. Founded in 1865 and headquartered in Toronto, it serves clients in Canada, the United States, the United Kingdom, and parts of Asia. I worked from the Waterloo and Toronto offices during my co-op terms.`,
    team: `I returned to Solstice, a team that develops digital experiences shared across Sunlife's lines of business. These experiences help clients complete common tasks online and find support without needing to call. The team included a product owner, scrum master, business analyst, three quality assurance specialists, three software engineers, and three front-end developers, including me.`,
    scope: `My work included a chatbot for websites across different lines of business, backend service updates, a delivery-tracking prototype, and team documentation and coordination.`,
  },

  goals: {
    intro: `For this term, I set goals that would broaden my technical experience and help me contribute more independently to a development team.`,
    items: [
      {
        title: "Take on more responsibility",
        text: `I aimed to own work from planning through testing, communicate progress clearly, and become a dependable point of contact for the features I worked on. I later led team meetings for several weeks and presented project updates.`,
      },
      {
        title: "Build backend experience",
        text: `I wanted to understand how backend services are built, tested, and prepared for release, complementing my front-end experience. Updating backend services gave me practical experience with Java and build pipelines, which led my team to trust me with connecting our front-end chatbot and Pencil notifications to their backend endpoints.`,
      },
      {
        title: "Improve collaboration and documentation",
        text: `I set out to write clearer technical guides and work effectively with people in different roles. I produced setup and deployment documentation and collaborated with front-end, backend, and quality engineering colleagues.`,
      },
      {
        title: "Apply my skills across projects",
        text: `I wanted to contribute to work beyond my primary front-end responsibilities. During the term, I supported a student innovation prototype, helped with a Canadian Operations-wide AI inventory, and took on a separate backend assignment.`,
      },
    ],
  },

  work: [
    {
      number: "03.1",
      title: "Shared Chatbot",
      imageKey: "chatbot",
      imageCaption: "The shared chatbot integrated into a Sunlife website.",
      paragraphs: [
        `I helped create a consistent way for clients to open the chatbot from websites across different lines of business. The feature needed to work in English and French, support keyboard navigation, and fit into applications with different page layouts.`,
        `I built the chatbot button and connected it to the existing chat service. I also updated a shared library that provides relevant application context and helped other development teams add the chatbot to their websites.`,
      ],
      bullets: [
        "Implemented the button, bilingual labels, and keyboard-accessible interactions",
        "Connected the chatbot to the existing chat service and shared application library",
        "Added automated tests and documented the steps for other teams to adopt it",
      ],
    },
    {
      number: "03.2",
      title: "Sunlife Student Innovation: Delivery Flow 360",
      imageKey: "deliveryFlowTeam",
      imageCaption: "Student team and mentor for this project.",
      paragraphs: [
        `For the Sunlife Student Innovation challenge, I developed Delivery Flow 360, an interactive prototype exploring how teams could track work moving through multiple stages. The prototype used sample data and was built with HTML, CSS, and JavaScript.`,
        `It displayed progress, dependencies between teams, and time spent waiting versus actively working. I presented the concept to a panel of judges and explained its potential use and limitations.`,
      ],
      bullets: [
        "Designed the dashboard and implemented its interactive timeline",
        "Showed how a shared identifier could connect updates from different tools",
        "Highlighted delays and dependencies to help users identify potential bottlenecks",
      ],
      closing: `The prototype was not connected to company systems; it demonstrated a possible approach rather than a production solution.`,
    },
    {
      number: "03.3",
      title: "Organizing an Internal AI Tool Inventory",
      paragraphs: [
        `This work continued an idea from the summer's student innovation challenge. A full-time team asked me to help bring it to life by organizing information about AI assistants created by employees and following up when ownership or usage details were missing.`,
        `A key priority was tracking potential exposure of personally identifiable information (PII) in assistant descriptions. I worked closely with the Risk Operations team to determine practical ways to identify records that needed review, while keeping people involved in making the assessment.`,
      ],
      bullets: [
        "Organized existing records in a shared Microsoft Lists workspace",
        "Built and tested automated follow-up messages for tool owners",
        "Collaborated with Risk Operations on indicators for potential PII exposure",
      ],
      closing: `Automated indicators helped flag records for follow-up; they did not make final judgments about PII exposure.`,
    },
    {
      number: "03.4",
      title: "Backend Service Modernization",
      paragraphs: [
        `Through a separate internal assignment with a team called Crew200, I helped update its backend services and APIs, which allow applications to exchange data. With guidance from experienced developers, I updated Java, Spring Boot, and Gradle configurations.`,
        `The work also involved updating tests, container and deployment settings, and investigating automated build and release checks. This gave me a practical view of the steps required to prepare backend changes for release.`,
      ],
      bullets: [
        "Updated dependencies, tests, and deployment configuration for two services",
        "Resolved several build, dependency, and security findings during the migration",
      ],
    },
    {
      number: "03.5",
      title: "Team Support and Documentation",
      paragraphs: [`Alongside project work, I contributed to internal tools, technical documentation, and team coordination.`],
      bullets: [
        "Created a command-line checker for common front-end quality issues and refined it to reduce irrelevant results",
        "Wrote setup, design, and deployment guides for project components",
        "Reviewed interface elements for a brand update and documented areas needing changes",
        "Led team check-ins and presented progress during a temporary sprint-coordination rotation",
      ],
    },
    {
      number: "03.6",
      title: "Professional Development",
      paragraphs: [
        `I attended student and company networking events, resume, cover letter, and interview workshops, and coffee chats with leaders in different departments, including data management and product management. These conversations helped me learn about roles outside my immediate team and consider possible career paths.`,
      ],
    },
    {
      number: "03.7",
      title: "Skills Developed",
      twoColumn: {
        left: {
          heading: "Technical",
          bullets: [
            "Developing reusable, accessible web features",
            "Working across front-end and backend code",
            "Testing and troubleshooting build pipelines",
            "Prototyping and automating routine workflows",
          ],
        },
        right: {
          heading: "Professional",
          bullets: [
            "Coordinating work and communicating progress",
            "Writing clear technical documentation",
            "Collaborating across roles and reviewing code",
            "Presenting ideas and describing project limitations",
          ],
        },
      },
    },
  ],

  photos: GALLERY_PHOTOS,

  conclusion: `This term broadened my understanding of software development beyond building user interfaces. I worked with shared features used by multiple applications, gained introductory backend experience, and saw how testing, documentation, and release processes support a product. The innovation challenge also gave me experience presenting a technical concept and explaining its limits. Overall, I left the term better prepared to contribute across different stages of a development project and to communicate my work to both technical and non-technical audiences.`,

  acknowledgments: [
    {
      name: "Monica Blake",
      role: "Manager, Front-End",
      note: "I thank Monica for supporting my development across both terms, encouraging me to take on new responsibilities, and providing opportunities to contribute to team coordination.",
    },
    {
      name: "Audriana Andrews & Flora Liao",
      role: "Front-End Developers",
      note: "I thank Audriana and Flora for their guidance on shared front-end components and for their feedback during the brand review work.",
    },
    {
      name: "Megha Suri & Noah Farhood",
      role: "Software Engineers",
      note: "I thank Megha and Noah for guiding me through the service updates and helping me understand the build and deployment process.",
    },
    {
      name: "Carlos Orencio",
      role: "Director, AI Initiatives",
      note: "I thank Carlos for the opportunity to contribute to the internal AI tool inventory and for his guidance on that work.",
    },
  ],
};