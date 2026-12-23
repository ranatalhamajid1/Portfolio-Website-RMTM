const jobs = [
  { place: "NexaGrowth", role: "Founder", dates: "2026 to present" },
  {
    place: "StreamEdge Digital",
    role: "Full Stack Engineer (internship)",
    dates: "Jun 2025 to Jan 2026",
  },
  { place: "Professional Crew", role: "Video Editor (internship)", dates: "Jun 2025 to Jan 2026" },
  { place: "Capxa", role: "Shopify Store Developer", dates: "May to Sep 2024" },
];

// Names exactly as printed on the certificates.
const certificates = [
  { name: "Introduction to Software Engineering", by: "IBM, Coursera", file: "/Assets/ISE.png" },
  {
    name: "Foundations of Cybersecurity",
    by: "Google, Coursera",
    file: "/Assets/Foundations%20of%20Cybersecurity.png",
  },
  {
    name: "Play It Safe: Manage Security Risks",
    by: "Google, Coursera",
    file: "/Assets/Play%20It%20Safe%20Manage%20Security%20Risks.png",
  },
  { name: "Machine Learning, AI & Data Science", by: "eHunar", file: "/Assets/AI-ML.jpg" },
];

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="shell grid-12 gap-y-10 pt-28 sm:pt-40"
    >
      <h2 id="experience-title" className="text-section col-span-12 lg:col-span-4">
        Experience
      </h2>
      <div className="col-span-12 lg:col-span-8 lg:pt-2">
        <ul>
          {jobs.map((job) => (
            <li
              key={job.place}
              className="grid gap-x-8 border-b border-line py-5 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-baseline"
            >
              <p>
                <strong className="text-xl font-bold tracking-tight">{job.place}</strong>
                <span className="block text-navy-soft">{job.role}</span>
              </p>
              <p className="tabular-nums">{job.dates}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 text-xl">Course certificates</h3>
        <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
          {certificates.map((certificate) => (
            <li key={certificate.name} className="py-2">
              <a href={certificate.file} className="link font-semibold">
                {certificate.name}
              </a>
              <span className="block text-navy-soft">{certificate.by}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10">
          Education: BS Computer Science, UET Taxila, 2023 to 2027.
        </p>
      </div>
    </section>
  );
}
