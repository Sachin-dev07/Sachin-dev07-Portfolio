import React from 'react';
import { User, MapPin, Coffee, BookOpen, Target, Heart } from 'lucide-react';
import './About.css';

const highlights = [
  { icon: <User size={18} />, label: 'Name', value: 'Sachin Kumar' },
  { icon: <MapPin size={18} />, label: 'Location', value: 'India' },
  { icon: <Coffee size={18} />, label: 'Degree', value: 'B.Tech Computer Science' },
  { icon: <BookOpen size={18} />, label: 'Availability', value: 'Open to Opportunities' },
];

const interests = [
  { icon: <Target size={18} />, label: 'DSA & Competitive Programming' },
  { icon: <Coffee size={18} />, label: 'Open Source Contribution' },
  { icon: <Heart size={18} />, label: 'UI/UX Design' },
  { icon: <BookOpen size={18} />, label: 'System Design' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-sub">Get to know me better</p>

        <div className="about-grid">
          <div className="about-left card">
            <h3 className="about-heading">Who am I?</h3>
            <p className="about-text">
              I'm a passionate <strong>Full Stack Developer</strong> with a strong foundation in
              computer science and hands-on experience building real-world applications. I specialize
              in creating end-to-end solutions with clean, maintainable code.
            </p>
            <p className="about-text">
              My journey started with competitive programming, which sharpened my problem-solving skills.
              I then expanded into web development, where I fell in love with building products that
              make a real impact.
            </p>
            <p className="about-text">
              When I'm not coding, I enjoy contributing to open-source projects, solving DSA challenges,
              and exploring new technologies.
            </p>

            <div className="about-info-grid">
              {highlights.map((item) => (
                <div key={item.label} className="info-item">
                  <span className="info-icon">{item.icon}</span>
                  <div>
                    <span className="info-label">{item.label}</span>
                    <span className="info-value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="about-right">
            <div className="card interests-card">
              <h3 className="about-heading">Interests & Hobbies</h3>
              <div className="interests-list">
                {interests.map((item) => (
                  <div key={item.label} className="interest-item">
                    <span className="interest-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card about-quote-card">
              <blockquote className="about-quote">
                "Code is like humor. When you have to explain it, it's bad."
              </blockquote>
              <cite className="about-quote-author">— Cory House</cite>
            </div>

            <div className="card coding-profiles-mini">
              <h3 className="about-heading">Coding Profiles</h3>
              <div className="profiles-row">
                <a href="https://leetcode.com/" target="_blank" rel="noreferrer" className="profile-chip" id="leetcode-about-link">LeetCode</a>
                <a href="https://codeforces.com/" target="_blank" rel="noreferrer" className="profile-chip" id="codeforces-about-link">Codeforces</a>
                <a href="https://www.codechef.com/" target="_blank" rel="noreferrer" className="profile-chip" id="codechef-about-link">CodeChef</a>
                <a href="https://www.geeksforgeeks.org/" target="_blank" rel="noreferrer" className="profile-chip" id="gfg-about-link">GeeksforGeeks</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
