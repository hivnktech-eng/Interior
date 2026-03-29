import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const orbRef = useRef(null);
  const trailRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });
  const trailPos = useRef({ x: 0, y: 0 });
  const animRef = useRef(null);

  useEffect(() => {
    const orb = orbRef.current;
    const trail = trailRef.current;
    if (!orb || !trail) return;

    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      orb.style.left = e.clientX + 'px';
      orb.style.top = e.clientY + 'px';
    };

    const animate = () => {
      trailPos.current.x += (mouse.current.x - trailPos.current.x) * 0.08;
      trailPos.current.y += (mouse.current.y - trailPos.current.y) * 0.08;
      trail.style.left = trailPos.current.x + 'px';
      trail.style.top = trailPos.current.y + 'px';
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);

    const onEnter = (e) => {
      if (e.target.closest('button, a, [data-hover]')) setIsHovering(true);
    };
    const onLeave = (e) => {
      if (e.target.closest('button, a, [data-hover]')) setIsHovering(false);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onEnter);
    window.addEventListener('mouseout', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onEnter);
      window.removeEventListener('mouseout', onLeave);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <>
      <div ref={orbRef} className={`cursor-orb ${isHovering ? 'hover-state' : ''}`} />
      <div ref={trailRef} className={`cursor-trail ${isHovering ? 'hover-state' : ''}`} />
    </>
  );
}
