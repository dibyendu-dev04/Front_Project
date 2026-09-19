function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "SQL",
    "MS Excel",
    "Communication",
    "Teamwork"
  ];

  return (
    <section id="skills" className="section">
      <h1>My Skills</h1>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;