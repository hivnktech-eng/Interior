import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import './SpacesSection.css';

/* Mini 3D scene for each room */
function KitchenScene() {
  const g = useRef();
  useFrame((s) => {
    if (g.current) g.current.rotation.y = Math.sin(s.clock.getElapsedTime() * 0.2) * 0.12;
  });
  return (
    <group ref={g}>
      <ambientLight intensity={0.5} color="#f0e8d8" />
      <pointLight position={[2, 3, 2]} intensity={2} color="#ffe0a0" />
      {/* Island */}
      <mesh position={[0, -0.5, 0]} castShadow>
        <boxGeometry args={[3, 0.12, 1.4]} />
        <meshStandardMaterial color="#c8c0b0" roughness={0.2} metalness={0.3} />
      </mesh>
      {/* Counter support */}
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[2.9, 1.1, 1.2]} />
        <meshStandardMaterial color="#e8e0d8" roughness={0.5} />
      </mesh>
      {/* Stools */}
      {[-0.9, 0, 0.9].map((x, i) => (
        <group key={i}>
          <mesh position={[x, -0.7, 0.9]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.08, 16]} />
            <meshStandardMaterial color="#6a4820" roughness={0.5} />
          </mesh>
          <mesh position={[x, -1.05, 0.9]}>
            <cylinderGeometry args={[0.02, 0.02, 0.65, 8]} />
            <meshStandardMaterial color="#8a6838" />
          </mesh>
        </group>
      ))}
      {/* Cabinets back */}
      <mesh position={[0, 0.6, -1.5]}>
        <boxGeometry args={[3.2, 1.6, 0.45]} />
        <meshStandardMaterial color="#f0ece8" roughness={0.7} />
      </mesh>
      {/* Pendant lights */}
      {[-0.7, 0.7].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 1.4, 0]}>
            <cylinderGeometry args={[0.18, 0.25, 0.35, 16, 1, true]} />
            <meshStandardMaterial color="#c8b088" roughness={0.4} side={THREE.DoubleSide} />
          </mesh>
          <pointLight position={[x, 1.2, 0]} intensity={1.2} color="#ffd07a" distance={3} decay={2} />
        </group>
      ))}
    </group>
  );
}

function BedroomScene() {
  const g = useRef();
  useFrame((s) => {
    if (g.current) g.current.rotation.y = Math.sin(s.clock.getElapsedTime() * 0.15 + 1) * 0.1;
  });
  return (
    <group ref={g} position={[0, 0.3, 0]}>
      <ambientLight intensity={0.35} color="#ffe8d8" />
      <pointLight position={[2, 2, 2]} intensity={1.5} color="#ffd0a0" />
      {/* Bed base */}
      <mesh position={[0, -1.0, -0.3]} castShadow>
        <boxGeometry args={[3.2, 0.55, 2.2]} />
        <meshStandardMaterial color="#8a7060" roughness={0.7} />
      </mesh>
      {/* Mattress */}
      <mesh position={[0, -0.67, -0.3]} castShadow>
        <boxGeometry args={[3.0, 0.3, 2.0]} />
        <meshStandardMaterial color="#f5f0ea" roughness={0.9} />
      </mesh>
      {/* Headboard */}
      <mesh position={[0, -0.3, -1.35]} castShadow>
        <boxGeometry args={[3.2, 1.3, 0.15]} />
        <meshStandardMaterial color="#6a4820" roughness={0.6} />
      </mesh>
      {/* Pillows */}
      {[-0.65, 0.65].map((x, i) => (
        <mesh key={i} position={[x, -0.46, -1.0]} castShadow>
          <boxGeometry args={[1.1, 0.3, 0.65]} />
          <meshStandardMaterial color="#ede8e0" roughness={0.95} />
        </mesh>
      ))}
      {/* Duvet */}
      <mesh position={[0, -0.5, 0.1]} castShadow>
        <boxGeometry args={[3.0, 0.22, 1.6]} />
        <meshStandardMaterial color="#c8b8a5" roughness={0.95} />
      </mesh>
      {/* Bedside lamp */}
      <mesh position={[1.9, -0.7, -0.8]}>
        <cylinderGeometry args={[0.15, 0.18, 0.5, 16]} />
        <meshStandardMaterial color="#9a8060" roughness={0.5} />
      </mesh>
      <pointLight position={[1.9, -0.4, -0.8]} intensity={1.0} color="#ffc060" distance={3} decay={2} />
    </group>
  );
}

const scenes = [
  {
    id: 'living',
    label: '01',
    title: 'Living Sanctuary',
    subtitle: 'Where warmth meets intention.',
    description: 'A living space built around natural light, breathing materials, and timeless form. Every element chosen with surgical precision.',
    tags: ['Stone', 'Oak', 'Linen', 'Brass'],
    color: '#c8a97e',
  },
  {
    id: 'kitchen',
    label: '02',
    title: 'Culinary Studio',
    subtitle: 'Where craft meets cuisine.',
    description: 'Kitchen as laboratory. Island as altar. The intersection of function and sculptural beauty, where cooking becomes ceremony.',
    tags: ['Marble', 'Steel', 'Walnut', 'Ceramic'],
    color: '#8aaPa0',
    Scene: KitchenScene,
  },
  {
    id: 'bedroom',
    label: '03',
    title: 'Restful Chamber',
    subtitle: 'Where silence has texture.',
    description: 'A sanctuary designed for deep restoration. Textures that invite stillness, light that understands the body\'s rhythms.',
    tags: ['Linen', 'Cashmere', 'Ebony', 'Dimmer'],
    color: '#a090c8',
    Scene: BedroomScene,
  },
];

function SceneCard({ scene, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px', once: false });

  return (
    <motion.div
      ref={ref}
      className={`scene-card ${index % 2 === 1 ? 'reverse' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0.3 }}
      transition={{ duration: 0.8 }}
    >
      {/* 3D Preview */}
      <motion.div
        className="scene-canvas-wrap"
        initial={{ x: index % 2 === 0 ? -60 : 60, opacity: 0 }}
        animate={{ x: inView ? 0 : (index % 2 === 0 ? -60 : 60), opacity: inView ? 1 : 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.5, 4], fov: 60 }}>
          {scene.Scene ? <scene.Scene /> : <KitchenScene />}
        </Canvas>
        <div className="scene-canvas-overlay" />
        <div className="scene-number-tag">{scene.label}</div>
      </motion.div>

      {/* Text */}
      <motion.div
        className="scene-info"
        initial={{ x: index % 2 === 0 ? 60 : -60, opacity: 0 }}
        animate={{ x: inView ? 0 : (index % 2 === 0 ? 60 : -60), opacity: inView ? 1 : 0 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      >
        <p className="scene-label text-caption" style={{ color: scene.color }}>
          — Scene {scene.label}
        </p>
        <h2 className="scene-title">{scene.title}</h2>
        <p className="scene-subtitle">{scene.subtitle}</p>
        <p className="scene-description">{scene.description}</p>
        <div className="scene-tags">
          {scene.tags.map((tag) => (
            <span key={tag} className="scene-tag">{tag}</span>
          ))}
        </div>
        <a href="#contact" className="glass-button scene-cta" data-hover>
          Explore Space
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function SpacesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-10%', once: true });

  return (
    <section className="spaces-section bg-charcoal" id="spaces">
      <div className="container">
        {/* Header */}
        <motion.div
          ref={ref}
          className="spaces-header"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-caption" style={{ color: '#c8a97e', marginBottom: '16px' }}>
            ✦ The Experience
          </p>
          <h2 className="text-ultra" style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 300, color: '#f5f0ea' }}>
            Move Through
            <br />
            <em style={{ color: '#c8a97e' }}>Space</em>
          </h2>
          <div className="divider" style={{ margin: '32px 0' }} />
          <p className="text-body" style={{ maxWidth: '480px', color: 'rgba(248,244,239,0.6)', lineHeight: 1.8 }}>
            Each room is a chapter. Scroll through curated scenes — living, cooking, sleeping —
            each designed as a complete emotional experience.
          </p>
        </motion.div>

        {/* Scenes */}
        <div className="scenes-list">
          {scenes.map((scene, i) => (
            <SceneCard key={scene.id} scene={scene} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
