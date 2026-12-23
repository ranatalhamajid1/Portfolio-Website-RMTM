import type { StaticImageData } from "next/image";
import unimate from "@/assets/work/unimate-overview.webp";
import securebank from "@/assets/work/securebank-dashboard.webp";
import docly from "@/assets/work/docly-documents.webp";
import garageflow from "@/assets/work/garageflow-overview.webp";
import heararound from "@/assets/work/heararound-concept.webp";
import spectraops from "@/assets/work/spectraops-home.webp";

export type Project = {
  slug: string;
  name: string;
  /** What kind of project it is, stated plainly. */
  kind: string;
  summary: string;
  description: string;
  /** What I did on it. */
  part: string;
  image: StaticImageData;
  imageAlt: string;
  /** Background behind its screenshots, for light and dark. */
  tone: string;
  stack: string[];
  /** What sits on each layer, taken from the code. */
  layers: { interface: string; logic: string; security: string; data: string };
  live?: string;
  code?: string;
  /** Shown when there is no working live version. */
  liveNote?: string;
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
    part: "Everything: design, front end, server and database.",
    image: unimate,
    imageAlt:
      "UniMate overview page with GPA, attendance, an assignment due today and the day's classes.",
    tone: "light-dark(#dcdcf6, #1d1c3a)",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Google Gemini"],
    layers: {
      interface: "Overview, weekly timetable, grades, attendance and spending in one layout.",
      logic: "Finds clashing classes, works out GPA and shows how many classes can still be missed.",
      security: "Every query is tied to the logged-in student. The assistant has a request limit.",
      data: "PostgreSQL through Prisma, with one owner for every record.",
    },
    live: "https://web-gamma-ten-40.vercel.app",
    code: "https://github.com/ranatalhamajid1/unimate",
  },
  {
    slug: "securebank",
    name: "SecureBank",
    kind: "Demo banking app, not a real bank",
    summary:
      "A demo bank, not a real one, with two-factor login, money transfers and an admin dashboard.",
    description:
      "How I built SecureBank, a demo banking app with two-factor login, safe transfers and an admin dashboard.",
    part: "Everything: design, front end, server and database.",
    image: securebank,
    imageAlt: "SecureBank dashboard with a bank card, a spending chart and recent transfers.",
    tone: "light-dark(#bccbe8, #2b3a5e)",
    stack: ["React", "Node.js", "Express", "MongoDB", "Docker"],
    layers: {
      interface: "Dashboard, transfer history, virtual cards and a separate admin view.",
      logic: "Each transfer carries its own ID, so the same request never moves money twice.",
      security: "Short login passes, an optional authenticator app and a PIN for every transfer.",
      data: "MongoDB transactions: both sides of a transfer are saved, or neither is.",
    },
    live: "https://securebank-web-qvwd.onrender.com",
    code: "https://github.com/ranatalhamajid1/secure-banking-lab",
  },
  {
    slug: "heararound",
    name: "HearAround",
    kind: "Final year project, in development",
    summary:
      "An Android app that listens for important sounds and tells deaf and hard-of-hearing people about them.",
    description:
      "HearAround, my final year project: an Android app that turns important sounds into alerts for deaf people.",
    part: "I lead the Android app, the on-phone sound model, privacy and testing, in a team of three.",
    image: heararound,
    imageAlt:
      "Drawing of two phone screens: a list of sounds to listen for, and a full-screen alert that says doorbell.",
    tone: "light-dark(#0e2f29, #0e2f29)",
    stack: ["Kotlin", "Jetpack Compose", "TensorFlow Lite", "YAMNet"],
    layers: {
      interface: "One sound, one screen: a huge name and a vibration of its own.",
      logic: "Several guesses must agree before the phone alerts you.",
      security: "Sound is checked on the phone and thrown away. It is never uploaded.",
      data: "Only a text list of past alerts, kept on the phone.",
    },
    liveNote:
      "The app is still being built. The picture is a drawing of the plan, not a screenshot.",
  },
  {
    slug: "garageflow",
    name: "GarageFlow",
    kind: "Workshop management app, shown with demo data",
    summary:
      "Runs a car and motorcycle workshop: bookings, job cards, spare parts, invoices and payments in rupees.",
    description:
      "How I built GarageFlow, an app that runs a repair workshop: bookings, job cards, spare parts and invoices.",
    part: "Everything: design, front end, server and database.",
    image: garageflow,
    imageAlt:
      "GarageFlow overview with today's bookings, vehicles in repair, payments and low-stock warnings.",
    tone: "light-dark(#f3d9c8, #3a2118)",
    stack: ["React", "TypeScript", "Express", "SQLite"],
    layers: {
      interface: "Staff screens, a public booking page and printable job cards, in English and Urdu.",
      logic: "Stops two bookings for one mechanic at the same time. Moves a job through seven stages.",
      security: "Four staff roles with different rights. Customers approve quotes by a private link that expires.",
      data: "SQLite with prices in whole paisa, and stock that cannot go below zero.",
    },
    code: "https://github.com/ranatalhamajid1/garageflow-al-wahab",
    liveNote: "There is no public live version yet. The pictures show made-up demo records.",
  },
  {
    slug: "docly",
    name: "Docly",
    kind: "Take-home assignment",
    summary:
      "A small shared document editor. Write, import a file, and share it with someone by email.",
    description:
      "How I built Docly, a shared document editor with autosave, file import and sharing, as a take-home assignment.",
    part: "Everything: design, front end, server and database.",
    image: docly,
    imageAlt: "Docly start page with five documents and buttons to import a file or start a new one.",
    tone: "light-dark(#d9d6fa, #232050)",
    stack: ["React", "TipTap", "Node.js", "Express", "SQLite"],
    layers: {
      interface: "Your documents, the ones shared with you, and an editor that saves itself.",
      logic: "Turns text and markdown files into documents, and refuses files it cannot read.",
      security: "The server checks on every request who may open, edit or delete a document.",
      data: "SQLite. The same person cannot be added to a document twice.",
    },
    code: "https://github.com/ranatalhamajid1/docly",
    liveNote: "The online demo is switched off. These screenshots come from the app running locally.",
  },
  {
    slug: "spectraops",
    name: "SpectraOps",
    kind: "Practice project",
    summary: "A practice project: a cybersecurity company website with an admin panel behind it.",
    description:
      "How I built SpectraOps, a practice cybersecurity website with security tools and an admin panel.",
    part: "My own practice project: the public site and the admin panel.",
    image: spectraops,
    imageAlt: "SpectraOps home page with a large headline about security partners.",
    tone: "light-dark(#e3f0a6, #2c3311)",
    stack: ["React", "TypeScript", "Node.js", "Express", "SQLite"],
    layers: {
      interface: "A public site with service pages, a blog and a page of small security tools.",
      logic: "Enquiries, job applications and orders go from the site into the admin panel.",
      security: "Admin login with an optional second step, and a limit on repeated attempts.",
      data: "SQLite: one file next to the app, simple to run and back up.",
    },
    live: "https://spectraops-website-sj5t.onrender.com",
  },
];

export const moreWork = [
  {
    name: "NexaGrowth",
    summary: "The website of my own agency.",
    href: "https://nexagrowth.xyz",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
