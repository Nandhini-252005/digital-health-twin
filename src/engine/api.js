import { simulateFutureSelf } from './SimulationEngine';

export const api = {
  // POST /simulate
  simulate: async (payload) => {
    // The delay is primarily handled gracefully by the Loader UI now
    // But we add a small processing delay conceptually
    await new Promise(resolve => setTimeout(resolve, 200));

    // Retrieve historical DB
    const historyData = localStorage.getItem('dt_health_history');
    let history = historyData ? JSON.parse(historyData) : [];

    const previousSimulation = history.length > 0 ? history[history.length - 1] : null;

    // Run Engine
    const result = simulateFutureSelf(payload, previousSimulation);

    // Memory Storage Limit Logic (Keep last 10)
    history.push(result);
    if (history.length > 10) {
      history = history.slice(history.length - 10);
    }

    localStorage.setItem('dt_health_history', JSON.stringify(history));

    return result;
  },

  // GET /history
  getHistory: async () => {
    await new Promise(resolve => setTimeout(resolve, 100)); // DB latency
    const historyData = localStorage.getItem('dt_health_history');
    return historyData ? JSON.parse(historyData) : [];
  },

  // DELETE /history
  clearMemory: async () => {
    localStorage.removeItem('dt_health_history');
    return [];
  }
};
