import React, { useState } from 'react';
import './Skills.css';

const skillCategories = [
  {
    category: 'Languages & DBs',
    color: '#06b6d4',
    skills: [
      { name: 'C++ / C', level: 85 },
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 85 },
      { name: 'PHP', level: 75 },
      { name: 'MySQL / PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 75 },
    ],
  },
  {
    category: 'Frameworks',
    color: '#6366f1',
    skills: [
      { name: 'React.js', level: 85 },
      { name: 'Node.js / Express', level: 80 },
      { name: 'Spring Boot', level: 80 },
      { name: 'Laravel', level: 75 },
    ],
  },
  {
    category: 'Tools & Core',
    color: '#8b5cf6',
    skills: [
      { name: 'Data Structures & Alg.', level: 85 },
      { name: 'OOP Concepts', level: 85 },
      { name: 'Git / GitHub', level: 85 },
      { name: 'VS Code / IntelliJ', level: 90 },
    ],
  },
  {
    category: 'Soft Skills',
    color: '#10b981',
    skills: [
      { name: 'Problem-Solving', level: 90 },
      { name: 'Team Player', level: 85 },
      { name: 'Leadership', level: 85 },
      { name: 'Adaptability', level: 85 },
    ],
  },
];

const techTags = [
  'C++', 'Java', 'JavaScript', 'PHP', 'React.js', 'Node.js',
  'Spring Boot', 'Laravel', 'MySQL', 'PostgreSQL', 'MongoDB',
  'Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'Data Structures', 'OOP', 'Problem-Solving'
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);
  const active = skillCategories[activeTab];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="section-sub">My technical toolkit and proficiency levels</p>

        <div className="skills-layout">
          <div className="skills-tabs-panel card">
            <div className="skills-tabs">
              {skillCategories.map((cat, i) => (
                <button
                  key={cat.category}
                  className={`skill-tab ${activeTab === i ? 'active' : ''}`}
                  onClick={() => setActiveTab(i)}
                  style={{ '--tab-color': cat.color }}
                  id={`skill-tab-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {cat.category}
                </button>
              ))}
            </div>

            <div className="skills-bars">
              {active.skills.map((skill) => (
                <div key={skill.name} className="skill-bar-item">
                  <div className="skill-bar-header">
                    <span className="skill-bar-name">{skill.name}</span>
                    <span className="skill-bar-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${active.color}aa, ${active.color})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tech-cloud card">
            <h3 className="tech-cloud-title">Tech Stack</h3>
            <div className="tech-tags">
              {techTags.map((tag) => (
                <span key={tag} className="tech-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
