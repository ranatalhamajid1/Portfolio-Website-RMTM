export const site = {
  url: "https://www.talhamajid.me",
  name: "Talha Majid",
  fullName: "Rana Muhammad Talha Majid",
  title: "Talha Majid | Full-Stack Developer",
  description:
    "I'm Talha Majid, a full-stack developer in Pakistan. I build secure web apps with React, Next.js and Node.js. Available for freelance, full-time and remote work.",
  email: "talhamajid404@gmail.com",
};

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
  knowsAbout: ["React", "Next.js", "Node.js", "Web application security", "Shopify"],
  sameAs: contactLinks
    .filter(({ label }) => !["Email", "WhatsApp"].includes(label))
    .map(({ href }) => href),
};
