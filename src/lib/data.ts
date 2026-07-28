export const profile = {
  name: "Rana Muhammad Talha Majid",
  shortName: "RMTM",
  initials: "RM",
  title: "MERN Stack Developer & AI Video Editor",
  subtitle: "Full Stack Engineer & Creative Media Specialist",
  tagline:
    "Building robust MERN stack applications and producing high-impact, AI-enhanced commercial video content.",
  location: "Pakistan",
  email: "talhamajid404@gmail.com",
  whatsapp: "https://wa.me/923068888847",
  github: "https://github.com/ranatalhamajid1",
  githubUsername: "ranatalhamajid1",
  linkedin:
    "https://www.linkedin.com/in/rana-muhammad-talha-majid-25233228b/",
  photo: "/Assets/talha g.jpg",
  status: [
    "Available for Freelance",
    "Open to Full-Time Opportunities",
    "Open to International Remote Roles",
  ],
  about:
    "I'm Rana Muhammad Talha Majid — a Computer Science student at UET Taxila, MERN Full Stack Developer, and AI Video Editor. Over the past three years, I've built secure web applications, shipped freelance projects, and developed advanced AI video workflows at StreamEdge Digital using Runway ML, ElevenLabs, and Adobe Premiere Pro. I bridge the gap between engineering robust software and crafting premium digital media.",
};

export type Project = {
  slug: string;
  name: string;
  role: string;
  tier: "featured" | "more";
  description: string;
  tech: string[];
  repo?: string;
  live?: string;
  image?: string;
  video?: string;
  category?: "web" | "video";
};

// tier "featured" -> full case-study cards in the dark Projects showcase.
// tier "more" -> smaller "more builds" row: real, but lighter/earlier work.
export const projects: Project[] = [
  {
    slug: "spotter-ai-route-planner",
    name: "Spotter AI Route Planner",
    role: "Full Stack Developer",
    tier: "featured",
    description:
      "An enterprise-grade logistics platform that helps dispatchers and drivers manage routes, vehicles, trailers and driver logs efficiently — built around modern UI/UX, secure backend APIs and real-time operational workflows for logistics companies.",
    tech: ["Django", "DRF", "React", "Vite", "Tailwind", "PostgreSQL", "React Query", "Leaflet"],
    live: "https://spotter-ai-route-planner.vercel.app/",
    image: "/Assets/Web Portfolio/spotter ai.png",
  },
  {
    slug: "spectraops",
    name: "SpectraOps",
    role: "Full Stack + Security Developer",
    tier: "featured",
    description:
      "A full-stack cybersecurity operations platform with a real-time threat monitoring dashboard, vulnerability scanning interface and security analytics — session-based auth, RBAC, CSRF protection and input sanitization throughout.",
    tech: ["PHP", "MySQL", "JavaScript", "REST API", "RBAC"],
    repo: "https://github.com/ranatalhamajid1/Spectraops-website",
    live: "https://spectraops-website.onrender.com/",
    image: "/Assets/Web Portfolio/spectraops.png",
  },
  {
    slug: "secure-banking-lab",
    name: "Secure Banking Lab",
    role: "Full Stack Developer",
    tier: "featured",
    description:
      "A full-stack MERN banking application with JWT + refresh tokens, two-factor auth (TOTP), virtual & physical card management and secure transfers — role-based dashboards for admins and customers.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "Docker", "Tailwind"],
    repo: "https://github.com/ranatalhamajid1/secure-banking-lab",
    live: "https://secure-banking-lab.onrender.com/",
    image: "/Assets/Web Portfolio/securebank.png",
  },
  {
    slug: "university-management-system",
    name: "University Management System",
    role: "Full Stack Developer",
    tier: "featured",
    description:
      "A multi-role university portal with role-based access control across Admin, Faculty and Student — course management, grade tracking and attendance, on a normalized PHP/MySQL schema.",
    tech: ["PHP", "MySQL", "RBAC", "Sessions"],
    live: "https://ranatalhamajid1.github.io/University-management-system/",
    image: "/Assets/Web Portfolio/UMS Improve (full stack).png",
  },
  {
    slug: "cyberquiz",
    name: "CyberQuiz Platform",
    role: "Frontend Developer",
    tier: "featured",
    description:
      "An interactive security-awareness quiz platform with timed challenges and a curated question bank covering the OWASP Top 10, network security and cryptography — built to make security education accessible.",
    tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
    live: "https://ranatalhamajid1.github.io/quiz-app/",
    image: "/Assets/Web Portfolio/Quiz app.png",
  },
  {
    slug: "nexagrowth",
    name: "NexaGrowth Agency Website",
    role: "Founder & Lead Developer",
    tier: "featured",
    description:
      "A client-facing agency landing page built from scratch — semantic HTML5, CSS Grid/Flexbox and vanilla JS, SEO-optimized to a 90+ Lighthouse performance score, with DNS and hosting handled end to end.",
    tech: ["HTML5", "CSS3", "JavaScript", "SEO", "Analytics"],
    live: "https://nexagrowth.xyz",
    image: "/Assets/Web Portfolio/nexagrowth.png",
  },
  {
    slug: "ai-devsecops-security-hub",
    name: "AI DevSecOps Security Hub",
    role: "Full Stack + Security Developer",
    tier: "featured",
    description:
      "An AI-powered DevSecOps dashboard that automates security workflows and vulnerability management, pairing security-scanning concepts with AI assistance to improve developer productivity and application security.",
    tech: ["React", "Node.js", "AI APIs", "Docker", "GitHub Actions", "OWASP"],
    image: "/Assets/Web Portfolio/AiDevSecops.png",
  },
  {
    slug: "collaborative-document-editor",
    name: "Collaborative Document Editor",
    role: "Frontend Developer",
    tier: "more",
    description:
      "A collaborative document editor inspired by Google Docs, with a modern editor interface, authentication and an AI-assisted writing experience.",
    tech: ["React", "TipTap", "Tailwind", "Express", "SQLite"],
  },
  {
    slug: "shopify-store-development",
    name: "Shopify Store Development",
    role: "Frontend Shopify Developer · Capxa",
    tier: "more",
    description:
      "Custom Shopify storefronts built with Liquid and modern frontend tooling — responsive layouts, theme customization and performance tuning.",
    tech: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
  },
  {
    slug: "taskr",
    name: "Task Manager App (taskr)",
    role: "Frontend Developer",
    tier: "more",
    description:
      "A task management app with CRUD operations, priority levels and due-date tracking — currently in development.",
    tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
    repo: "https://github.com/ranatalhamajid1/taskr",
  },
  {
    slug: "to-do-list-app",
    name: "To-Do List App",
    role: "Frontend Developer",
    tier: "more",
    description:
      "A clean, minimal to-do list app — add, complete and delete, with a polished UI and smooth animations.",
    tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage"],
    repo: "https://github.com/ranatalhamajid1/to-do-list-app",
    live: "https://ranatalhamajid1.github.io/to-do-list-app/",
  },
  {
    slug: "commercial-brand-reel",
    name: "Commercial Brand Reel",
    role: "Lead Video Editor",
    tier: "featured",
    description: "A high-energy promotional brand reel edited for a digital agency. Features fast pacing, custom motion graphics, sound design, and professional color grading.",
    tech: ["Premiere Pro", "After Effects", "Sound Design", "Color Grading"],
    video: "/Assets/Clients video/VID-20251125-WA0083.mp4",
    live: "https://drive.google.com/drive/folders/1-iXu8c_Hwk9-9nOsQpRPMkc4kaHZcjEz?usp=drive_link&pli=1",
    category: "video",
  },
  {
    slug: "ai-cinematic-storytelling",
    name: "AI-Enhanced Cinematic Story",
    role: "AI Video Creator & Editor",
    tier: "featured",
    description: "A short cinematic storytelling video combining AI-generated visual elements from Runway Gen-2, voiceovers from ElevenLabs, and seamless transitions.",
    tech: ["Runway ML", "ElevenLabs", "Premiere Pro", "Midjourney"],
    video: "/Assets/Clients video/VID-20251125-WA0084.mp4",
    live: "https://drive.google.com/drive/folders/1-iXu8c_Hwk9-9nOsQpRPMkc4kaHZcjEz?usp=drive_link&pli=1",
    category: "video",
  },
  {
    slug: "talking-head-short",
    name: "Talking Head YouTube Short",
    role: "Short-Form Video Editor",
    tier: "featured",
    description: "Dynamic short-form video edit featuring engaging custom captions, zoom effects, sound effects, and B-roll integration to maximize viewer retention.",
    tech: ["Premiere Pro", "CapCut", "Motion Graphics", "Shorts"],
    video: "/Assets/Clients video/output_progressive_19259fde-bf55-4f7d-a23b-3a5b67c50844.mp4",
    live: "https://drive.google.com/drive/folders/1-iXu8c_Hwk9-9nOsQpRPMkc4kaHZcjEz?usp=drive_link&pli=1",
    category: "video",
  },
  {
    slug: "product-ad-promo",
    name: "Product Advertisement Promo",
    role: "Motion Designer & Editor",
    tier: "featured",
    description: "Modern commercial promo edited for a startup, utilizing clean product showcases, custom titles, and kinetic typography.",
    tech: ["After Effects", "Premiere Pro", "Typography", "Ad Editing"],
    video: "/Assets/Clients video/output_progressive_2cbffc3f-f5db-4caa-8a53-3ab47c47cfa3.mp4",
    live: "https://drive.google.com/drive/folders/1-iXu8c_Hwk9-9nOsQpRPMkc4kaHZcjEz?usp=drive_link&pli=1",
    category: "video",
  },
  {
    slug: "explainer-tutorial-video",
    name: "Interactive Explainer Video",
    role: "Video Editor & Producer",
    tier: "featured",
    description: "Informative explainer video combining screen recordings, overlay animations, and voice narration for step-by-step tutorial content.",
    tech: ["Premiere Pro", "After Effects", "Explainer", "Voice Mixing"],
    video: "/Assets/Clients video/output_progressive_9c53d353-044d-45bd-9fe5-a2edfbebd6c3.mp4",
    live: "https://drive.google.com/drive/folders/1-iXu8c_Hwk9-9nOsQpRPMkc4kaHZcjEz?usp=drive_link&pli=1",
    category: "video",
  },
  {
    slug: "client-event-promo",
    name: "Corporate Client Event Promo",
    role: "Event Video Editor",
    tier: "featured",
    description: "Extensive promotional video edited for a major corporate client event, incorporating multi-camera footage, smooth audio mixing, and speaker highlights.",
    tech: ["Premiere Pro", "Audition", "Multi-cam", "Color Correction"],
    video: "/Assets/Clients video/1228 (1)(3).mp4",
    live: "https://drive.google.com/drive/folders/1-iXu8c_Hwk9-9nOsQpRPMkc4kaHZcjEz?usp=drive_link&pli=1",
    category: "video",
  },
];

export type JourneyItem = {
  year: string;
  title: string;
  summary: string;
  detail: string;
  tag: string;
};

export const journey: JourneyItem[] = [
  {
    year: "2023",
    title: "Year 1 — CS degree begins, first real clients",
    summary:
      "Enrolled in BS Computer Science at UET Taxila and landed the first independent freelance web projects in the same year.",
    detail:
      "Two things started simultaneously: formal CS coursework at UET Taxila, and real client work as a freelance full stack developer — handling requirements, UI/UX, backend APIs, database design and deployment end to end. This is where the three-year journey began.",
    tag: "@uet · year 1",
  },
  {
    year: "2024",
    title: "Year 2 — First team environment at Capxa",
    summary:
      "Joined Capxa as a Web Development & Operations Intern, building and customizing Shopify storefronts inside a real team.",
    detail:
      "Worked across responsive UI implementation, cross-browser testing and performance optimization on Shopify storefronts — first exposure to professional workflows, deployment pipelines and working inside someone else's codebase. Freelance clients kept growing on the side.",
    tag: "@capxa · year 2",
  },
  {
    year: "2025",
    title: "Year 3 — Web Development, AI media & shipped products",
    summary:
      "Worked as a Developer and AI Video Editor at StreamEdge Digital, while shipping major full-stack projects.",
    detail:
      "Developed client web applications and created AI-enhanced video workflows using Runway ML, ElevenLabs, and Adobe Premiere Pro at StreamEdge Digital. Simultaneously built and shipped SpectraOps, Secure Banking Lab and the AI DevSecOps Hub, merging full stack engineering and creative media.",
    tag: "@streamedge · year 3",
  },
  {
    year: "2026",
    title: "Now — Founding NexaGrowth & going deeper",
    summary:
      "Started NexaGrowth as founder and lead developer, continuing to build ambitious, security-focused full stack projects.",
    detail:
      "Still in the CS program at UET Taxila, still freelancing, now also running NexaGrowth end to end — client sites, SEO, hosting and DNS — while going deeper on DevSecOps and application security. Three years in; every project adds a new layer.",
    tag: "@nexagrowth · now",
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Founder & Lead Developer",
    org: "NexaGrowth — Digital Agency",
    period: "2026 — Present",
    description:
      "Built and deployed the agency website from scratch with semantic HTML, CSS Grid and vanilla JavaScript, reaching a 90+ Lighthouse score. Manage DNS, hosting, SSL and client landing pages with analytics integration.",
    tags: ["HTML5", "CSS3", "JavaScript", "SEO"],
  },
  {
    role: "Freelance Full Stack Developer",
    org: "Independent · Remote",
    period: "2023 — Present",
    description:
      "Delivered 15+ client websites spanning e-commerce, portfolios and business landing pages — full project lifecycle from requirements to post-launch maintenance, with PHP/MySQL APIs and responsive, SEO-conscious frontends.",
    tags: ["PHP", "MySQL", "REST APIs", "SEO"],
  },
  {
    role: "Web Developer & AI Video Editor",
    org: "StreamEdge Digital & Professional Crew",
    period: "May 2025 — Jan 2026",
    description:
      "Developed client web applications and managed backend APIs while producing AI-enhanced commercial video content. Built automated media pipelines utilizing Runway ML, ElevenLabs, Google AI Studio, and Adobe Premiere Pro.",
    tags: ["React", "Node.js", "Runway ML", "ElevenLabs", "Premiere Pro"],
  },
  {
    role: "Web Development & Operations Intern",
    org: "Capxa",
    period: "2024",
    description:
      "Built responsive Shopify storefronts and custom UI components, contributed to cross-browser testing, performance optimization and production deployment workflows.",
    tags: ["Shopify", "Liquid", "JavaScript"],
  },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Django", "REST APIs"],
  },
  {
    category: "Database",
    items: ["MongoDB", "SQLite", "PostgreSQL"],
  },
  {
    category: "Security",
    items: ["DevSecOps", "OWASP", "JWT", "Application Security", "TryHackMe"],
  },
  {
    category: "AI",
    items: ["OpenAI", "Gemini", "Claude", "Cursor AI"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Docker", "Postman", "VS Code"],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  image?: string;
};

export const certifications: Certification[] = [
  {
    name: "Google Cybersecurity Professional Certificate",
    issuer: "Google · Coursera",
    image: "/Assets/Foundations of Cybersecurity.png",
  },
  {
    name: "Play It Safe: Manage Security Risks",
    issuer: "Google · Coursera",
    image: "/Assets/Play It Safe Manage Security Risks.png",
  },
  {
    name: "IBM Full Stack Software Developer",
    issuer: "IBM · Coursera",
    image: "/Assets/ISE.png",
  },
  {
    name: "eHunar AI/ML Certificate",
    issuer: "eHunar",
    image: "/Assets/AI-ML.jpg",
  },
  {
    name: "TryHackMe — Top Learner (200+ rooms)",
    issuer: "TryHackMe",
  },
  {
    name: "CompTIA PenTest+ Track",
    issuer: "CompTIA · in progress",
  },
];

export type LeadershipItem = {
  role: string;
  org: string;
  description: string;
  tags: string[];
  image?: string;
};

export const leadership: LeadershipItem[] = [
  {
    role: "Operations Head & Director of Photography",
    org: "UET Media Club",
    description:
      "Led media operations at UET Taxila — coordinated event coverage, managed photography and creative production for university activities, overseeing a team of student creators across events and digital content.",
    tags: ["Leadership", "Photography", "Operations", "Video Editing"],
    image: "/Assets/umc op head.png",
  },
  {
    role: "Finance Secretary",
    org: "Wall of Hope — Taxila Chapter",
    description:
      "Managed budgeting and coordinated fundraising activities focused on community support and welfare initiatives across the Taxila chapter.",
    tags: ["Finance", "Teamwork", "Coordination"],
  },
  {
    role: "Member",
    org: "Quaid-e-Azam Debating Society",
    description:
      "Participated in communication-focused activities, debates, and discussions to strengthen public speaking and critical thinking.",
    tags: ["Communication", "Public Speaking"],
  },
  {
    role: "Member",
    org: "CompTech Society",
    description:
      "Participated in technology-focused collaborative activities and technical learning events alongside fellow CS students.",
    tags: ["Technology", "Collaboration"],
  },
];


export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Blog", href: "#blog" },
  { label: "Skills", href: "#skills" },
  { label: "Proof", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  href: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-in-cybersecurity",
    title: "AI in Cybersecurity: Threat or Opportunity?",
    excerpt:
      "AI is transforming cybersecurity — but is it making us safer or arming attackers? An honest look at both sides of the arms race.",
    category: "AI",
    date: "February 2026",
    image: "/blog/images/ai-cybersecurity.png",
    href: "/blog/ai-in-cybersecurity.html",
  },
  {
    slug: "beginner-hacker-tools",
    title: "Top Tools Every Beginner Hacker Should Know",
    excerpt:
      "From Nmap to Burp Suite — the essential toolkit for anyone starting out in ethical hacking and penetration testing.",
    category: "Security",
    date: "January 2026",
    image: "/blog/images/hacker-tools.png",
    href: "/blog/beginner-hacker-tools.html",
  },
  {
    slug: "dev-to-cybersecurity",
    title: "From Dev to Cybersecurity: My Path",
    excerpt:
      "How a Computer Science degree and freelance development career led me into the world of application security and DevSecOps.",
    category: "Career",
    date: "December 2025",
    image: "/blog/images/dev-to-cyber.png",
    href: "/blog/dev-to-cybersecurity.html",
  },
  {
    slug: "devsecops-simplified",
    title: "DevSecOps Simplified for Developers",
    excerpt:
      "Security doesn't have to slow you down. A practical introduction to integrating security into your development workflow from day one.",
    category: "DevSecOps",
    date: "November 2025",
    image: "/blog/images/devsecops.png",
    href: "/blog/devsecops-simplified.html",
  },
  {
    slug: "how-hackers-think",
    title: "How Hackers Think: The Attacker Mindset",
    excerpt:
      "Understanding how attackers approach a target is the single most effective way to build better defenses. Here's the mindset shift.",
    category: "Security",
    date: "October 2025",
    image: "/blog/images/hackers-think.png",
    href: "/blog/how-hackers-think.html",
  },
  {
    slug: "how-websites-get-hacked",
    title: "How Websites Actually Get Hacked",
    excerpt:
      "SQL injection, XSS, broken auth — real attack patterns explained without the jargon, with practical tips to stop them.",
    category: "Security",
    date: "September 2025",
    image: "/blog/images/websites-hacked.png",
    href: "/blog/how-websites-get-hacked.html",
  },
  {
    slug: "password-already-broken",
    title: "Your Password Strategy Is Already Broken",
    excerpt:
      "Why most password advice is outdated, what credential stuffing means for your users, and how to build authentication that actually works.",
    category: "Security",
    date: "August 2025",
    image: "/blog/images/password-broken.png",
    href: "/blog/password-already-broken.html",
  },
  {
    slug: "why-devs-ignore-security",
    title: "Why Developers Ignore Security (And How to Fix It)",
    excerpt:
      "Security feels like someone else's problem until it isn't. Breaking down the cultural and workflow reasons security gets skipped.",
    category: "DevSecOps",
    date: "July 2025",
    image: "/blog/images/devs-ignore-security.png",
    href: "/blog/why-devs-ignore-security.html",
  },
];
