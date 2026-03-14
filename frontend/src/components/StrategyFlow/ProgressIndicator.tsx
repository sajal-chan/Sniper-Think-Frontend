import React, { useState, useEffect } from 'react';
import { ProgressIndicatorProps } from '../../types';

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  steps,
  activeStepIndex,
  onStepClick,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = (): void => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const containerStyle: React.CSSProperties = isMobile
    ? {
        position: 'sticky',
        top: '3px',
        display: 'flex',
        flexDirection: 'row',
        gap: '10px',
        justifyContent: 'center',
        padding: '10px 0',
        background: 'var(--st-bg)',
        zIndex: 9,
      }
    : {
        position: 'fixed',
        right: '28px',
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        zIndex: 50,
      };

  return (
    <div style={containerStyle}>
      {steps.map((step, index) => {
        const isCompleted = index < activeStepIndex;
        const isActive = index === activeStepIndex;

        return (
          <button
            key={step.id}
            onClick={() => onStepClick(index)}
            aria-label={`Go to step ${step.stepNumber}: ${step.title}`}
            title={`${step.stepNumber} — ${step.title}`}
            className={isActive ? 'active-dot' : ''}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              flexShrink: 0,
              background: isCompleted || isActive ? 'var(--st-teal)' : 'var(--st-border)',
              transform: isActive ? 'scale(1.5)' : 'scale(1)',
              transition: 'background 0.3s, transform 0.3s',
              outline: isActive ? '2px solid rgba(0, 201, 167, 0.3)' : 'none',
              outlineOffset: '3px',
            }}
          />
        );
      })}
    </div>
  );
};

export default ProgressIndicator;
