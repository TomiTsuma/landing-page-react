import React, { useState, useEffect, useCallback } from 'react';

const Tour = ({ steps, run, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(run);
  const [position, setPosition] = useState({});

  const stopTour = useCallback(() => {
    setIsRunning(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    setIsRunning(run);
    if (run) {
      setCurrentStep(0);
    }
  }, [run]);

  useEffect(() => {
    if (isRunning && steps[currentStep]) {
      const targetElement = document.querySelector(steps[currentStep].target);
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        setPosition({
          top: rect.bottom + window.scrollY + 10,
          left: rect.left + window.scrollX,
        });
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        stopTour(); // Target not found
      }
    }
  }, [isRunning, currentStep, steps, stopTour]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      stopTour();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (!isRunning || !steps[currentStep]) {
    return null;
  }

  const tourStepStyle = {
    position: 'absolute',
    top: `${position.top}px`,
    left: `${position.left}px`,
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 0 15px rgba(0, 0, 0, 0.2)',
    zIndex: 10000,
    maxWidth: '300px',
  };

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 9999,
  };

  return (
    <>
      <div style={overlayStyle} onClick={stopTour}></div>
      <div style={tourStepStyle}>
        <p>{steps[currentStep].content}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
          <button onClick={handlePrev} disabled={currentStep === 0} className="btn btn-sm btn-secondary">Previous</button>
          <button onClick={handleNext} className="btn btn-sm btn-primary">
            {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
        <button onClick={stopTour} style={{ position: 'absolute', top: '10px', right: '10px', background: 'none', border: 'none', fontSize: '1.2rem' }}>&times;</button>
      </div>
    </>
  );
};

export default Tour;
