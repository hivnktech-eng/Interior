import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import './PortfolioSection.css';

const projects = [
  {
    id: 'p1',
    number: '001',
    title: 'Casa Luminara',
    location: 'Milan, Italy',
    type: 'Private Residence',
    year: '2024',
    area: '380m²',
    desc: 'A penthouse where stone speaks to light. Travertine walls, floating oak floors, and a curated silence that only luxury space can achieve.',
    palette: ['#d4c5a0', '#8a6840', '#e8dcc8'],
    image: 'https://images.unsplash.com/photo-1600607687930-cebc5a7aba59?q=80&w=1200&auto=format&fit=crop',
    highlight: '#c8a97e',
  },
  {
    id: 'p2',
    number: '002',
    title: 'Studio Blanc',
    location: 'Paris, France',
    type: 'Creative Atelier',
    year: '2024',
    area: '210m²',
    desc: 'White as a canvas. The entire space articulated in material contrast — raw plaster against polished ceramic, silence against abundance.',
    palette: ['#e8e4e0', '#3a3530', '#c0b8b0'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
    highlight: '#d0d0c8',
  },
  {
    id: 'p3',
    number: '003',
    title: 'Villa Meridian',
    location: 'Dubai, UAE',
    type: 'Luxury Villa',
    year: '2023',
    area: '820m²',
    desc: 'Desert light filtered through floor-to-ceiling glass. Where the horizon becomes part of the interior, and materials breathe with the climate.',
    palette: ['#c89060', '#2a2010', '#e8c890'],
    image: 'https://images.unsplash.com/photo-1613490908592-192a549553b6?q=80&w=1200&auto=format&fit=crop',
    highlight: '#d4a060',
  },
  {
    id: 'p4',
    number: '004',
    title: 'The Knoll Retreat',
    location: 'Tokyo, Japan',
    type: 'Zen Residence',
    year: '2023',
    area: '165m²',
    desc: 'Wabi-sabi distilled to its essence. Natural linen, raw cedar, and the meditative quality of space that knows when to be empty.',
    palette: ['#b0a898', '#5a5048', '#d4ccc0'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    highlight: '#b8a888',
  },
  {
    id: 'p5',
    number: '005',
    title: 'Indigo Loft',
    location: 'New York, USA',
    type: 'Urban Loft',
    year: '2024',
    area: '290m²',
    desc: 'Industrial bones, luxury skin. Exposed concrete embraced by hand-stitched leather and gallery lighting that transforms day into night.',
    palette: ['#6080a8', '#1a2030', '#9ab0c8'],
    image: 'https://images.unsplash.com/photo-1512914890251-2f96a9b01446?q=80&w=1200&auto=format&fit=crop',
    highlight: '#7090b8',
  },
  {
    id: 'p6',
    number: '006',
    title: 'Sage House',
    location: 'Sedona, USA',
    type: 'Desert Sanctuary',
    year: '2023',
    area: '440m²',
    desc: 'Red rock meets organic form. Curved adobe walls and hand-glazed terracotta create a space grown from the earth beneath it.',
    palette: ['#a87060', '#3a1810', '#d09080'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    highlight: '#c08870',
  }
];

function ProjectPortal({ project, index }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10%', once: true });

  return (
    <>
      <motion.div
        ref={ref}
        className="portal-card"
        data-hover
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 60, scale: inView ? 1 : 0.96 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.1 }}
        onClick={() => setOpen(true)}
      >
        {/* Visual panel */}
        <div className="portal-visual" style={{ backgroundImage: `url(${project.image})` }}>
          <div className="portal-visual-overlay" />
          {/* Color swatches */}
          <div className="portal-palette">
            {project.palette.map((c, i) => (
              <div key={i} className="swatch" style={{ background: c }} />
            ))}
          </div>

          {/* Geo decoration */}
          <svg className="portal-geo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="70" fill="none" stroke={project.highlight} strokeWidth="0.5" strokeOpacity="0.3" />
            <circle cx="100" cy="100" r="50" fill="none" stroke={project.highlight} strokeWidth="0.5" strokeOpacity="0.15" />
            <line x1="30" y1="100" x2="170" y2="100" stroke={project.highlight} strokeWidth="0.4" strokeOpacity="0.2" />
            <line x1="100" y1="30" x2="100" y2="170" stroke={project.highlight} strokeWidth="0.4" strokeOpacity="0.2" />
          </svg>

          {/* Number */}
          <div className="portal-number" style={{ color: project.highlight }}>
            {project.number}
          </div>

          {/* Hover CTA */}
          <div className="portal-open-hint">
            <span>Open Portal</span>
            <span className="portal-arrow">↗</span>
          </div>
        </div>

        {/* Info */}
        <div className="portal-info">
          <div className="portal-meta">
            <span className="portal-type">{project.type}</span>
            <span className="portal-year">{project.year}</span>
          </div>
          <h3 className="portal-title">{project.title}</h3>
          <p className="portal-location">{project.location} · {project.area}</p>
        </div>
      </motion.div>

      {/* Detail panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="portal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="portal-detail glass-panel"
              initial={{ scale: 0.92, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 40 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Visual banner */}
              <div className="detail-banner" style={{ backgroundImage: `url(${project.image})` }}>
                <div className="detail-banner-overlay" />
                <svg className="detail-geo" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="200" cy="100" r="120" fill="none" stroke={project.highlight} strokeWidth="0.6" strokeOpacity="0.25" />
                  <circle cx="200" cy="100" r="80" fill="none" stroke={project.highlight} strokeWidth="0.5" strokeOpacity="0.15" />
                  <path d="M80 100 L200 20 L320 100 L200 180 Z" fill="none" stroke={project.highlight} strokeWidth="0.4" strokeOpacity="0.2" />
                </svg>
                <h2 className="detail-title" style={{ color: project.highlight }}>{project.title}</h2>
                <div className="detail-palette">
                  {project.palette.map((c, i) => (
                    <div key={i} className="swatch-lg" style={{ background: c }} />
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="detail-content">
                <div className="detail-grid">
                  <div>
                    <p className="detail-label">Location</p>
                    <p className="detail-value">{project.location}</p>
                  </div>
                  <div>
                    <p className="detail-label">Type</p>
                    <p className="detail-value">{project.type}</p>
                  </div>
                  <div>
                    <p className="detail-label">Year</p>
                    <p className="detail-value">{project.year}</p>
                  </div>
                  <div>
                    <p className="detail-label">Area</p>
                    <p className="detail-value">{project.area}</p>
                  </div>
                </div>

                <div className="separator" style={{ margin: '28px 0' }} />

                <p className="detail-desc">{project.desc}</p>

                <div className="detail-actions">
                  <a href="#contact" className="glass-button" data-hover onClick={() => setOpen(false)}>
                    Start Similar Project
                  </a>
                  <button className="detail-close" onClick={() => setOpen(false)} data-hover>
                    Close ×
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function PortfolioSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10%', once: true });

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          className="portfolio-header"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-caption" style={{ color: '#c8a97e', marginBottom: '16px' }}>
            ✦ Portfolio Multiverse
          </p>
          <h2 className="text-ultra" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, color: '#1a1814' }}>
            Worlds
            <br />
            <em style={{ color: '#c8a97e' }}>We Built</em>
          </h2>
          <div className="divider" style={{ margin: '32px 0' }} />
          <p className="text-body" style={{ maxWidth: '460px', color: 'rgba(26,24,20,0.6)', lineHeight: 1.8 }}>
            Each project is a portal into a different dimension of living.
            Click to enter the world.
          </p>
        </motion.div>

        {/* Portal Grid */}
        <div className="portals-grid">
          {projects.map((p, i) => (
            <ProjectPortal key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
