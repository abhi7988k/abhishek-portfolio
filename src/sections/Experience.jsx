
function Experience() {
  const experiences = [
    {
      role: 'Frontend Developer',
      company: 'Tata Consultancy Services (TCS)',
      period: 'Professional Experience',
      description: [
        'Developing and maintaining frontend screens based on business requirements.',
        'Working on UI implementation and integrating screens with application functionality.',
        'Collaborating with team members to support development and resolve issues.',
      ],
    },
    {
      role: 'Web Developer Intern',
      company: 'Bharat Intern',
      period: 'January 2024 – February 2024',
      description: [
        'Worked on frontend development using HTML and CSS.',
        'Created web page layouts and implemented styling.',
        'Practiced responsive web design fundamentals.',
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
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
