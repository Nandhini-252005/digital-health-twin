import React from 'react';
import { Activity } from 'lucide-react';

const Header = ({ onLogoClick }) => {
  return (
    <header className="header animate-fade-in" style={{ padding: '1rem 0' }}>
      <div 
        className="logo" 
        onClick={onLogoClick}
        style={{ cursor: 'pointer' }}
      >
        <Activity color="var(--accent-primary)" size={32} />
        <span className="text-gradient" style={{ fontSize: '1.4rem' }}>Digital Health Twin</span>
      </div>
      <nav>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Future Self Simulator 1.0
        </div>
      </nav>
    </header>
  );
};

export default Header;
