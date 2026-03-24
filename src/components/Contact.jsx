import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import './Contact.css';

const contactInfo = [
  { icon: <Mail size={20} />, label: 'Email', value: import.meta.env.VITE_CONTACT_EMAIL, href: `mailto:${import.meta.env.VITE_CONTACT_EMAIL}`, id: 'contact-email' },
  { icon: <Phone size={20} />, label: 'Phone', value: import.meta.env.VITE_CONTACT_PHONE, href: `tel:${import.meta.env.VITE_CONTACT_PHONE}`, id: 'contact-phone' },
  { icon: <MapPin size={20} />, label: 'Location', value: 'India', href: null, id: 'contact-location' },
];

const socialLinks = [
  { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com/Sachin-dev07', id: 'contact-github' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sachin-kumar-dev07/', id: 'contact-linkedin' },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 5000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-sub">Let's work together or just say hi!</p>

        <div className="contact-layout">
          <div className="contact-info">
            <div className="card contact-info-card">
              <h3 className="contact-info-title">Let's Connect</h3>
              <p className="contact-info-desc">
                I'm open to freelance opportunities, full-time roles, and exciting collaborations.
                Whether you have a project in mind or just want to say hello, my inbox is always open!
              </p>

              <div className="contact-items">
                {contactInfo.map(item => (
                  <div key={item.id} className="contact-item">
                    <div className="contact-item-icon">{item.icon}</div>
                    <div>
                      <span className="contact-item-label">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="contact-item-value" id={item.id}>{item.value}</a>
                      ) : (
                        <span className="contact-item-value">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-socials">
                {socialLinks.map(s => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-btn"
                    id={s.id}
                    aria-label={s.label}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form 
              className="card contact-form" 
              action={`https://formsubmit.co/${import.meta.env.VITE_CONTACT_EMAIL}`}
              method="POST"
              onSubmit={handleSubmit}
            >
              {/* FormSubmit Configuration */}
              <input type="hidden" name="_subject" value="New message from Portfolio!" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="box" />
              <input type="hidden" name="_next" value="http://localhost:5173/#contact" />

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email-input">Email</label>
                  <input
                    id="contact-email-input"
                    type="email"
                    name="email"
                    className="form-input"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  className="form-input"
                  placeholder="What's this about?"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={5}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={loading}
                id="contact-submit-btn"
              >
                {loading ? (
                  <>
                    <span className="spinner" />
                    Redirecting...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
