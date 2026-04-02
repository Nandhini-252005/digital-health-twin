import React, { useEffect, useRef, useState } from 'react';
import { User, LogIn } from 'lucide-react';
import Button from '../components/Button';
import gsap from 'gsap';

export default function Auth({ onLogin }) {
  const panelRef = useRef(null);
  const iconRef = useRef(null);
  const titleRef = useRef(null);
  const glitchRef = useRef(null);
  const inputRef = useRef(null);
  const [username, setUsername] = useState('Guest User');
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Panel entrance
      gsap.fromTo(panelRef.current,
        { opacity: 0, y: 60, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out' }
      );

      // Icon pulse entrance
      gsap.fromTo(iconRef.current,
        { scale: 0, rotation: -30, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.7, ease: 'back.out(2)', delay: 0.3 }
      );

      // Icon continuous float
      gsap.to(iconRef.current, {
        y: -8, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1
      });

      // Stagger in text blocks
      gsap.fromTo('.auth-text-block',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.5, ease: 'power2.out' }
      );

      // CRT glitch on title — periodic
      const glitchLoop = setInterval(() => {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 300);
      }, 5000);

      return () => clearInterval(glitchLoop);
    }, panelRef);

    return () => ctx.revert();
  }, []);

  // Input focus glow
  const handleInputFocus = () => {
    gsap.to(inputRef.current, {
      boxShadow: '0 0 0 2px var(--accent-primary), 0 0 20px rgba(0,229,255,0.2)',
      duration: 0.3
    });
  };
  const handleInputBlur = () => {
    gsap.to(inputRef.current, {
      boxShadow: '0 0 0 0px transparent',
      duration: 0.3
    });
  };

  const handleLogin = () => {
    // Exit animation before login
    gsap.to(panelRef.current, {
      scale: 1.04, opacity: 0, y: -30, duration: 0.4, ease: 'power2.in',
      onComplete: () => onLogin(username || 'Guest User')
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div
        ref={panelRef}
        className="glass-panel"
        style={{ padding: '3rem', maxWidth: '400px', width: '100%', textAlign: 'center', opacity: 0 }}
      >
        {/* Animated icon */}
        <div
          ref={iconRef}
          style={{
            background: 'rgba(0,229,255,0.1)',
            width: '80px', height: '80px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 1.5rem',
            border: '1px solid rgba(0,229,255,0.25)',
            position: 'relative',
            cursor: 'default'
          }}
          onMouseEnter={() => gsap.to(iconRef.current, { scale: 1.12, rotate: 8, duration: 0.3, ease: 'back.out(2)' })}
          onMouseLeave={() => gsap.to(iconRef.current, { scale: 1, rotate: 0, duration: 0.4, ease: 'elastic.out(1,0.5)' })}
        >
          <User size={40} color="var(--accent-primary)" />
          {/* Orbiting dot */}
          <div className="orbit-dot" style={{
            position: 'absolute', width: '8px', height: '8px',
            borderRadius: '50%', background: 'var(--accent-secondary)',
            top: '6px', left: '50%', transformOrigin: '0 34px',
            animation: 'orbit 3s linear infinite'
          }} />
        </div>

        <style>{`
          @keyframes orbit {
            from { transform: rotate(0deg) translateX(0); }
            to { transform: rotate(360deg) translateX(0); }
          }
          .glitch-text {
            position: relative;
          }
          .glitch-text.active::before,
          .glitch-text.active::after {
            content: attr(data-text);
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: transparent;
          }
          .glitch-text.active::before {
            color: #ff0080;
            clip: rect(0, 900px, 10px, 0);
            transform: translate(-2px, 0);
            animation: glitch-1 0.2s steps(1) forwards;
          }
          .glitch-text.active::after {
            color: #00e5ff;
            clip: rect(15px, 900px, 40px, 0);
            transform: translate(2px, 0);
            animation: glitch-2 0.2s steps(1) forwards;
          }
          @keyframes glitch-1 {
            0%,100% { clip: rect(0,900px,5px,0); transform: translate(-2px); }
            33% { clip: rect(20px,900px,30px,0); transform: translate(2px); }
            66% { clip: rect(10px,900px,20px,0); transform: translate(-1px); }
          }
          @keyframes glitch-2 {
            0%,100% { clip: rect(30px,900px,50px,0); transform: translate(2px); }
            33% { clip: rect(5px,900px,15px,0); transform: translate(-2px); }
            66% { clip: rect(25px,900px,35px,0); transform: translate(1px); }
          }
        `}</style>

        <div className="auth-text-block">
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Welcome to Your</h2>
          <h1
            ref={glitchRef}
            className={`text-gradient glitch-text ${glitchActive ? 'active' : ''}`}
            data-text="Future Self"
            style={{ fontSize: '2rem', marginBottom: '2rem', display: 'block' }}
          >
            Future Self
          </h1>
        </div>

        <div className="auth-text-block">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '0.9rem' }}>
            Initialize your Digital Health Twin and simulate your lifestyle trajectory.
          </p>
        </div>

        <div className="auth-text-block" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="input-group" style={{ textAlign: 'left', marginBottom: '0' }}>
            <label className="input-label">Username</label>
            <input
              ref={inputRef}
              type="text"
              className="input-control"
              placeholder="Enter your name"
              defaultValue="Guest User"
              onChange={e => setUsername(e.target.value)}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              style={{ transition: 'box-shadow 0.3s' }}
            />
          </div>
          <Button onClick={handleLogin} icon={LogIn} style={{ width: '100%' }}>
            Access Simulation
          </Button>
        </div>
      </div>
    </div>
  );
}
