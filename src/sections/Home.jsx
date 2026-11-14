
function Home() {
  return (
    <section id="home" className="hero section">

      {/* Left Side - Introduction */}
      <div className="hero-content">

        <p className="hero-subtitle">HELLO, I'M</p>

        <h1>
          Abhishek <span>Kumar Raj</span>
        </h1>

        <h2>
          Software Engineer | Full Stack Developer
        </h2>

        <p className="hero-description">
          I build modern web applications and AI-powered solutions
          using React.js, Java, Spring Boot, Python and Generative AI.
          I enjoy solving real-world problems through technology
          and creating scalable, user-friendly applications.
        </p>

        {/* Action Buttons */}
        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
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
          <span>React.js</span>
          <span>Java</span>
          <span>Spring Boot</span>
          <span>Python</span>
          <span>Generative AI</span>
        </div>

      </div>

      {/* Right Side - Profile Photo */}
      <div className="hero-visual">

        <div className="hero-circle">
          <img
            src="/profile.png"
            alt="Abhishek Kumar Raj - Software Engineer"
          />
        </div>

        <p>Building Ideas Into Reality</p>

      </div>

    </section>
  );
}

export default Home;
