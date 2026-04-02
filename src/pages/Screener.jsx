import React, { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

// Mock Questions for Eligibility Prototype
const questions = [
  {
    id: 'age',
    title: 'What is your age group?',
    options: [
      { label: 'Under 18', value: 'under_18' },
      { label: '18 - 40 years', value: '18_40' },
      { label: '41 - 65 years', value: '41_65' },
      { label: 'Over 65 years', value: 'over_65' },
    ]
  },
  {
    id: 'cardio',
    title: 'Have you been previously diagnosed with any cardiovascular conditions?',
    options: [
      { label: 'Yes', value: 'yes' },
      { label: 'No', value: 'no' },
    ]
  },
  {
    id: 'therapy',
    title: 'Are you currently undergoing any form of immunosuppressive therapy?',
    options: [
      { label: 'Yes', value: 'yes' },
      { label: 'No', value: 'no' },
    ]
  }
];

const Screener = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const question = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleSelect = (value) => {
    setAnswers({ ...answers, [question.id]: value });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      evaluateEligibility();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const evaluateEligibility = () => {
    // Arbitrary Prototype Logic:
    // Eligible if: Age is between 18 and 65 AND has cardiovascular condition AND NOT on immunosuppressive therapy
    const isAgeEligible = answers.age === '18_40' || answers.age === '41_65';
    const isCardioEligible = answers.cardio === 'yes';
    const isTherapyEligible = answers.therapy === 'no';

    if (isAgeEligible && isCardioEligible && isTherapyEligible) {
      onComplete('eligible');
    } else {
      onComplete('ineligible');
    }
  };

  return (
    <div className="screener-card glass-panel animate-fade-in">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div style={{ marginBottom: '2rem' }}>
        <span style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
          Step {currentStep + 1} of {questions.length}
        </span>
        <h2 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>{question.title}</h2>
      </div>

      <div style={{ marginBottom: '3rem' }}>
        {question.options.map((option) => (
          <div 
            key={option.value}
            className={`option-card ${answers[question.id] === option.value ? 'selected' : ''}`}
            onClick={() => handleSelect(option.value)}
          >
            <div className="option-icon">
              {answers[question.id] === option.value ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </div>
            <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{option.label}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button 
          variant="outline" 
          onClick={handleBack} 
          disabled={currentStep === 0}
          icon={ArrowLeft}
          className={currentStep === 0 ? "btn-disabled" : ""}
        >
          Back
        </Button>
        <Button 
          onClick={handleNext} 
          disabled={!answers[question.id]}
          icon={currentStep === questions.length - 1 ? null : ArrowRight}
        >
          {currentStep === questions.length - 1 ? 'Submit' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default Screener;
