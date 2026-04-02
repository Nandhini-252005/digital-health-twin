import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import AnimatedBackground from './components/AnimatedBackground';
import Auth from './pages/Auth';
import InputForm from './pages/InputForm';
import Loader from './pages/Loader';
import Dashboard from './pages/Dashboard';
import { api } from './engine/api';
import gsap from 'gsap';

export default function App() {
  const [view, setView] = useState('auth');
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);
  const mainRef = useRef(null);

  useEffect(() => {
    api.getHistory().then(setHistory);
  }, []);

  // Subtle main content fade on view change
  const transitionView = (nextView) => {
    if (mainRef.current) {
      gsap.fromTo(mainRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      );
    }
    setView(nextView);
  };

  const handleLogin = (username) => {
    setUser(username);
    transitionView('input');
  };

  const startSimulation = async (inputs) => {
    setView('loader');
    const res = await api.simulate(inputs);
    setCurrentResult(res);
  };

  const finishLoading = async () => {
    const newHistory = await api.getHistory();
    setHistory(newHistory);
    transitionView('dashboard');
  };

  const resetFlow = () => {
    transitionView('input');
  };

  return (
    <div className="app-container">
      <AnimatedBackground />
      <Header onLogoClick={() => transitionView('auth')} />
      <main ref={mainRef} className="main-content">
        {view === 'auth' && <Auth onLogin={handleLogin} />}
        {view === 'input' && <InputForm onSimulate={startSimulation} />}
        {view === 'loader' && <Loader onFinish={finishLoading} />}
        {view === 'dashboard' && (
          <Dashboard result={currentResult} history={history} onReset={resetFlow} />
        )}
      </main>
    </div>
  );
}
