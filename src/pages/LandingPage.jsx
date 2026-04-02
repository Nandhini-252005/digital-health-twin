import React from 'react';
import { ArrowRight, ShieldCheck, ClipboardList, Activity } from 'lucide-react';
import Button from '../components/Button';

const LandingPage = ({ onStart }) => {
  return (
    <div className="landing-page" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div className="animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'rgba(0, 229, 255, 0.1)', padding: '1.5rem', borderRadius: '50%', boxShadow: '0 0 30px rgba(0, 229, 255, 0.2)' }}>
            <Activity size={48} color="var(--accent-primary)" />
          </div>
        </div>
        
        <h1 style={{ fontSize: '3rem', lineHeight: '1.2', marginBottom: '1.5rem' }}>
          Advancing Healthcare Through <span className="text-gradient">Innovative Trials</span>
        </h1>
        
        <p style={{ fontSize: '1.25rem', marginBottom: '3rem', color: 'var(--text-secondary)' }}>
          Join our specialized care programs to get early access to next-generation treatments. Quick, secure, and private pre-screening process.
        </p>
        
        <div style={{ marginBottom: '3rem' }}>
          <Button onClick={onStart} icon={ArrowRight}>
            Check Eligibility Now
          </Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '4rem', textAlign: 'left' }} className="animate-fade-in delay-200">
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <ShieldCheck size={32} color="var(--accent-secondary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.25rem' }}>Secure & Private</h3>
          <p style={{ fontSize: '0.9rem' }}>Your data is encrypted and is solely used to determine eligibility for ongoing specialized programs.</p>
        </div>
        
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <ClipboardList size={32} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.25rem' }}>Quick Assessment</h3>
          <p style={{ fontSize: '0.9rem' }}>Our 3-step questionnaire takes less than 2 minutes to complete and provides immediate feedback.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
