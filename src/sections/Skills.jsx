
function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Design'],
    },
    {
      title: 'Backend Development',
      skills: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'REST APIs'],
    },
    {
      title: 'Database',
      skills: ['MySQL', 'ChromaDB', 'FAISS'],
    },
    {
      title: 'AI & Generative AI',
      skills: ['Python', 'LangChain', 'RAG', 'Hugging Face', 'LLM Integration', 'FastAPI'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman'],
    },
  ];

  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h2>Skills & Technologies</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
