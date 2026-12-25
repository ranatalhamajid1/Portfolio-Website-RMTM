import type { StaticImageData } from "next/image";
import unimate from "@/assets/work/unimate-timetable.webp";
import securebank from "@/assets/work/securebank-home.webp";
import docly from "@/assets/work/docly-home.webp";
import garageflow from "@/assets/work/garageflow-workshop.webp";
import securityHub from "@/assets/work/security-hub-home.webp";
import heararound from "@/assets/work/heararound-home.webp";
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
      "UniMate weekly timetable, with every course in its own colour from Monday to Friday.",
    tone: "light-dark(#dcdcf6, #1d1c3a)",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Google Gemini"],
    layers: {
      interface: "Today, timetable, grades, attendance and spending. A course keeps its colour everywhere.",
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
    kind: "Demo bank with play money",
    summary:
      "A demo bank you are welcome to attack. Try to break in from the front page and watch the server refuse.",
    description:
      "How I built SecureBank, a demo bank with play money, safe transfers and a front page you can attack.",
    part: "Everything: design, front end, server and database.",
    image: securebank,
    imageAlt:
      "SecureBank front page: a demo bank you are welcome to attack, with four attacks to try and a banknote pattern.",
    tone: "light-dark(#bcd9d3, #1c4a4f)",
    stack: ["React", "Node.js", "Express", "MongoDB", "Motion"],
    layers: {
      interface: "Account, activity, virtual cards and an admin view, drawn like a banknote.",
      logic: "Each transfer carries its own ID, so the same request never moves money twice.",
      security: "Short login passes, an optional authenticator app and a PIN for every transfer.",
      data: "MongoDB transactions: both sides of a transfer are saved, or neither is.",
    },
    live: "https://securebank-web-qvwd.onrender.com",
    code: "https://github.com/ranatalhamajid1/secure-banking-lab",
  },
  {
    slug: "security-hub",
    name: "Security Hub",
    kind: "Security scanner for code",
    summary:
      "Puts a public code repo through an airport X-ray and marks leaked keys, risky packages and unsafe code.",
    description:
      "How I built Security Hub, a scanner that finds leaked keys, risky packages and unsafe code in a public repo.",
    part: "Everything: design, front end, server and the scanner.",
    image: securityHub,
    imageAlt:
      "Security Hub front page: a repo drawn as a suitcase in an airport X-ray, next to a box for a repo address.",
    tone: "light-dark(#cdd8f4, #23315f)",
    stack: ["React", "TypeScript", "Node.js", "Express", "SQLite"],
    layers: {
      interface: "A suitcase drawn from the repo's own files, with a red frame round each problem.",
      logic: "Looks for keys, known holes in packages, unsafe code and weak build pipelines.",
      security: "Code is read in memory and never run. Keys are masked before a result is saved.",
      data: "SQLite. Each scan belongs to one person, and a new scan shows what changed.",
    },
    live: "https://security-hub-tqy6.onrender.com",
    code: "https://github.com/ranatalhamajid1/ai-devsecops-security-hub",
  },
  {
    slug: "heararound",
    name: "HearAround",
    kind: "Final year project, in development",
    summary:
      "An Android app that listens for 11 important sounds and shows them to deaf and hard-of-hearing people.",
    description:
      "HearAround, my final year project: an Android app that turns important sounds into alerts for deaf people.",
    part: "I lead the Android listening service, privacy and testing, in a team of three.",
    image: heararound,
    imageAlt:
      "Three HearAround screens: the app listening, a full-screen doorbell alert, and the list of sounds with a switch for each.",
    tone: "light-dark(#17122b, #17122b)",
    stack: ["Kotlin", "Jetpack Compose", "TensorFlow Lite", "YAMNet"],
    layers: {
      interface: "One sound, one screen: its name in English and Urdu, and a vibration that shows how urgent it is.",
      logic: "Several guesses must agree before the phone alerts you.",
      security: "Sound is checked on the phone and thrown away. The app has no internet permission.",
      data: "Only a text list of past alerts, kept on the phone.",
    },
    liveNote:
      "The app is still being built and is not on the Play Store. The screens are from the app, with sample alerts.",
  },
  {
    slug: "garageflow",
    name: "GarageFlow",
    kind: "Workshop app, shown with sample data",
    summary:
      "Runs a car and motorcycle workshop: bookings, job cards, spare parts, invoices and payments in rupees.",
    description:
      "How I built GarageFlow, an app that runs a repair workshop: bookings, job cards, spare parts and invoices.",
    part: "Everything: design, front end, server and database.",
    image: garageflow,
    imageAlt:
      "Customer page of GarageFlow: pick what your car is doing and a drawn four-cylinder engine shows the fault.",
    tone: "light-dark(#c6d7ef, #143b78)",
    stack: ["React", "TypeScript", "Express", "SQLite"],
    layers: {
      interface: "A customer page with a working engine drawing, and staff screens in English and Urdu.",
      logic: "Stops two bookings for one mechanic at the same time. Moves a job through seven stages.",
      security: "Four staff roles with different rights. Customers approve quotes by a private link that expires.",
      data: "SQLite with prices in whole paisa, and stock that cannot go below zero.",
    },
    live: "https://al-wahab-workshop.onrender.com/workshop",
    code: "https://github.com/ranatalhamajid1/garageflow-al-wahab",
    liveNote:
      "The live version is a preview with made-up records. Bookings made there do not reach the workshop.",
  },
  {
    slug: "docly",
    name: "Docly",
    kind: "Shared writing app",
    summary:
      "Write on the same page as someone else, each in your own colour. Then replay it to see who wrote what.",
    description:
      "How I built Docly, where people write on one page together and can replay how it was written.",
    part: "Everything: design, front end, server and database.",
    image: docly,
    imageAlt:
      "Docly front page: the words two people can write on the same page, being corrected by a red and blue pencil.",
    tone: "light-dark(#f4c3b8, #54303b)",
    stack: ["React", "Tiptap", "Yjs", "Node.js", "Express", "SQLite"],
    layers: {
      interface: "One page, a colour for each writer, and a slider that plays the writing back.",
      logic: "Changes from two people are merged, even when one of them was offline.",
      security: "The server checks every change. Someone who may only read cannot edit.",
      data: "SQLite. Every change is kept with its writer and its time.",
    },
    live: "https://docly-sable.vercel.app",
    code: "https://github.com/ranatalhamajid1/docly",
  },
  {
    slug: "spectraops",
    name: "SpectraOps",
    kind: "Practice project",
    summary:
      "A security company website drawn as a lock. Enter a domain and 15 real checks show which pins are missing.",
    description:
      "How I built SpectraOps, a practice security website that checks your own site and shows what is missing.",
    part: "My own practice project: the public site, the tools and the staff area.",
    image: spectraops,
    imageAlt:
      "SpectraOps front page: your website is a lock, are its pins missing, above a row of lock pins.",
    tone: "light-dark(#f6d58c, #40310f)",
    stack: ["React", "TypeScript", "Node.js", "Express", "SQLite"],
    layers: {
      interface: "A lock cut open that you can pick, 20 small tools and a staff area.",
      logic: "15 checks on a domain, from its certificate to its email protection.",
      security: "The tools refuse private and local addresses. Staff can turn on two-step sign-in.",
      data: "SQLite for enquiries, orders and articles. What you type into a tool is not stored.",
    },
    live: "https://spectraops-website-sj5t.onrender.com",
    code: "https://github.com/ranatalhamajid1/Spectraops-website",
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
