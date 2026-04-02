import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Clock, Activity, Brain, Award, TrendingDown, TrendingUp, CalendarDays } from 'lucide-react';
import Button from '../components/Button';
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import gsap from 'gsap';

// Typewriter hook
function useTypewriter(text, speed = 28, startDelay = 800) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(delay);
  }, [text, speed, startDelay]);
  return displayed;
}

export default function Dashboard({ result, history, onReset }) {
  const mainRef = useRef(null);
  const sidebarRef = useRef(null);
  const scoreRef = useRef(null);
  const progressBarRef = useRef(null);
  const badgesRef = useRef(null);
  const timelineRef = useRef(null);
  const [hoveredBadge, setHoveredBadge] = useState(null);

  const typedPrediction = useTypewriter(result?.prediction || '', 22, 700);

  if (!result) return null;
  const { riskScore, status, prediction, suggestions, timeline, trend, badges } = result;

  let statusColor = 'var(--success)';
  if (status === 'Warning') statusColor = '#ffb300';
  if (status === 'Critical') statusColor = 'var(--error)';

  const chartData = history.map((item, index) => ({ name: `T-${index + 1}`, risk: item.riskScore }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Panel entrances
      gsap.fromTo(mainRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
      );
      gsap.fromTo(sidebarRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out', delay: 0.2 }
      );

      // Animated risk score counter
      const obj = { val: 0 };
      gsap.to(obj, {
        val: riskScore,
        duration: 1.8,
        ease: 'power2.out',
        delay: 0.4,
        onUpdate: () => {
          if (scoreRef.current) scoreRef.current.textContent = Math.round(obj.val);
        }
      });

      // Risk score glow pulse
      gsap.to(scoreRef.current, {
        textShadow: `0 0 40px ${statusColor}`,
        duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2
      });

      // Progress bar fill
      if (progressBarRef.current) {
        gsap.fromTo(progressBarRef.current,
          { width: '0%' },
          { width: `${riskScore}%`, duration: 1.5, ease: 'power2.out', delay: 0.6 }
        );
      }

      // Badge pop-in stagger
      gsap.fromTo('.badge-item',
        { scale: 0, opacity: 0, rotation: -10 },
        { scale: 1, opacity: 1, rotation: 0, duration: 0.4, stagger: 0.1, ease: 'back.out(2)', delay: 0.8 }
      );

      // Suggestion items slide in
      gsap.fromTo('.suggestion-item',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', delay: 1 }
      );

      // Timeline dots pop in sequentially
      gsap.fromTo('.timeline-point',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, stagger: 0.2, ease: 'back.out(3)', delay: 1.2 }
      );

      // Trend line entrance
      gsap.fromTo('.trend-row',
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5, delay: 0.5 }
      );
    });

    return () => ctx.revert();
  }, [riskScore, statusColor]);

  const handleReset = () => {
    gsap.to([mainRef.current, sidebarRef.current], {
      opacity: 0, y: -20, duration: 0.35, stagger: 0.07, ease: 'power2.in',
      onComplete: onReset
    });
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1rem', display: 'grid', gridTemplateColumns: '7fr 3fr', gap: '2rem' }}>

      {/* Main Results Dashboard */}
      <div ref={mainRef} className="glass-panel" style={{ padding: '2rem', opacity: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Digital Twin Projection</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Advanced long-term biological modeling</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: statusColor }}>
              <span ref={scoreRef}>0</span>
              <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>/100</span>
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: statusColor }}>
              Status: {status}
            </div>
          </div>
        </div>

        {/* Risk bar */}
        <div style={{ height: '5px', background: 'rgba(255,255,255,0.07)', borderRadius: '99px', overflow: 'hidden', marginBottom: '1.5rem' }}>
          <div
            ref={progressBarRef}
            style={{
              height: '100%', width: '0%', background: statusColor,
              borderRadius: '99px', boxShadow: `0 0 10px ${statusColor}`
            }}
          />
        </div>

        {/* Trend */}
        {trend && (
          <div className="trend-row" style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem',
            fontSize: '0.9rem', opacity: 0,
            color: trend.includes('decreased') ? 'var(--success)' : (trend.includes('increased') ? 'var(--error)' : 'var(--text-secondary)')
          }}>
            {trend.includes('decreased') ? <TrendingDown size={18} /> : (trend.includes('increased') ? <TrendingUp size={18} /> : <Activity size={18} />)}
            {trend}
          </div>
        )}

        {/* Badges */}
        <div ref={badgesRef} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {badges.map((badge, i) => (
            <span
              key={i}
              className="badge-item"
              onMouseEnter={(e) => {
                setHoveredBadge(i);
                gsap.to(e.currentTarget, { scale: 1.12, y: -3, duration: 0.2, ease: 'back.out(2)' });
              }}
              onMouseLeave={(e) => {
                setHoveredBadge(null);
                gsap.to(e.currentTarget, { scale: 1, y: 0, duration: 0.3, ease: 'elastic.out(1,0.5)' });
              }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.3rem',
                background: 'rgba(0,229,255,0.1)', border: '1px solid var(--accent-primary)',
                color: 'var(--accent-primary)', padding: '0.35rem 0.8rem',
                borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600,
                cursor: 'default', opacity: 0, transformOrigin: 'center'
              }}
            >
              <Award size={14} /> {badge}
            </span>
          ))}
        </div>

        {/* Typewriter AI Prediction */}
        <div style={{
          padding: '1.5rem',
          background: 'rgba(0,0,0,0.2)', borderRadius: '12px',
          borderLeft: `4px solid ${statusColor}`, marginBottom: '2rem',
          minHeight: '80px', position: 'relative'
        }}>
          <p style={{ fontSize: '1.05rem', lineHeight: '1.6', margin: 0 }}>
            "{typedPrediction}
            <span style={{ animation: 'blink-cursor 0.7s step-end infinite', borderRight: '2px solid var(--accent-primary)', marginLeft: '1px' }} />
            "
          </p>
          <style>{`@keyframes blink-cursor { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {/* Suggestions */}
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
              <Brain size={18} /> AI Prescriptive Logic
            </h4>
            <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem', listStyle: 'none', padding: 0 }}>
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  className="suggestion-item"
                  style={{
                    display: 'flex', gap: '0.5rem', alignItems: 'flex-start',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '8px', opacity: 0,
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={e => gsap.to(e.currentTarget, { background: 'rgba(0,229,255,0.05)', x: 4, duration: 0.2 })}
                  onMouseLeave={e => gsap.to(e.currentTarget, { background: 'transparent', x: 0, duration: 0.3 })}
                >
                  <span style={{ color: 'var(--accent-primary)', marginTop: '2px', flexShrink: 0 }}>›</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Timeline */}
          <div>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-secondary)' }}>
              <CalendarDays size={18} /> Future Timeline Map
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderLeft: '2px solid rgba(255,255,255,0.1)', paddingLeft: '1rem', marginLeft: '0.5rem' }}>
              {timeline.map((point, i) => (
                <div
                  key={i}
                  className="timeline-point"
                  style={{ position: 'relative', opacity: 0 }}
                  onMouseEnter={e => gsap.to(e.currentTarget, { x: 4, duration: 0.2 })}
                  onMouseLeave={e => gsap.to(e.currentTarget, { x: 0, duration: 0.3 })}
                >
                  <div style={{
                    position: 'absolute', left: '-1.35rem', top: '0.2rem',
                    width: '10px', height: '10px', borderRadius: '50%',
                    background: 'var(--accent-secondary)',
                    boxShadow: '0 0 8px var(--accent-secondary)',
                    animation: `pulse-dot ${1.5 + i * 0.3}s ease-in-out infinite alternate`
                  }} />
                  <style>{`@keyframes pulse-dot { from{opacity:0.5;transform:scale(0.8)} to{opacity:1;transform:scale(1.2)} }`}</style>
                  <strong style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-primary)' }}>{point.day}</strong>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{point.event}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Button variant="outline" onClick={handleReset} icon={ArrowLeft}>
          Calibrate New Vectors
        </Button>
      </div>

      {/* Memory & Trend Sidebar */}
      <div ref={sidebarRef} className="glass-panel" style={{ padding: '1.5rem', maxHeight: '700px', display: 'flex', flexDirection: 'column', opacity: 0 }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>
          <Clock size={16} /> Simulation Memory
        </h3>

        {chartData.length > 0 && (
          <div style={{ width: '100%', height: '100px', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.1)', borderRadius: '8px', padding: '0.5rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line type="monotone" dataKey="risk" stroke="var(--accent-primary)" strokeWidth={2} dot={{ r: 3, fill: 'var(--accent-secondary)' }} animationDuration={1200} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: 'none', borderRadius: '8px' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {history.length <= 1 ? (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Historical trend lines will activate after multiple simulations.</p>
        ) : (
          <div style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '0.5rem' }}>
            {[...history].reverse().map((item, i) => {
              const date = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              return (
                <div
                  key={i}
                  style={{
                    padding: '0.75rem', background: 'rgba(255,255,255,0.03)',
                    borderRadius: '8px', border: '1px solid var(--border-color)', fontSize: '0.85rem',
                    transition: 'border-color 0.2s, background 0.2s', cursor: 'default'
                  }}
                  onMouseEnter={e => {
                    gsap.to(e.currentTarget, { borderColor: 'rgba(0,229,255,0.3)', background: 'rgba(0,229,255,0.04)', duration: 0.2 });
                  }}
                  onMouseLeave={e => {
                    gsap.to(e.currentTarget, { borderColor: 'var(--border-color)', background: 'rgba(255,255,255,0.03)', duration: 0.3 });
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{date}</span>
                    <span style={{ fontWeight: 'bold', color: item.status === 'Critical' ? 'var(--error)' : 'white' }}>Risk: {item.riskScore}</span>
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    Stat: {item.status} | Badges: {item.badges.length}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
