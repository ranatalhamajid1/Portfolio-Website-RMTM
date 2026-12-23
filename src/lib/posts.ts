export type Post = {
  slug: string;
  title: string;
  description: string;
  /** Year and month, for example 2026-04. */
  date: string;
  /** Two posts on the same subject. */
  related: [string, string];
};

// Newest first.
export const posts: Post[] = [
  {
    slug: "how-hackers-think",
    title: "How Hackers Actually Think",
    description:
      "Understanding the hacker mindset: it's not about the tools, it's about the way of thinking.",
    date: "2026-04",
    related: ["beginner-hacker-tools", "how-websites-get-hacked"],
  },
  {
    slug: "password-already-broken",
    title: "Your Password is Already Broken",
    description: "Why most passwords fail and what you can do to protect yourself online.",
    date: "2026-04",
    related: ["how-websites-get-hacked", "how-hackers-think"],
  },
  {
    slug: "beginner-hacker-tools",
    title: "Top Tools Every Beginner Hacker Needs",
    description: "A short ethical hacking toolkit for beginners, with the tools that matter most.",
    date: "2026-03",
    related: ["how-hackers-think", "dev-to-cybersecurity"],
  },
  {
    slug: "dev-to-cybersecurity",
    title: "From Web Developer to Cybersecurity: My Journey",
    description: "How breaking my own login form led me from web development into security.",
    date: "2026-03",
    related: ["why-devs-ignore-security", "beginner-hacker-tools"],
  },
  {
    slug: "ai-in-cybersecurity",
    title: "AI in Cybersecurity: Threat or Opportunity?",
    description: "AI is changing cybersecurity. Is it making us safer, or arming attackers?",
    date: "2026-02",
    related: ["how-hackers-think", "password-already-broken"],
  },
  {
    slug: "devsecops-simplified",
    title: "DevSecOps Simplified",
    description:
      "DevSecOps doesn't have to be complicated. Here's how to build security into your pipeline.",
    date: "2026-02",
    related: ["why-devs-ignore-security", "how-websites-get-hacked"],
  },
  {
    slug: "how-websites-get-hacked",
    title: "How Websites Get Hacked",
    description: "Four typical ways websites get hacked, and the simple fixes that stop them.",
    date: "2026-01",
    related: ["devsecops-simplified", "password-already-broken"],
  },
  {
    slug: "why-devs-ignore-security",
    title: "Why Developers Ignore Security",
    description:
      "It's not laziness, it's a system problem. Why developers skip security, and how to fix it.",
    date: "2026-01",
    related: ["devsecops-simplified", "dev-to-cybersecurity"],
  },
];

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

export const formatDate = (date: string) =>
  new Date(`${date}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
