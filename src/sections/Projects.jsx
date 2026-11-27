
import ProjectCard from '../components/ProjectCard';

function Projects() {
  const projects = [
    {
      title: 'EnterpriseIQ – Enterprise AI Knowledge Assistant',
      description:
        'An AI-powered document question-answering application using Retrieval-Augmented Generation (RAG). It processes PDF documents, creates embeddings, performs semantic search with ChromaDB, and generates context-grounded answers using LLMs. The application integrates a FastAPI AI service with Spring Boot and a React frontend.',
      technologies: [
        'Python',
        'FastAPI',
        'LangChain',
        'RAG',
        'Hugging Face',
        'ChromaDB',
        'Spring Boot',
        'React.js',
        'MySQL',
      ],
      status: 'Project',
      github: 'https://github.com/abhi7988k/enterpriseiq-ai',
    },
    {
      title: 'Multimodal AI Agent – Intelligent Research Assistant',
      description:
        'A multi-agent AI research assistant that uses LangGraph to coordinate agent workflows, select tools, and handle user queries. It includes conversational memory, tool integration, input validation, and error handling, with capabilities for web research and document analysis.',
      technologies: [
        'Python',
        'LangGraph',
        'LLMs',
        'Multi-Agent Systems',
        'Tool Calling',
        'Tavily',
        'Document Processing',
      ],
      status: 'In Progress',
      github: 'https://github.com/abhi7988k/multimodal-ai-agent',
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <p>WHAT I HAVE BUILT</p>
        <h2>AI/ML Projects</h2>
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
