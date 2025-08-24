import React from "react";
import "../App.css";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <p>If you'd like to connect, feel free to reach out via email or LinkedIn.</p>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send</button>
      </form>
      <div className="social-links">
        <a href="mailto:hritikrajsingh88@gmail.com">📧 Email</a>
        <a href="https://www.linkedin.com/in/YOUR_LINKEDIN/" target="_blank" rel="noopener noreferrer">💼 LinkedIn</a>
        <a href="https://github.com/YOUR_GITHUB_USERNAME" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
      </div>
    </section>
  );
};

export default Contact;
