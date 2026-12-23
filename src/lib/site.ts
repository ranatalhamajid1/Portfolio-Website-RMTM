export const site = {
  url: "https://www.talhamajid.me",
  name: "Talha Majid",
  fullName: "Rana Muhammad Talha Majid",
  title: "Talha Majid | Full-Stack Developer",
  description:
    "I'm Talha Majid, a full-stack developer in Pakistan. I build web apps and Shopify stores, edit video, run Meta ads and automate work with AI.",
  email: "talhamajid404@gmail.com",
};

export const availability = "Available for freelance, full-time and remote work.";

/** The one resume that is linked. Replace the file to update it. */
export const resume = "/Assets/cvs/Talha-Majid-Resume.pdf";

export const pages = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

/** What the header, the menu and the footer show. */
export const navigation = [
  { href: "/work", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/#proof", label: "Proof" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const contactLinks = [
  { label: "Email", href: `mailto:${site.email}`, detail: site.email },
  { label: "WhatsApp", href: "https://wa.me/923068888847", detail: "+92 306 8888847" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rana-muhammad-talha-majid-25233228b",
    detail: "Rana Muhammad Talha Majid",
  },
  { label: "GitHub", href: "https://github.com/ranatalhamajid1", detail: "ranatalhamajid1" },
  { label: "Fiverr", href: "https://www.fiverr.com/ranatalhamajid", detail: "ranatalhamajid" },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~0131e3ff522797de11",
    detail: "Freelancer profile",
  },
];

export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  email: site.email,
  jobTitle: "Full-stack developer",
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "NexaGrowth", url: "https://nexagrowth.xyz" },
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "Web application security",
    "Shopify",
    "Meta ads",
    "Video editing",
    "Prompt engineering",
    "Automation",
  ],
  sameAs: contactLinks
    .filter(({ label }) => !["Email", "WhatsApp"].includes(label))
    .map(({ href }) => href),
};
