
function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>AI/ML Engineer passionate about building intelligent solutions.</h3>

          <p>
            I am an AI/ML enthusiast and software professional with
            experience at Tata Consultancy Services (TCS), where I work
            on frontend development and application integration.
          </p>

          <p>
            My primary interests are Machine Learning, Generative AI,
            Large Language Models (LLMs), and Retrieval-Augmented
            Generation (RAG). I have hands-on experience building
            AI-powered applications using Python, LangChain, LangGraph,
            FastAPI, Hugging Face, and vector databases such as ChromaDB.
          </p>

          <p>
            I have also worked on multi-agent AI systems using LangGraph,
            focusing on agent workflows, tool selection, and conversational
            memory. I enjoy experimenting with new AI technologies and
            turning ideas into practical applications.
          </p>
        </div>

        <div className="about-info">
          <div>
            <strong>Experience</strong>
            <span>Professional experience at TCS</span>
          </div>

          <div>
            <strong>Education</strong>
            <span>BCA | MCA (Pursuing)</span>
          </div>

          <div>
            <strong>Specialization</strong>
            <span>AI/ML, Generative AI & Multi-Agent Systems</span>
          </div>

          <div>
            <strong>Core Technologies</strong>
            <span>Python, LangChain, LangGraph, RAG & FastAPI</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
