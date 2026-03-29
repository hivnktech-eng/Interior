import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setScrolled(v > 80));
    return () => unsub();
  }, [scrollY]);

  const navLinks = [
    { label: 'Spaces', href: '#spaces' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Process', href: '#process' },
    { label: 'Studio', href: '#studio' },
  ];

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 4.6, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-inner">
          {/* Logo */}
          <a href="#" className="nav-logo" data-hover>
            <span className="nav-logo-text">HIVNK</span>
            <span className="nav-logo-dot" />
          </a>

          {/* Links */}
          <ul className="nav-links hide-mobile">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4.8 + i * 0.08, duration: 0.6 }}
              >
                <a href={link.href} className="nav-link" data-hover>
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.div
            className="nav-cta hide-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 5.2, duration: 0.6 }}
          >
            <a href="#contact" className="glass-button nav-cta-btn" data-hover>
              Begin Project
            </a>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle hide-desktop"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-hover
          >
            <span className={`menu-line ${menuOpen ? 'open' : ''}`} />
            <span className={`menu-line mid ${menuOpen ? 'open' : ''}`} />
            <span className={`menu-line ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="mobile-menu"
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -20 }}
        style={{ pointerEvents: menuOpen ? 'all' : 'none' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <ul className="mobile-nav-links">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: menuOpen ? 1 : 0, x: menuOpen ? 0 : -20 }}
              transition={{ delay: menuOpen ? i * 0.06 : 0, duration: 0.4 }}
            >
              <a href={link.href} onClick={() => setMenuOpen(false)} data-hover>
                {link.label}
              </a>
            </motion.li>
          ))}
          <li>
            <a href="#contact" className="glass-button" onClick={() => setMenuOpen(false)} data-hover>
              Begin Project
            </a>
          </li>
        </ul>
      </motion.div>
    </>
  );
}
