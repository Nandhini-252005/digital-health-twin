import React, { useState, useEffect, useRef } from 'react';
import { Moon, Monitor, Droplets, Activity, Settings } from 'lucide-react';
import Button from '../components/Button';
import gsap from 'gsap';

// Live risk preview (heuristic)
function liveRisk(inputs) {
  const sleepScore = Math.max(0, (inputs.sleep < 6 || inputs.sleep > 9) ? 20 : 0);
  const screenScore = Math.min(30, inputs.screenTime * 2);
  const waterScore = Math.max(0, (2.5 - inputs.water) * 10);
  const stressScore = inputs.stress * 4;
  return Math.min(100, Math.round(sleepScore + screenScore + waterScore + stressScore));
}

function riskColor(score) {
  if (score < 35) return 'var(--success)';
  if (score < 65) return '#ffb300';
  return 'var(--error)';
}

export default function InputForm({ onSimulate }) {
  const [inputs, setInputs] = useState({ sleep: 7, screenTime: 6, water: 2, stress: 4 });
  const formRef = useRef(null);
  const riskRef = useRef(null);
  const btnRef = useRef(null);
  const previewRef = useRef(null);
  const scoreRef = useRef(null);
  const prevScore = useRef(liveRisk(inputs));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger entrance
      gsap.fromTo('.input-group',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out', delay: 0.2 }
      );
      gsap.fromTo(formRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      );
      gsap.fromTo(previewRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out', delay: 0.5 }
      );
    }, formRef);
    return () => ctx.revert();
  }, []);

  // Animate risk score change
  useEffect(() => {
    const score = liveRisk(inputs);
    if (scoreRef.current) {
      gsap.to(scoreRef.current, {
        innerHTML: score,
        duration: 0.5,
        snap: { innerHTML: 1 },
        ease: 'power1.out'
      });
      gsap.to(scoreRef.current, {
        color: riskColor(score),
        textShadow: `0 0 16px ${riskColor(score)}`,
        duration: 0.4
      });
    }
    if (riskRef.current) {
      const pct = score;
      gsap.to(riskRef.current, { width: `${pct}%`, duration: 0.5, ease: 'power2.out' });
      gsap.to(riskRef.current, { background: riskColor(score), duration: 0.4 });
    }
    // Flash preview on big change
    if (Math.abs(score - prevScore.current) > 8 && previewRef.current) {
      gsap.fromTo(previewRef.current,
        { scale: 1.03 },
        { scale: 1, duration: 0.3, ease: 'back.out(2)' }
      );
    }
    prevScore.current = score;
  }, [inputs]);

  const handleChange = (e) => {
    const newInputs = { ...inputs, [e.target.name]: Number(e.target.value) };
    setInputs(newInputs);
    // Slider label pulse
    gsap.fromTo(`[data-label="${e.target.name}"]`,
      { scale: 1.1, color: 'var(--accent-primary)' },
      { scale: 1, color: 'var(--text-primary)', duration: 0.3, ease: 'back.out(2)' }
    );
  };

  // Magnetic button hover
  const handleBtnMouseMove = (e) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    gsap.to(btnRef.current, { x: mx * 0.2, y: my * 0.2, duration: 0.3, ease: 'power2.out' });
  };
  const handleBtnMouseLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
  };

  const handleSimulate = () => {
    gsap.to(formRef.current, {
      opacity: 0, y: -30, scale: 0.97, duration: 0.4, ease: 'power2.in',
      onComplete: () => onSimulate(inputs)
    });
  };

  const score = liveRisk(inputs);

  const sliders = [
    { name: 'sleep', icon: <Moon size={18} color="var(--accent-secondary)" />, label: 'Sleep Duration', value: inputs.sleep, unit: 'hrs', min: 2, max: 12, step: 0.5, accent: 'var(--accent-secondary)' },
    { name: 'screenTime', icon: <Monitor size={18} color="var(--accent-primary)" />, label: 'Screen Time', value: inputs.screenTime, unit: 'hrs', min: 0, max: 16, step: 0.5, accent: 'var(--accent-primary)' },
    { name: 'water', icon: <Droplets size={18} color="#00b0ff" />, label: 'Water Intake', value: inputs.water, unit: 'L', min: 0, max: 5, step: 0.25, accent: '#00b0ff' },
    { name: 'stress', icon: <Activity size={18} color="var(--error)" />, label: 'Stress Level', value: inputs.stress, unit: '/ 10', min: 1, max: 10, step: 1, accent: 'var(--error)' },
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '2rem auto', padding: '0 1rem', display: 'grid', gridTemplateColumns: '1fr auto', gap: '1.5rem', alignItems: 'start' }}>
      <div ref={formRef} className="glass-panel" style={{ padding: '2.5rem', opacity: 0 }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Settings color="var(--accent-primary)" />
          Configure Lifestyle Vectors
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          Adjust the parameters below to represent your typical daily habits. The AI engine will simulate the long-term biological logic of these inputs.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
          {sliders.map(s => (
            <div className="input-group" key={s.name} style={{ opacity: 0 }}>
              <label className="input-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {s.icon}
                <span data-label={s.name}>
                  {s.label}: <strong style={{ color: s.accent }}>{s.value} {s.unit}</strong>
                </span>
              </label>
              <input
                type="range" name={s.name} min={s.min} max={s.max} step={s.step}
                value={s.value} onChange={handleChange}
                style={{ width: '100%', accentColor: s.accent, cursor: 'pointer' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                <span>{s.min} {s.unit}</span><span>{s.max} {s.unit}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'right' }}>
          <div
            ref={btnRef}
            style={{ display: 'inline-block' }}
            onMouseMove={handleBtnMouseMove}
            onMouseLeave={handleBtnMouseLeave}
          >
            <Button onClick={handleSimulate}>
              Initialize Simulation
            </Button>
          </div>
        </div>
      </div>

      {/* Live Risk Preview Panel */}
      <div ref={previewRef} className="glass-panel" style={{ padding: '1.5rem', minWidth: '180px', textAlign: 'center', opacity: 0 }}>
        <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
          Live Preview
        </p>
        <div
          ref={scoreRef}
          style={{
            fontSize: '3rem', fontWeight: 700, lineHeight: 1,
            color: riskColor(score),
            textShadow: `0 0 20px ${riskColor(score)}`,
            transition: 'color 0.3s',
            marginBottom: '0.25rem'
          }}
        >
          {score}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>/100 risk</div>

        {/* Risk bar */}
        <div style={{ height: '6px', background: 'rgba(255,255,255,0.07)', borderRadius: '99px', overflow: 'hidden', marginBottom: '1rem' }}>
          <div
            ref={riskRef}
            style={{
              height: '100%', width: `${score}%`,
              background: riskColor(score),
              borderRadius: '99px',
              transition: 'width 0.5s, background 0.4s',
              boxShadow: `0 0 8px ${riskColor(score)}`
            }}
          />
        </div>

        <div style={{
          fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase',
          letterSpacing: '1px',
          color: riskColor(score)
        }}>
          {score < 35 ? 'Stable' : score < 65 ? 'Warning' : 'Critical'}
        </div>

        {/* Mini breakdown dots */}
        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {sliders.map(s => {
            const pct = ((s.value - s.min) / (s.max - s.min)) * 100;
            return (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ flexShrink: 0 }}>{s.icon}</div>
                <div style={{ flex: 1, height: '3px', background: 'rgba(255,255,255,0.07)', borderRadius: '99px', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: s.accent, transition: 'width 0.4s', borderRadius: '99px' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
