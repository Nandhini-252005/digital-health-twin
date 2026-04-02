import React from 'react';
import { CheckCircle, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';
import Button from '../components/Button';

const Result = ({ result, onReset }) => {
  const isEligible = result === 'eligible';

  return (
    <div className="glass-panel animate-fade-in" style={{ maxWidth: '600px', margin: '2rem auto', padding: '3rem 2rem', textAlign: 'center' }}>
      <div className={`result-icon-wrapper ${isEligible ? 'success' : 'info'}`}>
        {isEligible ? <CheckCircle size={40} /> : <AlertCircle size={40} />}
      </div>
      
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        {isEligible ? 'You Are Eligible!' : 'Alternative Program Available'}
      </h2>
      
      <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
        {isEligible 
          ? 'Based on your preliminary responses, you meet the initial criteria for our specialized cardiovascular trial program. A specialist will be assigned to review your case shortly.'
          : 'Although your responses indicate you are not a fit for our current immediate clinical trial, your health matters to us. Please fill out the form below to be added to our alternative care programs and future waitlists.'
        }
      </p>

      {isEligible ? (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', background: 'rgba(0, 230, 118, 0.05)', borderColor: 'rgba(0, 230, 118, 0.2)' }}>
          <h4 style={{ color: 'var(--success)', marginBottom: '0.5rem' }}>Next Steps</h4>
          <p style={{ fontSize: '0.9rem' }}>Check your email within 24 hours for access to your dedicated patient portal where you can schedule your first consultation.</p>
        </div>
      ) : (
        <div style={{ marginBottom: '2.5rem' }}>
          <Button 
            onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLS.../viewform', '_blank')}
            icon={ExternalLink}
          >
            Open Alternative Care Form
          </Button>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
            A secure Google Form will open in a new tab to collect your contact preferences safely.
          </p>
        </div>
      )}

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem', marginTop: '1rem' }}>
        <Button variant="outline" onClick={onReset} icon={RefreshCw}>
          Start Over
        </Button>
      </div>
    </div>
  );
};

export default Result;
