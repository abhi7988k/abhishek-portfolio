
function Home() {
  return (
    <section id="home" className="hero section">
      {/* Left Side - Introduction */}
      <div className="hero-content">
        <p className="hero-subtitle">HELLO, I'M</p>

        <h1>
          Abhishek <span>Kumar Raj</span>
        </h1>

        <h2>AI/ML Engineer | Generative AI Developer</h2>

        <p className="hero-description">
          I build AI-powered applications and intelligent solutions using
          Python, Machine Learning, Generative AI, LLMs, and Retrieval-Augmented
          Generation (RAG). I also have hands-on experience with React.js,
          Java, and Spring Boot, helping me develop end-to-end applications
          that solve real-world problems.
        </p>

        {/* Action Buttons */}
        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore AI Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

          <a
            href="https://github.com/abhi7988k"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            GitHub Profile
          </a>

          <a
            href="/resume.pdf"
            download="Abhishek_Kumar_Raj_Resume.pdf"
            className="secondary-btn"
          >
            Download Resume
          </a>
        </div>

        {/* Technology Tags */}
        <div className="hero-tags">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>Generative AI</span>
          <span>LLMs & RAG</span>
          <span>LangChain</span>
          <span>LangGraph</span>
          <span>Multi-Agent AI</span>
          <span>FastAPI</span>
        </div>

      </div>

      {/* Right Side - Profile Photo */}
      <div className="hero-visual">
        <div className="hero-circle">
          <img
            src="/profile.png"
            alt="Abhishek Kumar Raj"
          />
        </div>

        <p>Building Intelligent AI Solutions</p>
      </div>
    </section>
  );
}

export default Home;
