import React, { useRef, useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { StrategyStep } from '../../types';
import { strategySteps } from '../../data/strategySteps';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import StepCard, { StepConnector } from './StepCard';
import ProgressIndicator from './ProgressIndicator';
import InterestModal from './InterestModal';

const StrategyFlow: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progress: number = useScrollProgress(sectionRef);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [selectedStep, setSelectedStep] = useState<StrategyStep | null>(null);

  const handleStepVisible = useCallback((index: number): void => {
    setActiveStepIndex(index);
  }, []);

  const handleInterestClick = useCallback((step: StrategyStep): void => {
    setSelectedStep(step);
  }, []);

  const handleModalClose = useCallback((): void => {
    setSelectedStep(null);
  }, []);

  const handleStepClick = useCallback((index: number): void => {
    document.getElementById(`step-${index}`)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ position: 'relative', padding: '80px 0 100px', background: 'var(--st-bg)' }}
    >
      <div style={{ position: 'sticky', top: 0, zIndex: 10, height: '2px', background: 'var(--st-border)' }}>
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            background: 'linear-gradient(90deg, #00C9A7, #3B82F6)',
            transition: 'width 0.05s linear',
            boxShadow: '0 0 8px rgba(0, 201, 167, 0.6)',
          }}
        />
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '0 24px' }}>
        <p
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.15em',
            color: 'var(--st-teal)',
            textTransform: 'uppercase',
            textAlign: 'center',
            marginTop: '48px',
            marginBottom: '16px',
          }}
        >
          OUR PROCESS
        </p>

        <h2
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(28px, 5vw, 46px)',
            fontWeight: 700,
            textAlign: 'center',
            color: 'var(--st-text)',
            marginBottom: '16px',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
          }}
        >
          From scattered systems to{' '}
          <span style={{ color: 'var(--st-teal)' }}>streamlined growth</span>
        </h2>

        <p
          style={{
            textAlign: 'center',
            color: 'var(--st-muted)',
            fontSize: '16px',
            lineHeight: 1.65,
            maxWidth: '520px',
            margin: '0 auto 72px',
          }}
        >
          SniperThink takes your business from data chaos to confident execution — step by step,
          layer by layer.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {strategySteps.map((step, index) => (
            <React.Fragment key={step.id}>
              <StepCard
                step={step}
                index={index}
                isActive={activeStepIndex === index}
                onInterestClick={handleInterestClick}
                onVisible={handleStepVisible}
              />
              {index < strategySteps.length - 1 && (
                <StepConnector visible={activeStepIndex > index} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <ProgressIndicator
        steps={strategySteps}
        activeStepIndex={activeStepIndex}
        onStepClick={handleStepClick}
      />

      <AnimatePresence>
        {selectedStep !== null && (
          <InterestModal
            key="interest-modal"
            step={selectedStep}
            onClose={handleModalClose}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default StrategyFlow;
