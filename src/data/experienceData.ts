export type ExperienceData = {
  title: string;
  role: string;
  dates: string;
  location: string;
  src: string;
  type?: string;
  imageFit?: "contain" | "cover";
  /** Logos that are their own coloured tile bleed to the edge instead of sitting inset on white. */
  imageBleed?: boolean;
  imageZoom?: number;
  description: string;
  tech: string[];
  metrics?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  screenshot?: string;
};

export const experiences: ExperienceData[] = [
  {
    title: "Sequoia Automation and Controls",
    role: "Software Development Engineer Intern",
    dates: "Sep 2026 - Present",
    location: "Pune, India",
    src: "/Experience-image/sequoia.png",
    type: "Remote",
    imageFit: "cover",
    imageBleed: true,
    imageZoom: 1,
    description: `
      Developed RESTful APIs using Node.js and architected relational schemas in PostgreSQL for reliable data storage
      Streamlined the CI/CD deployment pipeline using GitHub Actions and Docker so backend code passes automated unit tests before containerization
      Decreased PostgreSQL database load by implementing a Redis caching strategy for frequently accessed data, improving API response times for core endpoints
    `,
    tech: [
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "GitHub Actions",
      "REST APIs",
    ],
  },
  {
    title: "Freelance",
    role: "Full-Stack Web Developer",
    dates: "2024 - Present",
    location: "Remote",
    src: "/Experience-image/freelance.png",
    type: "Independent",
    imageFit: "cover",
    imageBleed: true,
    imageZoom: 1,
    description: `
      Built and deployed 3 customized e-commerce catalog systems for freelance clients, integrating Node.js REST APIs with React.js and Tailwind CSS frontends
      Optimized backend data delivery by removing unused fields from JSON payloads and indexing MongoDB queries, reducing data transfer and improving frontend load times
      Built bespoke content management dashboards utilizing Next.js, React, and Tailwind CSS
    `,
    tech: [
      "Node.js",
      "React.js",
      "Next.js",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
    ],
    metrics: [
      { label: "Systems Shipped", value: "3" },
      { label: "Stack", value: "MERN / Next" },
      { label: "Focus", value: "API Perf" },
      { label: "Term", value: "2024-Now" },
    ],
  },
  {
    title: "Open Source & Systems Builder",
    role: "Independent Software Engineer",
    dates: "2023 - Present",
    location: "Pune, India",
    src: "/Experience-image/opensource.png",
    type: "Open Source",
    imageFit: "cover",
    imageBleed: true,
    imageZoom: 1,
    description: `
      AuthSphere: Engineered a centralized OAuth 2.0 authentication engine with PKCE, JWT refresh token rotation, WebSockets, and a Jest-tested TypeScript SDK (90%+ test coverage)
      Syncra: Architected a terminal-native, end-to-end encrypted peer-to-peer messaging platform built with Go and WebSockets
      MyGit: Building a Git-compatible version control system from scratch in Go covering object storage, SHA-1 hashing, staging index, branching, and merging
    `,
    tech: [
      "Go",
      "TypeScript",
      "OAuth 2.0",
      "WebSockets",
      "Redis",
      "Git Internals",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/madhav9757" },
    ],
  },
];
