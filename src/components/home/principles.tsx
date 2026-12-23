const principles = [
  {
    title: "Plain first",
    text: "If I can't explain a screen in one sentence, it isn't finished. The same goes for the code under it.",
  },
  {
    title: "Plan for the odd case",
    text: "Double taps, bad input, a service that is down. I decide what happens then before anyone finds out the hard way.",
  },
  {
    title: "Movement has a job",
    text: "Things on this site move like sheets because apps are made of layers. If a movement explains nothing, I take it out.",
  },
];

export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="shell py-(--space-section)">
      <div className="grid-12 gap-y-12">
        <h2 id="principles-title" className="type-section col-span-12 lg:col-span-5">
          Design and engineering are the same job.
        </h2>
        <ul className="col-span-12 lg:col-span-6 lg:col-start-7">
          {principles.map((item) => (
            <li key={item.title} className="border-t border-line py-7 first:border-0 first:pt-0 last:pb-0">
              <h3 className="type-title">{item.title}</h3>
              <p className="type-lead mt-3 max-w-[30em] text-ink-2">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
