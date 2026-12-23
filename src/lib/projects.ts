import type { StaticImageData } from "next/image";
import unimate from "@/assets/work/unimate-overview.webp";
import securebank from "@/assets/work/securebank-dashboard.webp";
import routePlanner from "@/assets/work/route-planner-dashboard.webp";
import spectraops from "@/assets/work/spectraops-home.webp";

export type Project = {
  slug: string;
  name: string;
  /** What kind of project it is, stated plainly. */
  kind: string;
  summary: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  stack: string[];
  live: string;
  code?: string;
};

export const projects: Project[] = [
  {
    slug: "unimate",
    name: "UniMate",
    kind: "Student planner",
    summary:
      "One place for a student's timetable, deadlines, GPA and expenses, with an AI study assistant.",
    description:
      "How I built UniMate, a student planner with a timetable, deadlines, GPA, expenses and an AI study assistant.",
    image: unimate,
    imageAlt:
      "UniMate overview page with GPA, attendance, an assignment due today and the day's classes.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Google Gemini"],
    live: "https://web-gamma-ten-40.vercel.app",
  },
  {
    slug: "securebank",
    name: "SecureBank",
    kind: "Demo banking app, not a real bank",
    summary:
      "A demo bank, not a real one, with two-factor login, money transfers and an admin dashboard.",
    description:
      "How I built SecureBank, a demo banking app with two-factor login, safe transfers and an admin dashboard.",
    image: securebank,
    imageAlt: "SecureBank dashboard with a bank card, a spending chart and recent transfers.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Docker"],
    live: "https://securebank-web-qvwd.onrender.com",
    code: "https://github.com/ranatalhamajid1/secure-banking-lab",
  },
  {
    slug: "driver-route-planner",
    name: "Driver Route Planner",
    kind: "Built for a technical assessment",
    summary:
      "Plans a truck trip and the driver's legal hours, then fills in the daily log. Built for a technical assessment.",
    description:
      "How I built a truck route planner that works out driver hours and fills in daily logs, for a technical assessment.",
    image: routePlanner,
    imageAlt:
      "Route planner dashboard for a trip from Chicago to Los Angeles with distance, drive time and driver hours.",
    stack: ["React", "Django"],
    live: "https://spotter-ai-route-planner.vercel.app",
  },
  {
    slug: "spectraops",
    name: "SpectraOps",
    kind: "Practice project",
    summary: "A practice project: a cybersecurity company website with an admin panel behind it.",
    description:
      "How I built SpectraOps, a practice cybersecurity website with security tools and an admin panel.",
    image: spectraops,
    imageAlt: "SpectraOps home page with a large headline about security partners.",
    stack: ["React", "TypeScript", "Node.js", "Express", "SQLite"],
    live: "https://spectraops-website-sj5t.onrender.com",
  },
];

export const moreWork = [
  {
    name: "Docly",
    summary: "A shared document editor, built as a take-home assignment.",
    href: "https://docly-sable.vercel.app",
  },
  {
    name: "NexaGrowth",
    summary: "The website of my own agency.",
    href: "https://nexagrowth.xyz",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
