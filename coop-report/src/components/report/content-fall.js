import { GALLERY_PHOTOS } from "@/components/site/images";

export const FALL_2026 = {
  slug: "fall-2026",
  termNumber: "Term 02",
  term: "Fall 2026",
  name: "Emily Perez",
  role: "Front-End Developer Co-op",
  employer: "Sun Life Financial",
  reportType: "Co-op Work Report",
  descriptor:
    "Back on the Solstice team as a front-end developer, with a new set of projects and a wider scope.",
  placeholder: false,

  abstract: `Fall was my second term at Sun Life, but it looked pretty different from the summer. I moved onto the shared ChatBot that runs across our apps, competed in another innovation challenge, got asked to keep working on the AI project from the summer, and took on my first backend work through the internal gig marketplace. Here's what I actually did.`,

  employerInfo: {
    intro: `Sun Life Financial is a Canadian financial services company offering insurance, wealth, and asset management products. Founded in 1865 and headquartered in Toronto, Sun Life now has more than 34,000 employees and roughly 200 co-op students, serving clients across Canada, the U.S., the U.K., and parts of Asia. I worked out of the Waterloo and Toronto offices for both of my co-op terms.`,
    team: `I came back to the same Solstice team for my second term. Solstice builds the "One Sun" experiences used across every line of business at Sun Life, with the goal of reducing call center volume and giving clients more digital self-serve options instead of needing to call in. The team is made up of one product owner, one scrum master, three QA specialists, three software engineers, and three front-end developers — including myself — and we work together end-to-end, from requirements through to QA and release.`,
    scope: `Coming back for a second term, my work spread out more than it had in the summer. I was mostly in the header/footer and ChatBot code, picked up some API work through the internal gig marketplace, and kept going on the AI side with the AI Strategy and Transformation team.`,
  },

  goals: {
    intro: `Coming back for a second term, I didn't want to just do the summer over again. I wanted more responsibility, and I wanted to see the other side of the stack.`,
    items: [
      {
        title: "Job-related goals",
        text: `Take on more ownership than I had as a first-term student, and get to the point where other teams came to me with questions. I also wanted to keep the AI project from the summer going instead of letting it end with the challenge.`,
      },
      {
        title: "Skills I wanted to build",
        text: `Backend experience, mostly. I'd spent a whole term on the front end and had no idea what happened past the API, so I wanted to learn the build and deployment side. I also wanted to get better at writing documentation other developers could follow.`,
      },
      {
        title: "Technologies I wanted to use",
        text: `Java, Spring Boot, Gradle, Jenkins, and the Microsoft Power Platform — Lists, Power Automate and Agent Builder. Anything I hadn't touched in school, really.`,
      },
      {
        title: "Reflecting back",
        text: `I got all of it. I ended up leading sprints for a few weeks, presenting at sprint reviews, and getting asked to stay on the AI project after the challenge. The backend work was the hardest thing I did all year, and it had almost nothing to do with writing code.`,
      },
    ],
  },

  work: [
    {
      number: "03.1",
      title: "ChatBot Modernization",
      paragraphs: [
        `My main project in the fall was the shared ChatBot. Every Helios app had its own way of getting a client into a chat, and we wanted one button any app could drop in — same spot, same behaviour, in English and French, and usable with a keyboard.`,
        `I built the Chat with Us button from scratch, because the Helios component we had didn't do what we needed. We tried switching to it partway through and it didn't work out, so the custom one stayed. After that I hooked it up to the existing Lex chat, got the French copy in, sorted out where it sits on the page in each app, and made sure the other applications could actually load it.`,
      ],
      bullets: [
        "Built the button from scratch, including its states, French labels and keyboard access",
        "Reconnected the existing Lex chat behind the new button",
        "Made it loadable by the other apps and kept the footer alignment right in each one",
        "Wrote tests for the button and the notification-style behaviour around it",
      ],
      closing: `The goal was one accessible chat entry point everywhere, instead of every app building its own.`,
      subsections: [
        {
          title: "The session library",
          text: `The chat service needs to know which product or account someone is looking at. I updated our shared user-session library and connected a few apps to it — Product Detail, Make-a-Contribution, and a couple of others we were prepping for testing. It cut out a lot of the same request code being copied into every app.`,
        },
        {
          title: "A guide for other teams",
          text: `At the end of the term I wrote a step-by-step guide for other teams to add the ChatBot to their app — local setup, the session library, the config, and the changes they need to make. A teammate reviewed it before I called it done.`,
        },
      ],
    },
    {
      number: "03.2",
      title: "Second Innovation Challenge: Delivery Flow 360",
      paragraphs: [
        `The fall challenge was about delivery visibility. Work gets spread across teams and tools, so nobody can easily answer "where is this stuck?" I built an interactive prototype called Delivery Flow 360 — HTML, CSS and JavaScript, with made-up demo data — to show what a shared view could look like.`,
        `The timeline and the cross-team dependencies were the parts I cared about. You could follow a piece of work across stages, see which team was waiting on which, and tell waiting time apart from actual work time. I also added a helper panel that explained what you were looking at and suggested what to do next. I presented it to the judges and took their questions.`,
      ],
      bullets: [
        "Built the whole dashboard myself — layout, interactions and the calculations behind it",
        "Used a shared delivery ID so the same piece of work could be followed across different tools",
        "Separated waiting time from working time and compared each stage against its usual average",
        "Added risk explanations and evidence behind each recommendation",
      ],
      closing: `It was a prototype on fake data, not a real integration. The point was to show the idea was possible and what it would take to do it properly.`,
    },
    {
      number: "03.3",
      title: "Amplify: Asked to Keep Going",
      paragraphs: [
        `The summer challenge didn't end with the summer. Leaders in Canadian Operations were interested, and Carlos created a gig so I could keep working on it — this time on Copilot Agent Amplify, which is about keeping track of the Copilot agents employees have built and making sure they're used responsibly.`,
        `The problem changed in the fall. Microsoft handed over a list of agents that already existed, so instead of collecting them through a form, we had to deal with the ones already out there. I moved the records into Microsoft Lists and built Power Automate flows that email the owners and ask for the missing details or a confirmation.`,
      ],
      bullets: [
        "Moved the Excel list of agents into Microsoft Lists",
        "Built and tested the automated owner emails and the verification steps",
        "Worked on how the agent reads descriptions for maturity, category, missing fields and possible personal information",
        "Kept the review rules on their own sheet so the results don't overwrite them",
      ],
      closing: `The personal information part is only a flag — one keyword marks it as possible, two or more as likely — and a person still has to review every one of those before anyone calls it a problem.`,
    },
    {
      number: "03.4",
      title: "API Modernization Gig, Continued",
      paragraphs: [
        `This one started in the summer, not the fall. I picked up API work through Sun Life's internal gig marketplace and kept going with it into the fall — my first real time in backend Java. With guidance from the API team, I moved two services onto the newest versions of Java, Spring Boot and Gradle.`,
        `The code was honestly the easy part. Most of the gig was the pipeline — the checks that run after you push kept failing in ways I'd never seen, and I had to work through them one at a time.`,
      ],
      bullets: [
        "MRAS UDA API: updated the Java, Spring and Gradle versions, the tests, the Docker image, the Jenkins config and the deployment files",
        "FileNet HOCoding EventHub API: migrated the event consumer and its build, tests and deployment files",
        "Cleaned up dependency and security findings that came up along the way",
      ],
      closing: `I won't claim everything passed in the end — the changes went in and a few checks were still being worked through when the gig wrapped. What I learned is how much of backend work happens outside the code.`,
    },
    {
      number: "03.5",
      title: "Banking MFE, One More Time",
      paragraphs: [
        `I stayed on the Banking micro-frontend too, just less than in the summer. Mostly small refinements — moving account number entry onto the Helios masked input, cleaning up validation and error messages, and building out a test workspace alongside the code.`,
      ],
      bullets: [
        "Moved account number entry to the Helios masked input and expanded the tests",
        "Tidied up transit, institution and account number validation",
        "Built a test workspace with instructions, requirement review notes and browser test output",
        "Reviewed teammates' pull requests and helped sort out branch mix-ups before merging",
      ],
      closing: `The workspace was an experiment in using automation to make testing more repeatable. It doesn't mean every test in it passed.`,
    },
    {
      number: "03.6",
      title: "Everything Else: Tools, Docs and Leading Sprints",
      paragraphs: [`A good chunk of the fall wasn't feature work at all.`],
      bullets: [
        "Built UI Quality Guard, a small command-line tool that scans a front-end repo for leftover debug code, odd URLs, missing translations and accessibility gaps before a pull request",
        "Ran it against the banking repo, cut down the false positives, and added a mode that only checks the files you changed",
        "Wrote the design and deployment guides for Banking MFE and ChatBot",
        "Reviewed two older widgets for an upcoming brand change and wrote up everywhere logos, alt text and old taglines show up",
        "Rotated into the sprint-lead role for a few weeks — ran stand-ups, went through Jira, and demoed banking progress at sprint reviews",
      ],
    },
    {
      number: "03.7",
      title: "Networking, Coffee Chats and Workshops",
      paragraphs: [
        `I made a point of going to most of the networking events Sun Life put on this term, and I did a lot of coffee chats with people in areas I knew nothing about — backend, security, product, data. Those conversations ended up being some of the most useful hours of the term.`,
        `I also went to the career workshops the company ran for students, including resume building and interview skills. The advice was mostly things I'd heard before, but hearing it from people who actually hire made it land differently.`,
      ],
      bullets: [
        "Went to the student networking events and the bigger company-wide ones",
        "Set up coffee chats across the business to learn what other teams actually do day to day",
        "Attended the resume building and interview skills workshops",
        "Talked to other co-ops and new grads about what their first year was really like",
      ],
      closing: `Talking to people outside my team was the fastest way to figure out what I might want to do next, and it made asking for help on my own projects a lot less intimidating.`,
    },
    {
      number: "03.8",
      title: "Skills Developed",
      twoColumn: {
        left: {
          heading: "Technical",
          bullets: [
            "Building shared components other teams can use",
            "Accessible and bilingual interfaces",
            "Backend basics: Java, Spring Boot and Gradle",
            "Build and deployment troubleshooting",
            "Microsoft Lists, Power Automate and Agent Builder",
            "Prototyping dashboards in plain HTML, CSS and JavaScript",
          ],
        },
        right: {
          heading: "Professional",
          bullets: [
            "Running stand-ups and leading sprints",
            "Writing documentation other people can follow",
            "Working with QE, backend and risk teams",
            "Reviewing other people's code",
            "Presenting to leadership and to judges",
            "Being clear about what's finished and what isn't",
          ],
        },
      },
    },
  ],

  photos: GALLERY_PHOTOS,

  conclusion: `Fall was less about learning one stack and more about seeing how much of a product lives outside the code. The ChatBot taught me that a shared component is really a promise to every team using it. Delivery Flow 360 was the first time I had to sell an idea rather than just build it. Getting asked back to Amplify was the best part of the term, and it mostly came down to following through on the small stuff. And the API work showed me how much of a backend lives in the pipeline. I came in as a front-end developer and left with a much better picture of everything around it.`,

  acknowledgments: [
    {
      name: "Monica Blake",
      role: "Manager, Front-End",
      note: "Monica backed me from the first term into the second. She let me take on work outside my lane, pointed me toward the sprint-lead rotation, and never made the extra scope feel like a risk.",
    },
    {
      name: "Audriana Andrews & Flora Liao",
      role: "Front-End Developers",
      note: "Audriana and Flora were the two people I went to whenever a shared component did something I didn't expect. Flora also sat with me through the brand review and helped me cut it down to what actually mattered.",
    },
    {
      name: "Megha Suri & Noah Farhood",
      role: "Software Engineers",
      note: "Megha and Noah are the reason my first backend gig went anywhere. They walked me through the Java migration, and then through the pipeline failures I couldn't read on my own.",
    },
    {
      name: "Carlos Orencio",
      role: "Director, AI Initiatives",
      note: "Carlos turned a student competition entry into real work. He kept me on Amplify after the challenge ended and trusted me with the agent inventory and the review work — that's the reason this term looked the way it did.",
    },
  ],
};