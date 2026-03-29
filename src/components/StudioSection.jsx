import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import './StudioSection.css';

export default function StudioSection() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const inView = useInView(containerRef, { margin: '-15%', once: true });
  
  // Parallax effect for the image
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section className="studio-section" id="studio" ref={containerRef}>
      <div className="container">
        
        {/* Header */}
        <motion.div
          className="studio-header"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-caption" style={{ color: '#c8a97e', marginBottom: '16px' }}>✦ The Atelier</p>
          <h2 className="text-ultra" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, color: '#f5f0ea' }}>
            Designing
            <br />
            <em style={{ color: '#c8a97e' }}>Silence</em>
          </h2>
          <div className="divider" style={{ margin: '32px 0 0 0', marginLeft: 0 }} />
        </motion.div>

        <div className="studio-grid">
          
          {/* Left: Manifesto Text */}
          <motion.div 
            className="studio-content"
            ref={textRef}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -40 }}
            transition={{ delay: 0.2, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="studio-title">True luxury is imperceptible.</h3>
            
            <p className="studio-manifesto">
              We do not just design rooms. We sculpt the negative space. Hivnk was founded in Milan on a singular belief: the most profound architectural experiences are felt before they are seen.
            </p>
            
            <p className="studio-manifesto">
              It is the way morning light bends around a curved plaster wall. It is the acoustic silence of a well-proportioned hall. It is the tactile memory of natural stone beneath bare feet. Our atelier brings together master craftspeople and avant-garde designers to build environments that resonate with the human spirit.
            </p>

            <div className="studio-metrics">
              <div className="metric">
                <span className="metric-value">12</span>
                <span className="metric-label">Master Artisans</span>
              </div>
              <div className="metric">
                <span className="metric-value">04</span>
                <span className="metric-label">Global Offices</span>
              </div>
              <div className="metric">
                <span className="metric-value">86</span>
                <span className="metric-label">Awards Won</span>
              </div>
            </div>

            <a href="#contact" className="glass-button studio-cta" data-hover>
              Meet The Founders
            </a>
          </motion.div>

          {/* Right: Parallax Image */}
          <motion.div 
            className="studio-visual-wrap"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.95 }}
            transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="studio-image-container">
              <motion.div 
                className="studio-image"
                style={{ 
                  y, 
                  backgroundImage: 'url(https://images.unsplash.com/photo-1600585154526-990dced4ea0d?q=80&w=1200&auto=format&fit=crop)' 
                }}
              />
              <div className="studio-image-overlay" />
              
              {/* Floating glass badge */}
              <div className="studio-badge glass-panel">
                <svg viewBox="0 0 100 100" className="badge-spin">
                  <path id="textPath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                  <text fill="#c8a97e" fontSize="10.5" letterSpacing="0.2em" fontWeight="300" fontFamily="Inter">
                    <textPath href="#textPath" startOffset="0%">MILAN • PARIS • DUBAI • TOKYO •</textPath>
                  </text>
                </svg>
                <div className="badge-center" />
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
