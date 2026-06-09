import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">

      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo">Manoj Acharya</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <h1>Hi, I'm Manoj Acharya 👋</h1>
        <p>DevOps Learner | Docker • AWS • Linux • Nginx</p>
        <button className="btn">Download Resume</button>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a DevOps enthusiast focused on learning modern infrastructure tools
          and cloud technologies. I enjoy working with Linux systems, containerization,
          and cloud deployment on AWS.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="grid">
          {[
            "Docker",
            "Nginx",
            "Linux Administration",
            "AWS (Basics)",
            "Computer Networks",
            "CI/CD (Basics)",
            "Git & GitHub",
            "Bash Scripting",
          ].map((skill, index) => (
            <div className="card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="grid">

          <div className="card">
            <h3>Dockerized React App</h3>
            <p>Containerized React application using Docker and deployed locally.</p>
          </div>

          <div className="card">
            <h3>Nginx Reverse Proxy</h3>
            <p>Configured Nginx as reverse proxy for Node/React applications.</p>
          </div>

          <div className="card">
            <h3>AWS EC2 Deployment</h3>
            <p>Deployed web applications on AWS EC2 with Linux server setup.</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: <b>mamanoj1029@gmail.com</b></p>
        <p>Location: Nepal 🇳🇵</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 Manoj Acharya | DevOps Portfolio
      </footer>

    </div>
  );
}

export default App;
