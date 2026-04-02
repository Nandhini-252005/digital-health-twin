/**
 * Upgraded Rule-Based Engine
 */

export const simulateFutureSelf = (inputs, previousSimulation = null) => {
  let riskScore = 0;
  let suggestions = [];
  let timeline = [];
  let badges = [];

  const { sleep, screenTime, water, stress } = inputs;

  // 1. Scoring Logic (0-100 normalized)
  let sleepPenalty = Math.max(0, (7 - sleep) * 8); // e.g. 5hr sleep = 16
  let stressPenalty = Math.max(0, (stress - 4) * 6); // e.g. 8 stress = 24
  let waterPenalty = Math.max(0, (2 - water) * 10); // e.g. 1L = 10
  let screenPenalty = Math.max(0, (screenTime - 5) * 4); // e.g. 10hr = 20

  riskScore = Math.floor(sleepPenalty + stressPenalty + waterPenalty + screenPenalty);
  riskScore = Math.max(0, Math.min(riskScore, 100)); // Enforce 0-100 bounds

  // 2. Status Calculation
  let status = "Stable";
  if (riskScore > 70) status = "Critical";
  else if (riskScore > 30) status = "Warning"; // 31-70 as requested

  // Generate Badges based on performance
  if (sleepPenalty === 0) badges.push("Optimal Rest");
  if (stressPenalty === 0) badges.push("Zen Mind");
  if (waterPenalty === 0) badges.push("Hydration High");
  if (screenPenalty === 0) badges.push("Digital Balanced");

  // 3. Intelligent AI Text Responses (Varied)
  const stableResponses = [
    "Your future self indicates a robust metabolic state. Behavioral patterns suggest optimal cognitive longevity.",
    "Data streams confirm strong physiological resilience. Your proactive routines are paying long-term dividends.",
    "Long-term trajectory shows minimal risk markers. Excellent adherence to biological maintenance."
  ];

  const warningResponses = [
    "Your future self flags moderate cumulative tension. Behavioral patterns suggest looming localized fatigue.",
    "Projections indicate minor, yet sustainable, systemic disruptions. Adjusting recovery vectors is recommended.",
    "Long-term trajectory shows growing physiological debt. Prioritizing rest could prevent a shift into critical zones."
  ];

  const criticalResponses = [
    "Critical alarm: Simulated projections guarantee severe burnout occurrences within the coming months given current metrics.",
    "Your future self shows massive endocrine disruption and neural fatigue. Immediate cessation of high-stress patterns required.",
    "Behavioral patterns suggest imminent systemic crash. Actionable intervention across all parameters is no longer optional."
  ];

  let predictionText = "";
  if (status === "Stable") predictionText = stableResponses[Math.floor(Math.random() * stableResponses.length)];
  else if (status === "Warning") predictionText = warningResponses[Math.floor(Math.random() * warningResponses.length)];
  else predictionText = criticalResponses[Math.floor(Math.random() * criticalResponses.length)];

  // 4. Advanced Suggestion Engine
  if (sleepPenalty > 0) suggestions.push(`Sleep deficit detected. Tapering blue light ${sleep < 5 ? '90' : '30'} minutes prior to bed is advised.`);
  if (stressPenalty > 0) suggestions.push(`Cortisol levels remaining elevated. Schedule ${stress > 8 ? 'two 15-minute' : 'a 5-minute'} neural reset break daily.`);
  if (waterPenalty > 0) suggestions.push(`Cellular dehydration projected. Front-loading water intake required immediately.`);
  if (screenPenalty > 0) suggestions.push(`High probability of optic strain. Activate 20-20-20 rule during prolonged focus blocks.`);
  if (suggestions.length === 0) suggestions.push(`System stable. Maintain active routines to preserve baseline health.`);

  // 5. Future Timeline Generator (Dynamic text depending on exact risk)
  timeline = [
    { 
      day: "Day 7", 
      event: riskScore > 60 ? "Onset of acute minor fatigue and focus degradation." 
           : (riskScore > 30 ? "Minor energy dipping during early afternoons." : "Sustained high energy and clarity.") 
    },
    { 
      day: "Day 14", 
      event: riskScore > 60 ? "Elevated systemic inflammation, degraded sleep quality." 
           : (riskScore > 30 ? "Lingering mental fog requiring artificial stimulation (caffeine, etc)." : "Optimized circadian alignment.") 
    },
    { 
      day: "Day 30", 
      event: status === "Critical" ? "High risk of comprehensive burnout and compromised immune functionality." 
           : (status === "Warning" ? "Functionally capable but operating well below physiological potential." : "High-performing baseline achieved; immunity reinforced.") 
    }
  ];

  // 6. Percentage-based Trend Logic
  let trend = null;
  if (previousSimulation) {
    // Prevent division by zero if previous score was 0
    let prevScore = previousSimulation.riskScore === 0 ? 1 : previousSimulation.riskScore;
    let currScore = riskScore === 0 ? 1 : riskScore;
    
    // Calculate percentage change [(New - Old) / Old] * 100
    let pctChange = Math.round(((currScore - prevScore) / prevScore) * 100);

    if (pctChange > 0) {
      trend = `Your projected risk increased by ${pctChange}% compared to your last simulation.`;
    } else if (pctChange < 0) {
      trend = `Your condition has improved by ${Math.abs(pctChange)}%. Great progress!`;
      badges.push("Improving Trajectory");
    } else {
      trend = "Your biological trajectory reflects no change from previous patterns.";
    }
  }

  // 7. Structured Export
  return {
    riskScore,
    status,
    prediction: predictionText,
    suggestions,
    timeline,
    trend,
    badges,
    inputs,
    timestamp: new Date().toISOString()
  };
};
