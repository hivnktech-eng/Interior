import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import './BeforeAfterSection.css';

export default function BeforeAfterSection() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { margin: '-15%', once: true });

  const updateSlider = useCallback((clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setSliderPos(x * 100);
  }, []);

  const onMouseDown = (e) => { setIsDragging(true); updateSlider(e.clientX); };
  const onTouchStart = (e) => { setIsDragging(true); updateSlider(e.touches[0].clientX); };

  useEffect(() => {
    const onUp = () => setIsDragging(false);
    const onMove = (e) => {
      if (!isDragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updateSlider(clientX);
    };
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, [isDragging, updateSlider]);

  /* Before/After room visuals */
  const BeforeRoom = () => (
    <div className="room-render before-room" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1503174971373-b1f69850bded?q=80&w=1200&auto=format&fit=crop)' }}>
      <div className="room-overlay" />
      <div className="room-label-tag before-label">Before</div>
    </div>
  );

  const AfterRoom = () => (
    <div className="room-render after-room" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop)' }}>
      <div className="room-overlay" />
      <div className="room-label-tag after-label">After</div>
    </div>
  );

  return (
    <section className="ba-section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <motion.div
          className="ba-header"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-caption" style={{ color: '#c8a97e', marginBottom: '16px' }}>✦ Time Travel</p>
          <h2 className="text-ultra" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, color: '#f5f0ea' }}>
            Drag to
            <br />
            <em style={{ color: '#c8a97e' }}>Transform</em>
          </h2>
          <div className="divider" style={{ margin: '28px 0' }} />
          <p className="text-body" style={{ maxWidth: '420px', color: 'rgba(248,244,239,0.55)', lineHeight: 1.8 }}>
            Move the slider to travel through time. Watch a space
            transform from raw potential into luxury reality.
          </p>
        </motion.div>

        {/* Slider */}
        <motion.div
          className="ba-slider-wrap"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.96 }}
          transition={{ delay: 0.3, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            ref={containerRef}
            className={`ba-container ${isDragging ? 'dragging' : ''}`}
            onMouseDown={onMouseDown}
            onTouchStart={onTouchStart}
          >
            {/* After (full) */}
            <div className="layer after-layer">
              <AfterRoom />
            </div>

            {/* Before (clipped) */}
            <div
              className="layer before-layer"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <BeforeRoom />
            </div>

            {/* Slider handle */}
            <div
              className="slider-handle"
              style={{ left: `${sliderPos}%` }}
              data-hover
            >
              <div className="slider-line" />
              <div className="slider-grip">
                <svg viewBox="0 0 32 32" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="16" cy="16" r="15.5" stroke="rgba(200,169,126,0.4)" />
                  <path d="M10 16l-4 0M10 16l-3-3M10 16l-3 3" stroke="#c8a97e" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M22 16l4 0M22 16l3-3M22 16l3 3" stroke="#c8a97e" strokeWidth="1.2" strokeLinecap="round" />
                  <circle cx="16" cy="16" r="2" fill="#c8a97e" />
                </svg>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="ba-stats">
            {[
              { label: 'Transformation Time', value: '6 Weeks' },
              { label: 'Materials Sourced', value: '14+' },
              { label: 'Value Increase', value: '3.2×' },
              { label: 'Client Satisfaction', value: '100%' },
            ].map((s) => (
              <motion.div
                key={s.label}
                className="ba-stat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <p className="stat-value">{s.value}</p>
                <p className="stat-label">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
