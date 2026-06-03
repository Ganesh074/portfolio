import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <header className="hero">
        <h1>Hi, I'm Ganesh Nakkina</h1>
        <h2>Software Developer</h2>
        <p>
          Passionate about building web applications using Java, JavaScript,
          React, and SQL.
        </p>
        <button>Download Resume</button>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I am a Computer Science graduate with a strong interest in software
          development. I enjoy creating responsive websites and solving
          real-world problems through technology.
        </p>
      </section>

      <section className="skills">
        <h2>Skills</h2>
        <div className="skill-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Java</span>
          <span>MySQL</span>
          <span>Git</span>
        </div>
      </section>

      <section className="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>HR Management System</h3>
          <p>
            Automated employee onboarding and leave management using Java and
            MySQL.
          </p>
        </div>

        <div className="project-card">
          <h3>Personal Finance Tracker</h3>
          <p>
            Developed a secure application to track income and expenses with
            database integration.
          </p>
        </div>

        <div className="project-card">
          <h3>Tourism Website</h3>
          <p>
            Designed a responsive tourism website using HTML, CSS, and
            JavaScript.
          </p>
        </div>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>Email: ganesh@example.com</p>
        <p>GitHub: github.com/ganesh</p>
        <p>LinkedIn: linkedin.com/in/ganesh</p>
      </section>
    </div>
  );
}

export default App;