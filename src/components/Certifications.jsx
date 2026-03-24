import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import './Certifications.css';

const certifications = [
  {
    id: 1,
    name: 'Master DSA W3Grade',
    issuer: 'Google Drive',
    date: 'View PDF',
    color: '#6366f1',
    link: 'https://drive.google.com/drive/folders/1_D1s6Wzoe3hm5UG_EIYbzqTNbxnK7wzY',
    icon: '🏆',
  },
  {
    id: 2,
    name: 'CLOUD COMPUTING NPTEL',
    issuer: 'Google Drive',
    date: 'View PDF',
    color: '#06b6d4',
    link: 'https://drive.google.com/drive/folders/1_D1s6Wzoe3hm5UG_EIYbzqTNbxnK7wzY',
    icon: '☁️',
  },
  {
    id: 3,
    name: 'Angular Web Developer',
    issuer: 'Google Drive',
    date: 'View PDF',
    color: '#e23237',
    link: 'https://drive.google.com/drive/folders/1_D1s6Wzoe3hm5UG_EIYbzqTNbxnK7wzY',
    icon: '💻',
  },
  {
    id: 4,
    name: 'Build Generative AI Apps',
    issuer: 'Google Drive',
    date: 'View PDF',
    color: '#10b981',
    link: 'https://drive.google.com/drive/folders/1_D1s6Wzoe3hm5UG_EIYbzqTNbxnK7wzY',
    icon: '🧠',
  },
  {
    id: 5,
    name: 'ChatGPT-4 Prompt Engineering',
    issuer: 'Google Drive',
    date: 'View PDF',
    color: '#8b5cf6',
    link: 'https://drive.google.com/drive/folders/1_D1s6Wzoe3hm5UG_EIYbzqTNbxnK7wzY',
    icon: '🤖',
  },
  {
    id: 6,
    name: 'Agile Scrum in Practice',
    issuer: 'Google Drive',
    date: 'View PDF',
    color: '#f59e0b',
    link: 'https://drive.google.com/drive/folders/1_D1s6Wzoe3hm5UG_EIYbzqTNbxnK7wzY',
    icon: '👥',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <p className="section-sub">Validated skills and continuous learning</p>

        <div className="certs-grid">
          {certifications.map(cert => (
            <div key={cert.id} className="cert-card card" style={{ '--cert-color': cert.color }}>
              <div className="cert-icon-wrap">
                <span className="cert-emoji">{cert.icon}</span>
              </div>
              <div className="cert-body">
                <h3 className="cert-name">{cert.name}</h3>
                <p className="cert-issuer">
                  <Award size={13} />
                  {cert.issuer}
                </p>
                <p className="cert-date">{cert.date}</p>
              </div>
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="cert-link"
                id={`cert-link-${cert.id}`}
                aria-label={`View ${cert.name} certificate`}
              >
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
