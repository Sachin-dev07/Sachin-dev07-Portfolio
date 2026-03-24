import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="logo-bracket">&lt;</span>SK<span className="logo-bracket">/&gt;</span>
          </a>
          <p className="footer-tagline">Full Stack Developer · Problem Solver · Creator</p>
        </div>

        <div className="footer-links">
          <a href="#about" className="footer-link">About</a>
          <a href="#skills" className="footer-link">Skills</a>
          <a href="#projects" className="footer-link">Projects</a>
          <a href="#contact" className="footer-link">Contact</a>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="footer-social" id="footer-github" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="footer-social" id="footer-linkedin" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="mailto:sachin@email.com" className="footer-social" id="footer-email" aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} Sachin Kumar · Made with <Heart size={13} className="heart-icon" fill="currentColor" /> using React & Vite
        </p>
      </div>
    </footer>
  );
}
