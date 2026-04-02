import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const STEPS = [
  { label: 'Step 1/3: Analyzing complex lifestyle vectors...', pct: 33 },
  { label: 'Step 2/3: Generating proactive digital twin...', pct: 66 },
  { label: 'Step 3/3: Predicting future trajectory...', pct: 100 },
];

const DATA_LINES = [
  '> Ingesting biometric vectors...',
  '> Normalizing sleep cycle data [OK]',
  '> Cross-referencing cortisol patterns...',
  '> Applying REM deficit model [OK]',
  '> Hydration-cognition matrix loaded',
  '> Stress cascade simulation active...',
  '> Neural pathway degradation: estimating',
  '> Mitochondrial efficiency: 71.4%',
  '> Compiling 30-day cellular projection...',
  '> Twin calibration complete [OK]',
];

export default function Loader({ onFinish }) {
  const ringsRef = useRef(null);
  const pctRef = useRef(null);
  const textRef = useRef(null);
  const feedRef = useRef(null);
  const containerRef = useRef(null);
  const [step, setStep] = useState(0);
  const [feedLines, setFeedLines] = useState([]);
  
  // Guard onFinish against causing dependency loop re-mounts
  const onFinishRef = useRef(onFinish);
  useEffect(() => { onFinishRef.current = onFinish; }, [onFinish]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Container entrance
    gsap.fromTo(containerRef.current,
      { opacity: 0, scale: 0.92 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
    );

    const ctx = gsap.context(() => {
      gsap.to('.ring-outer', { rotation: 360, duration: 1.5, repeat: -1, ease: 'linear' });
      gsap.to('.ring-inner', { rotation: -360, duration: 1, repeat: -1, ease: 'linear' });
      // Pulse glow on rings
      gsap.to('.ring-outer', {
        boxShadow: '0 0 30px rgba(0,229,255,0.5)', duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut'
      });
    }, ringsRef);

    // Percentage counter
    const obj = { val: 0 };
    const countTween = gsap.to(obj, {
      val: 100,
      duration: 4.5,
      ease: 'power1.inOut',
      onUpdate: () => {
        if (pctRef.current) pctRef.current.textContent = Math.round(obj.val) + '%';
      }
    });

    // Step progression
    const t1 = setTimeout(() => {
      setStep(1);
      if (textRef.current) gsap.fromTo(textRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 });
    }, 1500);
    const t2 = setTimeout(() => {
      setStep(2);
      if (textRef.current) gsap.fromTo(textRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 });
    }, 3000);
    
    // Safely fire finish
    const t3 = setTimeout(() => {
      if (onFinishRef.current) onFinishRef.current();
    }, 4500);

    // Streaming data feed safely
    let lineIdx = 0;
    const feedInterval = setInterval(() => {
      if (lineIdx < DATA_LINES.length) {
        const nextLine = DATA_LINES[lineIdx];
        if (nextLine) {
          setFeedLines(prev => [...prev.slice(-6), nextLine]);
        }
        lineIdx++;
      }
    }, 400);

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      clearInterval(feedInterval);
      if (countTween) countTween.kill();
      if (ctx) ctx.revert();
    };
  }, []); // Important: empty dependency array handles strict mode cleanly

  // Scroll feed to bottom when new line added
  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [feedLines]);

  const currentStep = STEPS[step] || STEPS[2];

  return (
    <div
      ref={containerRef}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        height: '70vh', gap: '2rem', opacity: 0
      }}
    >
      {/* Ring assembly */}
      <div ref={ringsRef} style={{ position: 'relative', width: '140px', height: '140px' }}>
        {/* Outer dashed */}
        <div className="ring-outer" style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          border: '4px dashed var(--accent-primary)', borderRadius: '50%', opacity: 0.8
        }} />
        {/* Mid ring */}
        <div style={{
          position: 'absolute', top: '10%', left: '10%', width: '80%', height: '80%',
          border: '1px solid rgba(0,229,255,0.2)', borderRadius: '50%'
        }} />
        {/* Inner spinning */}
        <div className="ring-inner" style={{
          position: 'absolute', top: '15%', left: '15%', width: '70%', height: '70%',
          border: '4px solid var(--accent-secondary)', borderRadius: '50%',
          borderTopColor: 'transparent', borderRightColor: 'transparent'
        }} />
        {/* Center percentage */}
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center'
        }}>
          <div ref={pctRef} style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent-primary)', lineHeight: 1 }}>
            0%
          </div>
        </div>
        {/* Orbiting accent dot */}
        <div style={{
          position: 'absolute', top: '2px', left: '50%', width: '8px', height: '8px',
          borderRadius: '50%', background: 'var(--accent-primary)',
          boxShadow: '0 0 10px var(--accent-primary)',
          transformOrigin: '0 68px',
          animation: 'orbit-loader 1.5s linear infinite'
        }} />
        <style>{`@keyframes orbit-loader { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
      </div>

      {/* Step label */}
      <div ref={textRef} style={{ textAlign: 'center' }}>
        <h3 style={{
          fontSize: '1.15rem', letterSpacing: '0.5px',
          color: 'var(--accent-primary)', marginBottom: '0.5rem'
        }}>
          {currentStep ? currentStep.label : ''}
        </h3>
        {/* Step progress dots */}
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '0.75rem' }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{
              width: i <= step ? '24px' : '8px', height: '8px', borderRadius: '99px',
              background: i <= step ? 'var(--accent-primary)' : 'rgba(255,255,255,0.15)',
              transition: 'all 0.4s ease', boxShadow: i <= step ? '0 0 8px var(--accent-primary)' : 'none'
            }} />
          ))}
        </div>
      </div>

      {/* AI data stream feed */}
      <div style={{
        width: '100%', maxWidth: '480px',
        background: 'rgba(0,0,0,0.35)', borderRadius: '10px',
        border: '1px solid rgba(0,229,255,0.12)', padding: '1rem',
        fontFamily: '"Courier New", monospace', fontSize: '0.75rem',
        color: 'rgba(0,229,255,0.65)', lineHeight: '1.8',
        maxHeight: '160px', overflowY: 'hidden'
      }} ref={feedRef}>
        {feedLines.map((line, i) => {
          if (!line) return null;
          return (
            <div key={i} style={{
              opacity: i === feedLines.length - 1 ? 1 : 0.5,
              color: line.includes('[OK]') ? 'rgba(0,230,118,0.8)' : 'rgba(0,229,255,0.65)',
              animation: i === feedLines.length - 1 ? 'fadeInLine 0.3s ease' : 'none'
            }}>
              {line}
              {i === feedLines.length - 1 && (
                <span style={{ animation: 'blink 0.8s step-end infinite' }}>█</span>
              )}
            </div>
          );
        })}
        <style>{`
          @keyframes fadeInLine { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
          @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        `}</style>
      </div>
    </div>
  );
}
