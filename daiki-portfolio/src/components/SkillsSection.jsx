import "../styles/skills.css";

const techSkills = [
  { name: "JavaScript", size: 140 },
  { name: "Python", size: 120 },
  { name: "Vue", size: 110 },
  { name: "PHP", size: 110 },
];

const personalSkills = [
  { name: "Communication", size: 160 },
  { name: "Hearing", size: 140 },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="planet-group">
        {techSkills.map((skill) => (
          <div
            key={skill.name}
            className="planet tech"
            style={{ width: skill.size, height: skill.size }}
          >
            {skill.name}
          </div>
        ))}
      </div>

      <h3>Personal Skills</h3>

      <div className="planet-group">
        {personalSkills.map((skill) => (
          <div
            key={skill.name}
            className="planet personal"
            style={{ width: skill.size, height: skill.size }}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </section>
  );
}
