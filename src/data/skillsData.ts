import type { ElementType } from "react";
import {
  Boxes,
  Cpu,
  Database,
  GitBranch,
  KeyRound,
  MonitorSmartphone,
  Network,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Shuffle,
  Terminal,
  Webhook,
  Zap,
} from "lucide-react";
import {
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGo,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiNeovim,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export type Skill = { name: string; icon: ElementType };
export type SkillGroup = { group: string; skills: Skill[] };

/**
 * Grouped closely with Madhav's resume and engineering focus.
 */
export const skillGroups: SkillGroup[] = [
  {
    group: "Languages",
    skills: [
      { name: "Go", icon: SiGo },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "C++", icon: SiCplusplus },
      { name: "SQL", icon: Database },
      { name: "HTML5/CSS3", icon: SiHtml5 },
    ],
  },
  {
    group: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: Webhook },
      { name: "WebSockets", icon: Radio },
      { name: "OAuth 2.0", icon: ShieldCheck },
      { name: "JWT", icon: KeyRound },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    group: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Responsive UI", icon: MonitorSmartphone },
    ],
  },
  {
    group: "DevOps & Tools",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "CI/CD", icon: RefreshCw },
      { name: "Jest", icon: SiJest },
      { name: "Go Test", icon: Zap },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Linux", icon: SiLinux },
      { name: "Neovim", icon: SiNeovim },
    ],
  },
  {
    group: "Systems & AI",
    skills: [
      { name: "Git Internals", icon: GitBranch },
      { name: "Concurrency", icon: Shuffle },
      { name: "Distributed Systems", icon: Boxes },
      { name: "Networking", icon: Network },
      { name: "System Design", icon: Cpu },
      { name: "LangChain", icon: SiLangchain },
      { name: "RAG / LLMs", icon: Search },
      { name: "CLI Tooling", icon: Terminal },
    ],
  },
];
