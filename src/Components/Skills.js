import React from "react";
import "../App.css";

const Skills = () => {
  const skills = [
    "JavaScript (ES6+)", 
    "React.js", 
    "Node.js", 
    "Express.js",
    "MongoDB",
    "SQL",
    "HTML5 & CSS",
    "Git & GitHub",
    "C / C++",
    "Java",
    "Data Structures & Algorithms"
  ];

  return (
    <section id="skills" className="skills">
      <h2>Skills & Technologies</h2>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
