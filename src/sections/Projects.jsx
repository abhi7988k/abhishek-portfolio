
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const projects = [
    {
      title: 'EnterpriseIQ',
      description:
        'A full stack enterprise application built with React, Spring Boot and MySQL. Currently under development.',
      technologies: ['React.js', 'Spring Boot', 'Java', 'MySQL'],
      status: 'In Development',
      github: 'https://github.com/yourusername',
    },
    {
      title: 'AI-Powered RAG Chatbot',
      description:
        'A document question-answering application that uses retrieval augmented generation to retrieve relevant information from uploaded documents.',
      technologies: ['React', 'Python', 'FastAPI', 'LangChain', 'ChromaDB'],
      status: 'Project',
      github: 'https://github.com/yourusername',
    },
    {
      title: 'Banking Management System',
      description:
        'A Java-based banking application developed to practice banking operations, database connectivity and desktop application development.',
      technologies: ['Java', 'Java Swing', 'JDBC', 'MySQL'],
      status: 'Project',
      github: 'https://github.com/yourusername',
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p>WHAT I HAVE BUILT</p>
        <h2>My Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
