import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function AnimatedBackground() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Spawn grid particles (neural net nodes)
    const PARTICLE_COUNT = 60;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const pts = particlesRef.current;

      pts.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      // Draw edges
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,229,255,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        // Mouse-proximity lines
        const mdx = pts[i].x - mouseRef.current.x;
        const mdy = pts[i].y - mouseRef.current.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 160) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
          ctx.strokeStyle = `rgba(112,0,255,${0.25 * (1 - mdist / 160)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Draw nodes
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,255,${p.alpha})`;
        ctx.fill();
      });

      animFrameId = requestAnimationFrame(drawParticles);
    };
    drawParticles();

    const onMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouse);

    // GSAP blobs (keep original + add pulsing glow)
    const ctx2 = gsap.context(() => {
      gsap.to('.blob-1', {
        x: 'random(-100, 100)', y: 'random(-100, 100)', rotation: 360,
        duration: 20, repeat: -1, yoyo: true, ease: 'sine.inOut'
      });
      gsap.to('.blob-2', {
        x: 'random(-150, 150)', y: 'random(-150, 150)',
        duration: 25, repeat: -1, yoyo: true, ease: 'sine.inOut'
      });
      // Breathing pulse on blobs
      gsap.to('.blob-1', {
        scale: 1.15, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut'
      });
      gsap.to('.blob-2', {
        scale: 1.2, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2
      });
      // Scanline overlay subtle scroll
      gsap.to('.scanline-overlay', {
        backgroundPositionY: '100%',
        duration: 8, repeat: -1, ease: 'none'
      });
    }, containerRef);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      ctx2.revert();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, overflow: 'hidden', background: '#0a0a0f' }}
    >
      {/* Particle neural net canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.6 }}
      />

      {/* Scanline CRT overlay */}
      <div
        className="scanline-overlay"
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)',
          backgroundSize: '100% 4px',
          opacity: 0.4
        }}
      />

      {/* Original blobs */}
      <div className="blob-1" style={{
        position: 'absolute', top: '20%', left: '10%', width: '40vw', height: '40vw',
        background: 'radial-gradient(circle, rgba(0,229,255,0.15) 0%, rgba(0,0,0,0) 70%)',
        borderRadius: '50%', filter: 'blur(40px)', transformOrigin: 'center'
      }} />
      <div className="blob-2" style={{
        position: 'absolute', bottom: '10%', right: '10%', width: '35vw', height: '35vw',
        background: 'radial-gradient(circle, rgba(112,0,255,0.15) 0%, rgba(0,0,0,0) 70%)',
        borderRadius: '50%', filter: 'blur(40px)', transformOrigin: 'center'
      }} />
    </div>
  );
}
