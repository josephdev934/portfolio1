import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { services, skills, journey, type ProfileEntry } from "@/data/profile";

const approach: ProfileEntry[] = [
  [
    "System design",
    "I think in layers and contracts before I touch a file."
  ],
  [
    "AI depth",
    "Real production AI, not just a wrapper around chat."
  ],
  [
    "Full ownership",
    "Schema, API, UI and deployment."
  ],
  [
    "Scalability",
    "Caching, rate limits and indexes, done properly."
  ]
];

function Boxes({ items }: { items: ProfileEntry[] }) {
  return (
    <div className="grid">
      {items.map(([title, text]) => (
        <div className="card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <div className="hero" id="home"><h1>Hi, I'm Joseph<br />Akujieze</h1><p className="role">Fullstack Engineer · Web Platforms &amp; AI Automation · Open to opportunities</p><p className="lead">From backend architecture to AI-driven workflows, I craft interfaces that remove friction and help ideas scale.</p><a className="btn main" href="#projects">View projects →</a><a className="btn" href="/blog">Read blog</a></div>

      <section id="about"><h2>About</h2><p className="lead">I design intelligent systems end to end, from PostgreSQL schemas through Node and FastAPI services to React interfaces with streaming AI.</p><p className="lead">My focus is AI-driven automation that streamlines business operations and removes repetitive tasks. I value clean contracts, small surface areas and code that can be deleted.</p><p className="lead">B.Sc. Computer Science (in view), University of Jos. Coursework: programming fundamentals, web development, data structures.</p></section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="grid top">
          {projects.map((p) => <ProjectCard key={p.name} project={p} />)}
        </div>
      </section>

      <section id="services">
        <h2>Services</h2>
        <Boxes items={services} />
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <dl>
          {skills.map(([name, list]) => (
            <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
          ))}
        </dl>
      </section>

      <section id="journey">
        <h2>Journey</h2>
        <Boxes items={journey.map(([year, role, stack]) => [`${year} · ${role}`, stack])} />
      </section>

      <section id="approach">
        <h2>How I work</h2>
        <Boxes items={approach} />
      </section>
    </main>
  );
}
