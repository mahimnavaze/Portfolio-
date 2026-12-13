import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubLogo, LinkedInLogo } from './SkillLogos';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (e, key, value) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formState;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setFeedback(
      `Thanks ${name.trim()}! Your note is ready — feel free to connect on LinkedIn or GitHub as well.`
    );
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">04 / CONTACT</span>
          <h2 className="section-title">
            Let&rsquo;s <span className="serif-italic">Connect</span>
          </h2>
          <p className="section-desc">
            Open to internships, collaborative builds, and meaningful conversations in tech. Reach out on LinkedIn, explore my GitHub, or send a note directly.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-links-col reveal">
            {/* LinkedIn Card */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card linkedin-card"
            >
              <div className="contact-icon-box">
                <LinkedInLogo />
              </div>
              <div className="contact-card-body">
                <span className="contact-platform">LinkedIn</span>
                <span className="contact-handle">{PROFILE.linkedinHandle}</span>
              </div>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="copy-link-btn"
                  onClick={(e) => handleCopy(e, 'linkedin', PROFILE.linkedinUrl)}
                  aria-label="Copy LinkedIn URL"
                  title="Copy LinkedIn URL"
                >
                  {copiedKey === 'linkedin' ? <Check size={14} /> : <Copy size={14} />}
                </button>
                <span className="contact-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card github-card"
            >
              <div className="contact-icon-box">
                <GitHubLogo />
              </div>
              <div className="contact-card-body">
                <span className="contact-platform">GitHub</span>
                <span className="contact-handle">{PROFILE.githubHandle}</span>
              </div>
              <div className="contact-card-actions">
                <button
                  type="button"
                  className="copy-link-btn"
                  onClick={(e) => handleCopy(e, 'github', PROFILE.githubUrl)}
                  aria-label="Copy GitHub URL"
                  title="Copy GitHub URL"
                >
                  {copiedKey === 'github' ? <Check size={14} /> : <Copy size={14} />}
                </button>
                <span className="contact-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="senderName">Name</label>
              <input
                id="senderName"
                name="name"
                type="text"
                placeholder="Your name"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="senderEmail">Email</label>
              <input
                id="senderEmail"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="senderMessage">Message</label>
              <textarea
                id="senderMessage"
                name="message"
                rows={4}
                placeholder="Write a brief message..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <span>Send Message</span>
              <Send size={16} />
            </button>

            {feedback && (
              <p className="form-feedback" role="status" aria-live="polite">
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
