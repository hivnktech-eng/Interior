import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './ContactSection.css';

export default function ContactSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { margin: '-10%', once: true });
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="container">
        {/* Two columns */}
        <div className="contact-grid">
          {/* Left info */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -40 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-caption" style={{ color: '#c8a97e', marginBottom: '20px' }}>✦ Begin Your Journey</p>
            <h2 className="contact-heading">
              Let's Build
              <br />
              <em>Your World</em>
            </h2>
            <div className="divider" style={{ margin: '32px 0', marginLeft: 0 }} />

            <p className="contact-desc">
              We take on a limited number of projects each year to ensure
              every space receives our full attention and craft.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-label">Studio</span>
                <span className="contact-value">Hivnk Design Studio</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Email</span>
                <a href="mailto:hello@hivnk.studio" className="contact-value contact-link" data-hover>
                  hello@hivnk.studio
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-label">Response</span>
                <span className="contact-value">Within 48 hours</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Projects / Year</span>
                <span className="contact-value">Limited to 8</span>
              </div>
            </div>

            {/* Decorative geo */}
            <div className="contact-geo">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="160" height="160">
                <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(200,169,126,0.12)" strokeWidth="1" />
                <circle cx="100" cy="100" r="65" fill="none" stroke="rgba(200,169,126,0.08)" strokeWidth="1" />
                <circle cx="100" cy="100" r="40" fill="none" stroke="rgba(200,169,126,0.06)" strokeWidth="1" />
                <path d="M10 100 L190 100 M100 10 L100 190" stroke="rgba(200,169,126,0.1)" strokeWidth="0.5" />
                <path d="M36 36 L164 164 M164 36 L36 164" stroke="rgba(200,169,126,0.07)" strokeWidth="0.5" />
              </svg>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 40 }}
            transition={{ delay: 0.2, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            {!submitted ? (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Alexandra Stone"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="hello@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="project">Project Type</label>
                  <select
                    id="project"
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select a space...</option>
                    <option>Private Residence</option>
                    <option>Luxury Villa</option>
                    <option>Penthouse</option>
                    <option>Commercial Space</option>
                    <option>Hotel / Hospitality</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="message">Tell Us About Your Vision</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe the space, the feeling you want, and what matters most to you..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="glass-button submit-btn" data-hover id="contact-submit-btn">
                  <span>Send Enquiry</span>
                  <span className="submit-arrow">→</span>
                </button>

                <p className="form-note">
                  All inquiries are handled with complete discretion.
                </p>
              </form>
            ) : (
              <motion.div
                className="form-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="success-icon">✦</div>
                <h3>Thank You, {formData.name.split(' ')[0]}</h3>
                <p>Your enquiry has been received. We'll be in touch within 48 hours to begin our conversation.</p>
                <button className="glass-button" onClick={() => setSubmitted(false)} data-hover>
                  Send Another
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-logo">
              <span>HIVNK</span>
              <span className="footer-dot" />
            </div>
            <p className="footer-tagline">Spaces That Breathe With You</p>
            <p className="footer-copy">© 2024 Hivnk Design Studio. All rights reserved.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
