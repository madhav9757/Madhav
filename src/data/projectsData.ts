import type { ComponentType } from "react";
import { Network, Search, Radio, Sparkles, MousePointerClick, ShieldCheck, GitBranch } from "lucide-react";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiThreedotjs,
  SiLangchain,
  SiNodedotjs,
  SiTailwindcss,
  SiGithub,
  SiFastapi,
  SiRedis,
  SiPython,
  SiKotlin,
  SiAndroid,
  SiJetpackcompose,
  SiEclipsemosquitto,
  SiSupabase,
  SiDatabricks,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiGrafana,
  SiPrometheus,
  SiScikitlearn,
  SiQdrant,
  SiGooglechrome,
  SiGradle,
  SiJunit5,
  SiJest,
  SiCplusplus,
  SiGo,
  SiApple,
  SiHomebrew,
  SiGnubash,
} from "react-icons/si";

export type TechIcon = ComponentType<{ className?: string }>;
export type TechKey =
  | "next" | "ts" | "js" | "react" | "three" | "langchain" | "langgraph" | "rag"
  | "node" | "tailwind" | "github" | "fastapi" | "redis" | "python"
  | "kotlin" | "android" | "compose" | "mqtt" | "supabase" | "databricks"
  | "postgres" | "mongodb" | "docker" | "grafana" | "prometheus" | "sklearn" | "qdrant"
  | "chrome" | "gradle" | "junit" | "jest" | "playwright" | "websockets" | "llm"
  | "cpp" | "go" | "oauth" | "git" | "macos" | "homebrew" | "shell";

export type TechItem = TechKey | { label: string; tooltip?: string };

export type ProjectStatus = "live" | "building" | "research" | "archived";

export interface Project {
  slug: string;
  title: string;
  imageTitle: string;
  src: string;
  lightModeSrc?: string;
  description: string;
  tech: TechItem[];
  github: string;
  /** Omit when there is nothing working to link to. */
  live?: string;
  /**
   * A demo reel for the detail page, shown in place of `src`. It carries a
   * voice-over, so it is never autoplayed - `src` becomes its poster frame.
   */
  video?: string;
  status: ProjectStatus;
  starsText?: string;
  backgroundImage?: string;
  hasPin: boolean;
}

export const iconMap: Record<TechKey, TechIcon> = {
  next: SiNextdotjs, ts: SiTypescript, js: SiJavascript, react: SiReact, three: SiThreedotjs,
  langchain: SiLangchain, langgraph: Network, rag: Search, node: SiNodedotjs,
  tailwind: SiTailwindcss, github: SiGithub, fastapi: SiFastapi, redis: SiRedis,
  python: SiPython, kotlin: SiKotlin, android: SiAndroid, compose: SiJetpackcompose,
  mqtt: SiEclipsemosquitto, supabase: SiSupabase, databricks: SiDatabricks,
  postgres: SiPostgresql, mongodb: SiMongodb, docker: SiDocker, grafana: SiGrafana,
  prometheus: SiPrometheus, sklearn: SiScikitlearn, qdrant: SiQdrant, chrome: SiGooglechrome,
  gradle: SiGradle, junit: SiJunit5, jest: SiJest, playwright: MousePointerClick,
  websockets: Radio, llm: Sparkles, cpp: SiCplusplus, go: SiGo, oauth: ShieldCheck,
  git: GitBranch, macos: SiApple, homebrew: SiHomebrew, shell: SiGnubash,
};

export const techNames: Record<TechKey, string> = {
  next: "Next.js", ts: "TypeScript", js: "JavaScript", react: "React", three: "Three.js",
  langchain: "LangChain", langgraph: "LangGraph", rag: "RAG", node: "Node.js",
  tailwind: "Tailwind CSS", github: "GitHub API", fastapi: "FastAPI", redis: "Redis",
  python: "Python", kotlin: "Kotlin", android: "Android", compose: "Jetpack Compose",
  mqtt: "MQTT", supabase: "Supabase", databricks: "Databricks", postgres: "PostgreSQL",
  mongodb: "MongoDB", docker: "Docker", grafana: "Grafana", prometheus: "Prometheus",
  sklearn: "scikit-learn", qdrant: "Qdrant", chrome: "Chrome Extension", gradle: "Gradle",
  junit: "JUnit", jest: "Jest", playwright: "Playwright", websockets: "WebSockets",
  llm: "LLM", cpp: "C++", go: "Go", oauth: "OAuth 2.0", git: "Git Internals",
  macos: "macOS", homebrew: "Homebrew", shell: "Shell",
};

export const projectsData: Project[] = [
  {
    slug: "authsphere",
    title: "AuthSphere",
    imageTitle: "AuthSphere — OAuth 2.0 Platform",
    src: "/project-image/authsphere.png",
    description:
      "A centralized OAuth 2.0 authentication provider using Node.js, TypeScript, and MongoDB featuring PKCE, JWT refresh token rotation, WebSockets for instant cross-device logouts, and a reusable TypeScript SDK tested with Jest at 90%+ coverage.",
    tech: ["node", "ts", "oauth", "mongodb", "websockets", "jest"],
    github: "https://github.com/madhav9757/AuthSphere",
    live: "https://authsphere.pages.dev",
    status: "live",
    backgroundImage: "/project-image/hover-emerald.png",
    hasPin: true,
  },
  {
    slug: "aicomm",
    title: "AICOMM",
    imageTitle: "AICOMM — AI Git Commit CLI",
    src: "/project-image/aicomm.png",
    description:
      "AI-powered Git commit assistant CLI that parses native git diffs and dynamically prompts the Gemini API to generate Conventional Commit messages. Includes fallback routing, configurable providers, and a dry-run mode. (25 GitHub stars)",
    tech: ["js", "node", "llm", "git"],
    github: "https://github.com/madhav9757/aicomm",
    status: "live",
    backgroundImage: "/project-image/hover-zinc.png",
    hasPin: true,
  },
  {
    slug: "syncra",
    title: "Syncra",
    imageTitle: "Syncra — E2E Encrypted Messaging",
    src: "/project-image/syncra.png",
    description:
      "Terminal-native, end-to-end encrypted peer-to-peer messaging platform built in Go with public/private key authentication, WebSockets, PostgreSQL, and a lightweight relay architecture for private, low-latency communication.",
    tech: ["go", "websockets", "postgres", "shell"],
    github: "https://github.com/madhav9757/Syncra",
    status: "live",
    backgroundImage: "/project-image/hover-sky.png",
    hasPin: true,
  },
  {
    slug: "mygit",
    title: "MyGit",
    imageTitle: "MyGit — VCS from Scratch in Go",
    src: "/project-image/mygit.png",
    description:
      "Building a Git-compatible version control system completely from scratch in Go. Implements core internals including object storage, blobs, trees, commits, SHA-1 hashing, staging index, branching, merging, and repository management.",
    tech: ["go", "git", "shell"],
    github: "https://github.com/madhav9757/MyGit",
    status: "building",
    backgroundImage: "/project-image/hover-zinc.png",
    hasPin: true,
  },
  {
    slug: "go-file-organizer",
    title: "Go File Organizer",
    imageTitle: "Go File Organizer — Concurrent CLI",
    src: "/project-image/go-file-organizer.png",
    description:
      "Concurrent Go CLI utility that automatically categorizes files using a bounded worker pool, Goroutines, and buffered channels. Features thread-safe operations via sync/atomic, timestamp collision handling, and a dry-run mode.",
    tech: ["go", "shell"],
    github: "https://github.com/madhav9757/GO/tree/main/13-cli-projects/file-organizer",
    status: "live",
    backgroundImage: "/project-image/hover-emerald.png",
    hasPin: false,
  },
  {
    slug: "reposensei",
    title: "RepoSensei",
    imageTitle: "RepoSensei — AI Repo Analyzer",
    src: "/project-image/reposensei.png",
    description:
      "AI-powered GitHub repository analyzer that generates documentation, project summaries, README files, and repository insights using LLMs. Built with Next.js, GitHub OAuth, vector search, and LangChain.",
    tech: ["next", "github", "llm", "langchain", "oauth"],
    github: "https://github.com/madhav9757/RepoSensei",
    status: "live",
    backgroundImage: "/project-image/hover-sky.png",
    hasPin: false,
  },
];
