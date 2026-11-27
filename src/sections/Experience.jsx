
function Experience() {
  const experiences = [
    {
      role: 'Frontend Engineer',
      company: 'Tata Consultancy Services (TCS)',
      period: '17 September 2025 – Present',
      description: [
        'Develop and maintain user interface components using React.js based on business requirements.',
        'Build and enhance application screens, reusable components and frontend functionality.',
        'Work with Spring Boot-based backend services to support application integration and business workflows.',
        'Integrate frontend functionality with backend APIs and handle data exchange between application layers.',
        'Collaborate with team members to troubleshoot issues, implement enhancements and support software delivery.',
      ],
      focus: 'AI Agent Development',
      additionalDescription: [
        'Contribute to developing AI-powered agents for intelligent task automation.',
        'Work with LLMs, prompt engineering and agent workflows.',
        'Implement tool integration and conversational capabilities.',
        'Support agent testing, debugging and performance improvements.',
      ],
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="section-heading">
        <p>MY PROFESSIONAL JOURNEY</p>
        <h2>Experience</h2>
      </div>

      <div className="timeline">
        {experiences.map((item) => (
          <div className="experience-card" key={item.company}>
            <span className="experience-period">{item.period}</span>
            <h3>{item.role}</h3>
            <h4>{item.company}</h4>

            <ul>
              {item.description.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <h4>{item.focus}</h4>

            <ul>
              {item.additionalDescription.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
