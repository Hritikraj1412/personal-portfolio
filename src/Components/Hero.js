import React from "react";
import "../App.css";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>Hello, I'm <span>HritikRaj Singh</span></h1>
        <p>B.Tech CSE Student | Full Stack Developer 🚀</p>
        <p>Passionate about Web Development, Cloud Computing, and Problem Solving.</p>
        <a href="#projects" className="btn">View My Work</a>
      </div>
    </section>
  );
};

export default Hero;
