import React from "react";
import "../App.css";

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">

        <div className="project-card">
          <h3>NoteNest</h3>
          <p>A simple and organized space to create, manage, and store your notes effortlessly.”</p>
          <a 
            href="https://mid1-35ew.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn"
          >
            Live Demo
          </a>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>This personal portfolio website built using React, HTML, and CSS.</p>
          <a href="#hero" className="btn">Explore</a>
        </div>

        <div className="project-card">
          <h3>E-commerce App</h3>
          <p>Full-stack shopping platform with authentication and cart features.</p>
          <a 
            href="https://ecommercewebsite" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn"
          >
            Live Demo
          </a>
        </div>

        <div className="project-card">
          <h3>GitHub Repositories</h3>
          <p>Explore all my coding projects, problem-solving solutions, and mini-projects on GitHub.</p>
          <a 
            href="https://github.com/Hritikraj1412" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn"
          >
            Visit GitHub
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
