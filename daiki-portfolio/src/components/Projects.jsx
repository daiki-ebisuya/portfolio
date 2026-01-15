import "../styles/projects.css";

const projects = [
  {
    title: "Event Ticketing App",
    description:
      "A full-stack event ticketing. I was struggling with understanding how to connect the front-end and back-end even using mock data.",
    tech: ["React", "Vite", "CSS"],
    github: "https://github.com/shint1015/FinalProject4thMonth.git",
  },
  {
    title: "Event Ticketing API",
    description:
      "A API for an event ticketing application. Implemented authentication and authorization using JWT. Learning how to structure API endpoints was challenging.",
    tech: ["React", "PHP"],
    github: "https://github.com/shint1015/FinalProject5thMonth.git",
  },
  {
    title: "Grocery Store",
    description:
      "A full-stack grocery store application with product listings and shopping cart functionality. Authentication implementation was difficult.",
    tech: ["Django", "PostgreSQL"],
    github: "https://github.com/daiki-ebisuya/django_final_project.git",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <h2>Projects</h2>

        <div className="projects-grid">
          {projects.map((p) => (
            <article key={p.title} className="project-card">
              <h3>{p.title}</h3>
              <p className="project-desc">{p.description}</p>

              <ul className="tech-list">
                {p.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
