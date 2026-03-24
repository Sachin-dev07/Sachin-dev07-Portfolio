import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, Code2, Download } from 'lucide-react';
import './Hero.css';

const roles = [
  'Full Stack Developer',
  'Java Developer',
  'Spring Boot Engineer',
  'Problem Solver',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const current = roles[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section id="home" className="hero">
      <div className="hero-grid" aria-hidden="true">
        {[...Array(25)].map((_, i) => <div key={i} className="hero-grid-cell" />)}
      </div>

      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-greeting">
            <span className="greeting-dot" />
            <span>Available for opportunities</span>
          </div>

          <h1 className="hero-name">
            Hi, I'm <span className="name-highlight">Sachin Kumar</span>
          </h1>

          <div className="hero-role">
            <Code2 size={20} className="role-icon" />
            <span className="typed-role">{displayed}</span>
            <span className="cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero-bio">
            A passionate <strong>Full Stack Developer</strong> with expertise in building
            scalable web applications using React, Java Spring Boot, and modern cloud technologies.
            I turn ideas into robust, user-friendly digital solutions.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary" id="view-projects-btn">
              View My Work
              <ChevronDown size={16} />
            </a>
            <a href="#contact" className="btn btn-outline" id="contact-hero-btn">
              Get In Touch
            </a>
            <a
              href="/SACHIN_CV.pdf"
              className="btn btn-outline"
              download
              id="download-resume-btn"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Sachin-dev07" target="_blank" rel="noreferrer" className="social-link" id="github-hero-link" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/sachin-kumar-dev07/" target="_blank" rel="noreferrer" className="social-link" id="linkedin-hero-link" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL}`} className="social-link" id="email-hero-link" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-container animate-float">
            <div className="avatar-ring" />
            <div className="avatar-ring ring-2" />
            <div className="avatar-image-wrapper">
              <img src="/profile.jpg" alt="Sachin Kumar" className="profile-image" />
            </div>
            <div className="floating-badge badge-react">React</div>
            <div className="floating-badge badge-java">Java</div>
            <div className="floating-badge badge-spring">Spring</div>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <span className="stat-num">1+</span>
              <span className="stat-label">Years Exp</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">4+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">DSA</span>
              <span className="stat-label">Enthusiast</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-down" id="scroll-down-btn" aria-label="Scroll to About">
        <ChevronDown size={24} />
      </a>
    </section>
  );
}
