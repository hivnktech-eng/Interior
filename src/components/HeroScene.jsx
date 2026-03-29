import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { motion, useInView } from 'framer-motion';
import * as THREE from 'three';
import './HeroScene.css';

/* ── 3D Room Scene ── */
function Room({ mousePos }) {
  const groupRef = useRef();
  const lightRef = useRef();
  const pointRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Slow cinematic dolly forward
    groupRef.current.position.z = Math.sin(t * 0.04) * 0.3 - t * 0.008;
    if (groupRef.current.position.z < -2) groupRef.current.position.z = -2;

    // Mouse camera tilt
    const targetX = mousePos.current.y * 0.25;
    const targetY = -mousePos.current.x * 0.2;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.03;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.03;

    // Light follows mouse
    if (pointRef.current) {
      pointRef.current.position.x += (mousePos.current.x * 4 - pointRef.current.position.x) * 0.05;
      pointRef.current.position.y += (-mousePos.current.y * 3 + 2 - pointRef.current.position.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ambient */}
      <ambientLight intensity={0.3} color="#f5e8d5" />
      
      {/* Main warm directional light */}
      <directionalLight
        ref={lightRef}
        position={[5, 8, 5]}
        intensity={1.2}
        color="#f0d8b0"
        castShadow
      />

      {/* Mouse-following point light */}
      <pointLight
        ref={pointRef}
        position={[0, 2, 2]}
        intensity={2.5}
        color="#e8c88a"
        distance={12}
        decay={2}
      />

      {/* Rim light */}
      <pointLight position={[-6, 2, -2]} intensity={0.6} color="#c8e0f0" />

      {/* ── FLOOR ── */}
      <mesh position={[0, -1.5, 0]} receiveShadow>
        <boxGeometry args={[14, 0.08, 10]} />
        <meshStandardMaterial
          color="#c8b89a"
          roughness={0.3}
          metalness={0.1}
          envMapIntensity={0.5}
        />
      </mesh>

      {/* ── BACK WALL ── */}
      <mesh position={[0, 1.5, -5]} receiveShadow>
        <boxGeometry args={[14, 6, 0.08]} />
        <meshStandardMaterial color="#f0e8e0" roughness={0.9} />
      </mesh>

      {/* ── LEFT WALL ── */}
      <mesh position={[-7, 1.5, 0]} receiveShadow>
        <boxGeometry args={[0.08, 6, 10]} />
        <meshStandardMaterial color="#ede5dc" roughness={0.9} />
      </mesh>

      {/* ── CEILING ── */}
      <mesh position={[0, 4.5, 0]}>
        <boxGeometry args={[14, 0.08, 10]} />
        <meshStandardMaterial color="#f5f0ea" roughness={1} />
      </mesh>

      {/* ── SOFA ── */}
      {/* Base */}
      <mesh position={[-1, -0.9, -1.5]} castShadow>
        <boxGeometry args={[3.5, 0.45, 1.4]} />
        <meshStandardMaterial color="#b0956e" roughness={0.8} metalness={0.0} />
      </mesh>
      {/* Back cushion */}
      <mesh position={[-1, -0.35, -2.15]} castShadow>
        <boxGeometry args={[3.5, 1.0, 0.45]} />
        <meshStandardMaterial color="#a08555" roughness={0.75} />
      </mesh>
      {/* Seat cushions */}
      <mesh position={[-2.3, -0.58, -1.45]} castShadow>
        <boxGeometry args={[1.4, 0.25, 1.2]} />
        <meshStandardMaterial color="#c4a87a" roughness={0.7} />
      </mesh>
      <mesh position={[0.3, -0.58, -1.45]} castShadow>
        <boxGeometry args={[1.4, 0.25, 1.2]} />
        <meshStandardMaterial color="#c4a87a" roughness={0.7} />
      </mesh>
      {/* Arms */}
      <mesh position={[-2.9, -0.68, -1.5]} castShadow>
        <boxGeometry args={[0.3, 0.6, 1.4]} />
        <meshStandardMaterial color="#9a7845" roughness={0.7} />
      </mesh>
      <mesh position={[0.9, -0.68, -1.5]} castShadow>
        <boxGeometry args={[0.3, 0.6, 1.4]} />
        <meshStandardMaterial color="#9a7845" roughness={0.7} />
      </mesh>

      {/* ── COFFEE TABLE ── */}
      <mesh position={[-1, -1.18, 0.2]} castShadow>
        <boxGeometry args={[2.0, 0.06, 0.9]} />
        <meshStandardMaterial color="#8c6a40" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* Table legs */}
      {[[-0.8, 0.7], [-0.8, -0.3], [0.8, -0.3], [0.8, 0.7]].map(([x, z], i) => (
        <mesh key={i} position={[-1 + x * 0.72, -1.42, 0.2 + z * 0.62]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.5, 8]} />
          <meshStandardMaterial color="#6a4820" roughness={0.4} metalness={0.2} />
        </mesh>
      ))}

      {/* ── FLOOR LAMP ── */}
      {/* Base */}
      <mesh position={[2.5, -1.45, -2.5]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 0.05, 16]} />
        <meshStandardMaterial color="#8a7060" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* Pole */}
      <mesh position={[2.5, 0.0, -2.5]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 3.0, 8]} />
        <meshStandardMaterial color="#c8b090" roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Shade */}
      <mesh position={[2.5, 1.6, -2.5]} castShadow>
        <coneGeometry args={[0.4, 0.7, 16, 1, true]} />
        <meshStandardMaterial color="#f0dfc0" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Lamp glow */}
      <pointLight position={[2.5, 1.3, -2.5]} intensity={1.5} color="#f0c860" distance={4} decay={2} />

      {/* ── WINDOW ── */}
      {/* Frame */}
      <mesh position={[-6.9, 1.5, 0]} castShadow>
        <boxGeometry args={[0.1, 3, 3.5]} />
        <meshStandardMaterial color="#e8d8c0" roughness={0.6} />
      </mesh>
      {/* Window glass */}
      <mesh position={[-6.85, 1.5, 0]}>
        <boxGeometry args={[0.04, 2.8, 3.3]} />
        <meshStandardMaterial color="#d0e8f8" transparent opacity={0.25} roughness={0.05} metalness={0.1} />
      </mesh>
      {/* Window light beam */}
      <directionalLight position={[-10, 2, 0]} intensity={0.8} color="#e8f0f8" />

      {/* ── DECORATIVE PLANT ── */}
      <mesh position={[3.2, -1.1, -4.0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.8, 12]} />
        <meshStandardMaterial color="#8a6040" roughness={0.9} />
      </mesh>
      <mesh position={[3.2, -0.5, -4.0]} castShadow>
        <sphereGeometry args={[0.45, 12, 12]} />
        <meshStandardMaterial color="#688050" roughness={0.9} />
      </mesh>
      <mesh position={[3.0, -0.35, -3.85]} castShadow>
        <sphereGeometry args={[0.3, 10, 10]} />
        <meshStandardMaterial color="#7a9060" roughness={0.9} />
      </mesh>

      {/* ── WALL ART ── */}
      <mesh position={[1.5, 1.5, -4.96]} castShadow>
        <boxGeometry args={[1.5, 1.0, 0.04]} />
        <meshStandardMaterial color="#2a2015" roughness={0.8} />
      </mesh>
      <mesh position={[1.5, 1.5, -4.93]}>
        <boxGeometry args={[1.35, 0.88, 0.02]} />
        <meshStandardMaterial color="#d4c0a0" roughness={0.7} />
      </mesh>

      {/* ── RUG ── */}
      <mesh position={[-1, -1.45, -0.8]} rotation={[-Math.PI / 2, 0, 0.1]}>
        <circleGeometry args={[1.8, 32]} />
        <meshStandardMaterial color="#c0a070" roughness={1} />
      </mesh>

      {/* ── SIDE TABLE ── */}
      <mesh position={[1.6, -1.1, -2.3]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 16]} />
        <meshStandardMaterial color="#6a4820" roughness={0.4} metalness={0.15} />
      </mesh>
      <mesh position={[1.6, -1.32, -2.3]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial color="#8a6838" roughness={0.4} />
      </mesh>

      {/* ── BOOKSHELF ── */}
      <mesh position={[5.5, 0.0, -4.96]} castShadow>
        <boxGeometry args={[1.6, 4, 0.45]} />
        <meshStandardMaterial color="#5a3c20" roughness={0.8} />
      </mesh>
      {/* Books */}
      {[[-0.4, 1.2], [0.0, 0.8], [0.35, 1.4], [-0.15, 1.6], [0.2, 1.0]].map(([x, h], i) => (
        <mesh key={i} position={[5.4 + x, (i % 3) * 1.3 - 1.0, -4.76]} castShadow>
          <boxGeometry args={[0.12, h, 0.35]} />
          <meshStandardMaterial
            color={['#8a1a1a', '#1a4a8a', '#3a6a3a', '#8a681a', '#6a2a8a'][i]}
            roughness={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Camera DOF Effect ── */
function CameraController() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 0.5, 5);
    camera.fov = 65;
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

/* ── Main Hero Component ── */
export default function HeroScene({ visible }) {
  const mousePos = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(null);
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { margin: "0px 0px 500px 0px" });

  useEffect(() => {
    const onMove = (e) => {
      mousePos.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    
    if (!isInView) return;
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [isInView]);

  return (
    <section className="hero-section" ref={heroRef} id="hero">
      {/* 3D Canvas */}
      <div className="hero-canvas-wrap">
        <Canvas
          frameloop={isInView ? 'always' : 'demand'}
          shadows
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        >
          <CameraController />
          <fog attach="fog" args={['#1a1410', 8, 20]} />
          <Room mousePos={mousePos} />
        </Canvas>
      </div>

      {/* Vignette overlay */}
      <div className="hero-vignette" />

      {/* Depth-of-field blur edges */}
      <div className="hero-dof" />

      {/* Hero Content */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        {/* Label */}
        <motion.p
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          ✦ Luxury Interior Design Studio
        </motion.p>

        {/* Main heading */}
        <motion.h1
          className="hero-heading"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 60 }}
          transition={{ delay: 0.7, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-line">Spaces</span>
          <span className="hero-line italic">That Breathe</span>
          <span className="hero-line">With You</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          className="hero-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: visible ? 1 : 0 }}
          transition={{ delay: 1.2, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtext */}
        <motion.p
          className="hero-subtext"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: visible ? 0.7 : 0, y: visible ? 0 : 20 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          Architecture that exists before the walls are built.
          <br />Enter a dimension where space is designed before it exists.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="hero-cta-group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 30 }}
          transition={{ delay: 1.7, duration: 0.8 }}
        >
          <a href="#spaces" className="glass-button hero-cta-primary" data-hover id="enter-experience-btn">
            <span className="cta-arrow">→</span>
            Enter Experience
          </a>
          <a href="#portfolio" className="hero-cta-secondary" data-hover>
            View Portfolio
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: visible ? 1 : 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <div className="scroll-line" />
          <span>Scroll to Explore</span>
        </motion.div>
      </motion.div>

      {/* Corner decorations */}
      <div className="hero-corner hero-corner-tl" />
      <div className="hero-corner hero-corner-br" />
    </section>
  );
}
