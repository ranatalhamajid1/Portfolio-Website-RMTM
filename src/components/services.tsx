const services = [
  {
    title: "Full-stack web apps",
    text: "I plan, design and build the whole product: the screens people use, the server behind them and the database. You get one person who understands all of it.",
  },
  {
    title: "Shopify stores",
    text: "I set up new stores and change existing ones: themes, product pages and the small fixes that make buying easier.",
  },
  {
    title: "Security fixes for existing apps",
    text: "I check how your app handles logins, user input and private data, then fix the weak spots and explain them in plain English.",
  },
];

export function Services() {
  return (
    <section aria-labelledby="services-title" className="shell grid-12 gap-y-10 pt-28 sm:pt-40">
      <h2 id="services-title" className="text-section col-span-12 lg:col-span-4">
        What I can do for you
      </h2>
      <ul className="col-span-12 lg:col-span-8">
        {services.map((service) => (
          <li
            key={service.title}
            className="border-t border-line py-8 first:border-0 first:pt-0 last:pb-0 lg:first:pt-2"
          >
            <h3 className="text-title">{service.title}</h3>
            <p className="text-lead mt-3 max-w-[38em] text-navy-soft">{service.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
