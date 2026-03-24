import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    id: 1,
    role: 'Virtual Intern (Team Lead)',
    company: 'INFOSYS',
    duration: 'Jan 2026 - Present',
    location: 'Remote',
    type: 'Internship',
    color: '#6366f1',
    description: [
      'Led team coordination, task allocation, and project execution to deliver solutions within deadlines.',
    ],
    tech: ['Teamflow', 'Leadership', 'Project Execution'],
  },
];

const training = [
  {
    id: 1,
    title: 'Master DSA with Java',
    provider: 'Summer Training',
    duration: 'Jun 2025 - Aug 2025',
    color: '#10b981',
    highlights: [
      'Master DSA training in Java/C++',
      'Implementation-focused practice on optimized algorithms',
      'Focus on problem-solving techniques',
    ],
  },
  {
    id: 2,
    title: 'B.Tech in Computer Science',
    provider: 'Lovely Professional University',
    duration: 'Currently Pursuing',
    color: '#06b6d4',
    highlights: ['CGPA: 6.97 / 10', 'Phagwara, Punjab'],
  },
  {
    id: 3,
    title: 'Diploma in Computer Science & Tech',
    provider: 'KPS Institute of Polytechnic',
    duration: 'Jun 2021 - Jul 2024',
    color: '#8b5cf6',
    highlights: ['CGPA: 7.3 / 10', 'Dhaniakhali, India'],
  },
  {
    id: 4,
    title: 'Matriculation',
    provider: 'High School Akbarpur',
    duration: 'Feb 2020 - Mar 2021',
    color: '#f59e0b',
    highlights: ['Percentage: 67.4%', 'Bihar, India'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title">Experience & Training</h2>
        <p className="section-sub">My professional journey and continuous learning</p>

        <div className="experience-layout">
          <div className="experience-left">
            <h3 className="exp-sub-title">
              <Briefcase size={18} />
              Work Experience
            </h3>

            <div className="exp-timeline">
              {experiences.map((exp, i) => (
                <div
                  key={exp.id}
                  className="exp-item"
                  style={{ '--exp-color': exp.color }}
                >
                  <div className="exp-dot" />
                  {i < experiences.length - 1 && <div className="exp-line" />}

                  <div className="exp-content card">
                    <div className="exp-header">
                      <div>
                        <h4 className="exp-role">{exp.role}</h4>
                        <p className="exp-company">{exp.company}</p>
                      </div>
                      <span className="exp-type-badge">{exp.type}</span>
                    </div>

                    <div className="exp-meta">
                      <span className="exp-meta-item">
                        <Calendar size={13} />
                        {exp.duration}
                      </span>
                      <span className="exp-meta-item">
                        <MapPin size={13} />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="exp-bullets">
                      {exp.description.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>

                    <div className="exp-tech">
                      {exp.tech.map(t => (
                        <span key={t} className="exp-tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="experience-right">
            <h3 className="exp-sub-title">
              📚 Education & Training
            </h3>

            <div className="training-cards">
              {training.map(item => (
                <div key={item.id} className="card training-card" style={{ '--train-color': item.color }}>
                  <div className="training-accent" />
                  <h4 className="training-title">{item.title}</h4>
                  <p className="training-provider">{item.provider}</p>
                  <p className="training-duration">{item.duration}</p>
                  <ul className="training-highlights">
                    {item.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
