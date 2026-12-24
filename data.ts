import { CreativityItem, ProjectItem, TimelineItem } from './types';

export const SOCIAL_LINKS = {
  github: "https://github.com/Tzgold",
  linkedin: "https://www.linkedin.com/in/tequam-z-96b4382b3",
  twitter: "https://x.com/Tequam710487",
  instagram: "https://www.instagram.com/t__zgold/",
  email: "mailto:tequamzgold@gmail.com",
  telegram: "https://t.me/T_zgold"
};

export const BIO = {
  name: "Tequam Zework",
  firstName: "Tequam",
  lastName: "Zework",
  title: "Full Stack Developer",
  year: "2026",
  location: "Addis Ababa",
  intro: "I build web and mobile products that feel simple on the surface and solid underneath.",
  about:
    "I wrote my first line of code at 17, in a terminal, with no classroom and no shortcut. Since then I have built for startups, campus clubs, freelance clients, and teams that needed something real. These days I care about products people can actually use — fast, clear, and finished.",
  aboutLong:
    "My work sits across the MERN stack, Next.js, React Native, Flutter, and Python. I like taking an idea from a rough sketch to a live product: architecture, interface, backend, and deploy. The goal is always the same — make the hard parts disappear for the person using it."
};

export const ABOUT = {
  title: "About Me",
  paragraphs: [
    BIO.about,
    BIO.aboutLong
  ]
};

export const SKILLS = [
  "MERN Stack", "React", "Node.js", "Next.js", "TypeScript",
  "JavaScript", "Tailwind CSS", "MongoDB", "PostgreSQL", "MySQL",
  "React Native", "Flutter", "Dart", "Python", "Django",
  "HTML5", "CSS", "PHP", "Java", "Git", "Agile"
];

export const CREATIVITY_ITEMS: CreativityItem[] = [
  {
    title: "Blog",
    description: "I write about tech, AI, and the ideas I cannot leave alone. The notebook lives at T-ZBlogs.",
    icon: "PenTool"
  },
  {
    title: "Podcast",
    description: "Long conversations with people who make me think harder, then keep the useful parts.",
    icon: "Mic"
  },
  {
    title: "Community",
    description: "I like gathering driven, kind, brilliant people and giving them a place to build together.",
    icon: "Users"
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Pripple",
    description: "A crypto research terminal for smart-money wallets, alerts, flows, and coin intelligence.",
    image: "/images/pripple-chart.jpg",
    shots: [
      "/images/pripple-chart.jpg",
      "/images/pripple-watchlist.jpg",
      "/images/pripple-alerts.jpg",
      "/images/pripple-flows.jpg"
    ],
    logo: "/images/pripple.png",
    linkLive: "https://pripple.app",
    technologies: ["Next.js", "React", "Postgres"],
    fit: "cover"
  },
  {
    title: "EYED",
    description: "A Chrome extension that marks crypto tickers and contract addresses on any page, then opens them on the chart you already use.",
    image: "/images/eyed-site.png",
    shots: [
      "/images/eyed-site.png",
      "/images/eyed-tickers.png",
      "/images/eyed-chooser.png",
      "/images/eyed-chart.png"
    ],
    logo: "/images/eyed.png",
    linkLive: "https://eyed.pripple.app",
    technologies: ["TypeScript", "React", "Chrome"],
    fit: "cover"
  },
  {
    title: "Overlay AI",
    description: "A browser shortcut that brings AI onto any webpage, so you never have to leave the tab you are already in.",
    image: "/images/overlay.jpg",
    logo: "/images/overlay.jpg",
    linkLive: "https://overlay-extension.vercel.app/",
    linkSource: "https://github.com/Tzgold/Overlay",
    technologies: ["React", "TypeScript", "Node.js"],
    fit: "contain"
  },
  {
    title: "Wozena AI",
    description: "An automation studio my friend and I built from scratch — strategy generator, chat assistant, and booking in one place.",
    image: "/images/wozena.png",
    logo: "/images/wozena.png",
    linkLive: "https://wozena-ai-automation.vercel.app/",
    linkSource: "https://github.com/Tzgold/wozena-ai-automation",
    technologies: ["React", "Firebase", "FastAPI"],
    fit: "contain"
  },
  {
    title: "BookAddis",
    description: "A hotel booking platform for Addis Ababa: search, compare, reserve, and keep the whole stay in one flow.",
    image: "/images/bookaddis.png",
    logo: "/images/bookaddis.png",
    linkSource: "https://github.com/Tzgold/BookAddis",
    technologies: ["TypeScript", "Node.js", "Express"],
    fit: "contain"
  },
  {
    title: "Garment OS",
    description: "A management app for garment shops — orders, inventory, and daily operations without the paper trail.",
    image: "/images/Garment2.jpg",
    shots: ["/images/Garment2.jpg", "/images/garment3.jpg"],
    logo: "/images/Garment2.jpg",
    linkSource: "https://github.com/Tzgold/garment-management",
    technologies: ["React Native", "FastAPI"],
    fit: "cover"
  },
  {
    title: "Roompulse",
    description: "A small IoT system that watches temperature, humidity, and noise, then turns the readings into a live dashboard.",
    image: "/images/roompulse.jpg",
    logo: "/images/roompulse.jpg",
    linkSource: "https://github.com/Tzgold",
    sourceLabel: "GitHub",
    technologies: ["React", "Node.js", "Supabase"],
    fit: "cover"
  },
  {
    title: "Sentinels",
    description: "A crypto trading bot with backtesting, live market reads, and automated execution across exchanges.",
    image: "/images/trading bot1.jpg",
    shots: ["/images/trading bot1.jpg", "/images/ctrading bot.jpg"],
    logo: "/images/trading bot1.jpg",
    linkSource: "https://github.com/Tzgold",
    sourceLabel: "GitHub",
    technologies: ["Rust", "Python", "React"],
    fit: "cover"
  }
];

export const EDUCATION: TimelineItem[] = [
  {
    date: "2023 — now",
    title: "American College of Technology",
    subtitle: "Computer Science",
    description: "Campus years where most of my projects, clubs, and late-night builds happened. This is where the current version of me got shaped."
  },
  {
    date: "2019 — 2023",
    title: "Self-taught track",
    subtitle: "Programming",
    description: "Tutorials, docs, and real projects. No classroom — just the stubborn habit of building until the thing works."
  },
  {
    date: "2020 — 2023",
    title: "Tewodros Secondary",
    subtitle: "High School Diploma",
    description: "A reset chapter. New school, new pace, and the first serious thought about what I wanted to make next."
  },
  {
    date: "2012 — 2020",
    title: "Dalsha Bezawit Alem",
    subtitle: "Middle & High School",
    description: "The years that shaped my friendships — and the place where I first found programming."
  }
];

export const EXPERIENCE: TimelineItem[] = [
  {
    date: "Aug 2026 — now",
    title: "Pripple",
    subtitle: "Founder",
    logo: "/images/pripple.png",
    description: "A crypto research terminal for tracking smart-money wallets, alerts, and coin intelligence.",
    bullets: [
      "Built the desk for wallet tracking, alerts, and token research.",
      "Added charts with Pripple market data and wallet marks."
    ]
  },
  {
    date: "Dec 2025 — Mar 2026",
    title: "GLYYD",
    subtitle: "React & Three.js Developer",
    logo: "/images/glyyd.png",
    description: "Built interactive 3D graphs so student rowers and coaches could read power and performance at a glance.",
    bullets: [
      "Created dynamic Three.js charts for rowing metrics.",
      "Wired live data into a React interface coaches could actually use."
    ]
  },
  {
    date: "July 2025 — now",
    title: "Wozena AI Automation",
    subtitle: "Co-founder & Full Stack Dev",
    logo: "/images/wozena.png",
    description: "An AI automation platform for businesses that want less repetitive work and faster operations.",
    bullets: [
      "Built the full site, strategy generator, chat assistant, and booking flow.",
      "Shaped the product with a co-founder from first sketch to launch."
    ]
  },
  {
    date: "Mar 2024 — Dec 2024",
    title: "EXLP",
    subtitle: "Front-end Developer",
    logo: "/images/EXLP.jpg",
    description: "A logistics platform for tracking shipments, orders, and delivery communication.",
    bullets: [
      "Built responsive UI for live tracking and order management.",
      "Improved speed, clarity, and everyday usability of the product."
    ]
  },
  {
    date: "Nov 2021 — now",
    title: "Freelance",
    subtitle: "Web & App Developer",
    description: "Custom websites, mobile apps, and interfaces built around what each client actually needs.",
    bullets: [
      "Took projects from first conversation to a working, deployed product.",
      "Handled both the build and the client relationship."
    ]
  }
];
