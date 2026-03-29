import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const svgRef = useRef(null);
  const [phase, setPhase] = useState('line'); // line → logo → fadeout

  useEffect(() => {
    // Phase 1: Draw the line (1.8s)
    const t1 = setTimeout(() => setPhase('logo'), 1800);
    // Phase 2: Show logo (1.5s)
    const t2 = setTimeout(() => setPhase('fadeout'), 3600);
    // Phase 3: Complete (0.8s transition)
    const t3 = setTimeout(() => onComplete && onComplete(), 4400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient particles */}
          <div className="loading-particles">
            {[...Array(12)].map((_, i) => (
              <div key={i} className={`particle particle-${i}`} />
            ))}
          </div>

          {/* Phase 1: Line draws itself */}
          <AnimatePresence>
            {phase === 'line' && (
              <motion.div
                className="line-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <svg className="line-svg" viewBox="0 0 400 100" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="transparent" />
                      <stop offset="30%" stopColor="#c8a97e" stopOpacity="0.4" />
                      <stop offset="50%" stopColor="#e8d5b5" />
                      <stop offset="70%" stopColor="#c8a97e" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M 0 50 L 400 50"
                    stroke="url(#lineGrad)"
                    strokeWidth="0.8"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  />
                  {/* Room outline emerges from line */}
                  <motion.path
                    d="M 120 50 L 90 20 L 310 20 L 280 50 M 90 20 L 90 80 L 310 80 L 310 20"
                    stroke="#c8a97e"
                    strokeWidth="0.5"
                    fill="none"
                    strokeOpacity="0.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.6 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                  />
                </svg>
                <motion.p
                  className="loading-tagline"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  Initializing Space...
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase 2: Logo appears */}
          <AnimatePresence>
            {(phase === 'logo' || phase === 'fadeout') && (
              <motion.div
                className="logo-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  className="logo-glow-ring"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.h1
                  className="loading-logo"
                  initial={{ filter: 'blur(30px)', opacity: 0, letterSpacing: '0.5em' }}
                  animate={{ filter: 'blur(0px)', opacity: 1, letterSpacing: '0.25em' }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                >
                  HIVNK
                </motion.h1>
                <motion.p
                  className="loading-subtitle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  Spaces That Breathe With You
                </motion.p>

                {/* Progress bar */}
                <motion.div className="loading-bar-wrap">
                  <motion.div
                    className="loading-bar"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
