export type Post = {
  slug: string;
  title: string;
  description: string;
  /** Year and month, for example 2026-04. */
  date: string;
};

// Newest first.
export const posts: Post[] = [
  {
    slug: "how-hackers-think",
    title: "How Hackers Actually Think",
    description:
      "Understanding the hacker mindset: it's not about the tools, it's about the way of thinking.",
    date: "2026-04",
  },
  {
    slug: "password-already-broken",
    title: "Your Password is Already Broken",
    description: "Why most passwords fail and what you can do to protect yourself online.",
    date: "2026-04",
  },
  {
    slug: "beginner-hacker-tools",
    title: "Top Tools Every Beginner Hacker Needs",
    description: "A short ethical hacking toolkit for beginners, with the tools that matter most.",
    date: "2026-03",
  },
  {
    slug: "dev-to-cybersecurity",
    title: "From Web Developer to Cybersecurity: My Journey",
    description: "How breaking my own login form led me from web development into security.",
    date: "2026-03",
  },
  {
    slug: "ai-in-cybersecurity",
    title: "AI in Cybersecurity: Threat or Opportunity?",
    description: "AI is changing cybersecurity. Is it making us safer, or arming attackers?",
    date: "2026-02",
  },
  {
    slug: "devsecops-simplified",
    title: "DevSecOps Simplified",
    description:
      "DevSecOps doesn't have to be complicated. Here's how to build security into your pipeline.",
    date: "2026-02",
  },
  {
    slug: "how-websites-get-hacked",
    title: "How Websites Get Hacked",
    description: "Four typical ways websites get hacked, and the simple fixes that stop them.",
    date: "2026-01",
  },
  {
    slug: "why-devs-ignore-security",
    title: "Why Developers Ignore Security",
    description:
      "It's not laziness, it's a system problem. Why developers skip security, and how to fix it.",
    date: "2026-01",
  },
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
  new Date(`${date}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
