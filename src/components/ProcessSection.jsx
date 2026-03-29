import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './ProcessSection.css';

const steps = [
  {
    number: '01',
    title: 'Consult',
    subtitle: 'Discover Your Vision',
    description: 'We begin with an immersive consultation — not a questionnaire, but a conversation. We listen to how you live, how you move, what you dream. Walls take shape in our minds before pencil meets paper.',
    symbol: '◯',
    visual: 'walls',
  },
  {
    number: '02',
    title: 'Design',
    subtitle: 'Material & Light',
    description: 'Every texture is sourced, every shadow planned. We present living mood boards — not static images, but tactile proposals where you can feel the warmth of stone and the weight of fabric.',
    symbol: '◫',
    visual: 'textures',
  },
  {
    number: '03',
    title: 'Execution',
    subtitle: 'Space Comes Alive',
    description: 'Our master craftspeople bring the design to physical reality. We oversee every joint, every seam, every moment where material meets light. Furniture arrives. The space breathes.',
    symbol: '▣',
    visual: 'full',
  },
];

function StepVisual({ step, inView, index }) {
  return (
    <motion.div
      className="step-visual"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.92 }}
      transition={{ delay: index * 0.2 + 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background gradient */}
      <div className={`step-canvas step-canvas-${step.visual}`}>
        {/* Central symbol */}
        <div className="step-symbol">{step.symbol}</div>

        {/* Progressive room elements */}
        {step.visual === 'walls' && (
          <div className="room-stage walls-stage" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop)' }}>
            <div className="room-stage-overlay" />
          </div>
        )}
        {step.visual === 'textures' && (
          <div className="room-stage textures-stage" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop)' }}>
            <div className="room-stage-overlay" />
            <div className="texture-grid">
              {['#c8b090', '#8a6840', '#e0d0c0', '#a09080'].map((c, i) => (
                <div key={i} className="texture-chip" style={{ background: c }} />
              ))}
            </div>
          </div>
        )}
        {step.visual === 'full' && (
          <div className="room-stage full-stage" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1200&auto=format&fit=crop)' }}>
            <div className="room-stage-overlay" />
          </div>
        )}

        {/* Progress dots */}
        <div className="step-progress">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`progress-dot ${i <= index ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { margin: '-10%', once: true });

  return (
    <section className="process-section bg-ivory" ref={sectionRef} id="process">
      <div className="container">
        {/* Header */}
        <motion.div
          className="process-header"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-caption" style={{ color: '#c8a97e', marginBottom: '16px' }}>✦ Architectural Flow</p>
          <h2 className="text-ultra" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, color: '#1a1814' }}>
            How We
            <br />
            <em style={{ color: '#c8a97e' }}>Build Worlds</em>
          </h2>
          <div className="divider" style={{ margin: '28px 0' }} />
        </motion.div>

        {/* Steps */}
        <div className="steps-grid">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className="step-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
              transition={{ delay: i * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <StepVisual step={step} inView={inView} index={i} />

              <div className="step-content">
                <div className="step-number-wrap">
                  <span className="step-number">{step.number}</span>
                  <div className="step-line" />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-subtitle">{step.subtitle}</p>
                <p className="step-description">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="process-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
          transition={{ delay: 0.6, duration: 0.9 }}
        >
          <a href="#contact" className="glass-button" data-hover
            style={{ borderColor: 'rgba(26,24,20,0.25)', color: '#1a1814', background: 'rgba(26,24,20,0.06)' }}>
            Begin Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  );
}
