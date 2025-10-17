import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <header className="header">
        <div className="intro">
          <h1>Hi, I'm Akhil</h1>
          <p>Frontend Developer | React Enthusiast | UI/UX Designer</p>
          <a href="#contact" className="btn">Hire Me</a>
        </div>
      </header>

      <section className="about" id="about">
        <h2>About Me</h2>
        <p>
          I am a passionate web developer focused on creating responsive,
          modern, and interactive web applications using React, HTML, CSS, and JS.
        </p>
      </section>

      <section className="skills" id="skills">
        <h2>Skills & Projects</h2>

        <div className="skills-list">
          <div className="skill-card">React</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">HTML/CSS</div>
          <div className="skill-card">Node.js</div>
        </div>

        <div className="projects">
          <h3>Projects</h3>
          <div className="projects-list">
            <div className="project-card">Portfolio Website (React)</div>
            <div className="project-card">Todo App (React + Local Storage)</div>
            <div className="project-card">Weather App (API Integration)</div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Me</h2>
        <p>Email: akhilmunjala786@gmail.com</p>
        <p>Phone: +91 9182241880</p>
        <div className="social">
          <a href="https://github.com/Akhil-Munjala" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/akhil" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      <footer>
        <p>© 2025 Akhil. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
