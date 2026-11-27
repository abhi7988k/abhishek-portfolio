
function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Development',
      skills: ['React.js'],
    },
    {
      title: 'Backend Development',
      skills: ['Java', 'Spring Boot', 'REST APIs'],
    },
    {
      title: 'Database',
      skills: ['MySQL', 'ChromaDB'],
    },
    {
      title: 'AI & Machine Learning',
      skills: [
        'Python',
        'Machine Learning',
        'Deep Learning',
        'NLP',
        'scikit-learn',
        'PyTorch',
      ],
    },
    {
      title: 'Generative AI & Agentic AI',
      skills: [
        'LLMs',
        'RAG',
        'LangChain',
        'LangGraph',
        'Multi-Agent Systems',
        'Hugging Face',
        'FastAPI',
      ],
    },
    {
      title: 'Tools & Technologies',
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
