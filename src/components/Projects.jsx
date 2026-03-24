import React, { useState } from 'react';
import { Github, ExternalLink, Star } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform (Saloni Mart)',
    description: 'Engineered a full-stack platform for a retail business. Implemented robust authentication, architected RESTful APIs, and created an advanced UI using React and Node.js.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    category: 'Full Stack',
    github: 'https://github.com/Sachin-dev07/Full-Stack-E-Commerce-App-with-Advanced-UI',
    demo: '#',
    featured: true,
    color: '#6366f1',
  },
  {
    id: 2,
    title: 'EDUFLOW-HUB',
    description: 'A dynamic educational management platform built on the MERN stack. Features optimized course management APIs, interactive UI components, and fully responsive TypeScript code.',
    tags: ['TypeScript', 'React', 'NodeJS', 'MongoDB'],
    category: 'Full Stack',
    github: 'https://github.com/Sachin-dev07/EduFlow-Hub',
    demo: 'https://eduflow-hub.vercel.app/',
    featured: true,
    color: '#8b5cf6',
  },
  {
    id: 3,
    title: 'Railway Management System',
    description: 'A Java software project designed for efficient handling of train schedules, ticket reservations, and passenger records featuring modular architecture and clean code structure.',
    tags: ['Java', 'MySQL', 'OOP'],
    category: 'Backend',
    github: 'https://github.com/Sachin-dev07/railway-project',
    demo: '#',
    featured: false,
    color: '#06b6d4',
  },
  {
    id: 4,
    title: 'AI ChatBot',
    description: 'An artificial intelligence conversational chatbot built from scratch. Implements dynamic prompt handling and user interactions using Python algorithms.',
    tags: ['Python', 'AI'],
    category: 'Backend',
    github: 'https://github.com/Sachin-dev07/chatBot',
    demo: '#',
    featured: false,
    color: '#10b981',
  },
  {
    id: 5,
    title: 'Library Management System',
    description: 'A standalone application to track library catalogs, handle book checkouts, and maintain records. Developed entirely to solidify high-level Object-Oriented concepts.',
    tags: ['Java', 'OOP'],
    category: 'Backend',
    github: 'https://github.com/Sachin-dev07/LibraryManagementSystem',
    demo: '#',
    featured: false,
    color: '#f59e0b',
  },
  {
    id: 6,
    title: 'Bank Account Management',
    description: 'Financial logic simulator utilizing core Java. Safely manages mock account creation, digital deposits, secure withdrawals, and balance inquiries.',
    tags: ['Java', 'Data Structures'],
    category: 'Backend',
    github: 'https://github.com/Sachin-dev07/BankAccountManagementSystem',
    demo: '#',
    featured: false,
    color: '#e23237',
  },
];

const filters = ['All', 'Full Stack', 'Backend', 'Frontend'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <p className="section-sub">Things I've built and shipped</p>

        <div className="project-filters">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
              id={`filter-${f.toLowerCase().replace(' ', '-')}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map((project) => (
            <article key={project.id} className={`project-card card ${project.featured ? 'featured' : ''}`}>
              <div className="project-header" style={{ '--project-color': project.color }}>
                <div className="project-accent-bar" />
                <div className="project-top">
                  <div className="project-icons">
                    <div className="project-dot" style={{ background: project.color }} />
                    <div className="project-dot dot-2" />
                    <div className="project-dot dot-3" />
                  </div>
                  {project.featured && (
                    <span className="featured-badge">
                      <Star size={10} fill="currentColor" /> Featured
                    </span>
                  )}
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                    id={`github-project-${project.id}`}
                    aria-label={`${project.title} GitHub`}
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link project-link-demo"
                    id={`demo-project-${project.id}`}
                    aria-label={`${project.title} Demo`}
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
