const groups = [
  {
    title: "Build",
    skills: [
      {
        name: "Web apps",
        text: "The screens, the server and the database, by one person who understands all three.",
        tools: "React, Next.js, TypeScript, Node.js, Express, PostgreSQL, MongoDB",
      },
      {
        name: "Shopify stores",
        text: "New stores and changes to existing ones: themes, product pages and the fixes that make buying easier.",
        tools: "Shopify, Liquid, JavaScript",
      },
      {
        name: "Security",
        text: "I check logins, input and private data, fix the weak spots and explain them in plain English.",
        tools: "OWASP Top 10, two-factor login, rate limits",
      },
    ],
  },
  {
    title: "Promote",
    skills: [
      {
        name: "Meta ads",
        text: "Facebook and Instagram ads, from the audience and the budget to the video people see.",
        tools: "Facebook, Instagram",
      },
      {
        name: "Video editing",
        text: "Short videos and ads: cuts, captions, moving text and sound.",
        tools: "Premiere Pro, After Effects",
      },
      {
        name: "AI video",
        text: "Scenes and voices made with AI, then edited by hand until they feel right.",
        tools: "Runway ML, ElevenLabs, Midjourney",
      },
    ],
  },
  {
    title: "Automate",
    skills: [
      {
        name: "Prompt engineering",
        text: "Clear instructions that get a useful answer from an AI every time, not just once.",
        tools: "Claude, ChatGPT, Gemini",
      },
      {
        name: "Automation",
        text: "The boring steps between your tools run on their own, and you only check the result.",
        tools: "AI tools, APIs, Python, JavaScript",
      },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="shell pt-(--space-section)">
      <h2 id="skills-title" className="type-section max-w-[13em]">
        I can build it, promote it and automate it.
      </h2>
      <div className="mt-12 sm:mt-20">
        {groups.map((group, i) => (
          <div key={group.title} className="skill-group">
            <h3 className="type-page" style={{ fontWeight: 300 + i * 260 }}>
              {group.title}
            </h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <h4 className="type-title">{skill.name}</h4>
                  <div>
                    <p>{skill.text}</p>
                    <p className="mt-1.5 text-ink-2">{skill.tools}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
