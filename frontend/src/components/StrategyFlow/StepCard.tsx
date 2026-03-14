import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { StepCardProps, AnimationType } from '../../types';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import Button from '../ui/Button';

const makeVariants = (index: number): Record<AnimationType, Variants> => {
  const delay = index * 0.12;
  return {
    slideLeft: {
      hidden: { x: -70, opacity: 0 },
      visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut', delay } },
    },
    slideRight: {
      hidden: { x: 70, opacity: 0 },
      visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut', delay } },
    },
    zoomIn: {
      hidden: { scale: 0.8, opacity: 0 },
      visible: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: 'easeOut', delay } },
    },
    flipIn: {
      hidden: { rotateY: 90, opacity: 0 },
      visible: { rotateY: 0, opacity: 1, transition: { duration: 0.65, ease: 'easeOut', delay } },
    },
    rotateIn: {
      hidden: { rotate: -12, y: 36, opacity: 0 },
      visible: { rotate: 0, y: 0, opacity: 1, transition: { duration: 0.55, ease: 'easeOut', delay } },
    },
  };
};

const StepConnector: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div style={{ display: 'flex', justifyContent: 'flex-start', paddingLeft: '48px', height: '32px', overflow: 'hidden' }}>
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={visible ? { height: '100%', opacity: 1 } : { height: 0, opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      style={{ width: '2px', background: 'linear-gradient(180deg, var(--st-teal), var(--st-border))', borderRadius: '1px' }}
    />
  </div>
);

const StepCard: React.FC<StepCardProps> = ({
  step,
  index,
  onInterestClick,
  onVisible,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isIntersecting = useIntersectionObserver(cardRef, { threshold: 0.25 });
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [showDetail, setShowDetail] = useState<boolean>(false);

  const variants = useMemo(() => makeVariants(index), [index]);

  useEffect(() => {
    if (isIntersecting) onVisible(index);
  }, [isIntersecting, index, onVisible]);

  return (
    <motion.div
      ref={cardRef}
      id={`step-${index}`}
      variants={variants[step.animationType]}
      initial="hidden"
      animate={isIntersecting ? 'visible' : 'hidden'}
      onMouseEnter={() => {
        setIsHovered(true);
        setShowDetail(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowDetail(false);
      }}
      style={{
        position: 'relative',
        background: isHovered ? 'var(--st-teal-dim)' : 'var(--st-surface)',
        border: `1px solid ${isHovered ? step.accentColor + '55' : 'var(--st-border)'}`,
        borderLeft: `3px solid ${step.accentColor}`,
        borderRadius: '12px',
        padding: '36px 32px',
        width: '100%',
        transition: 'background 0.3s, border-color 0.3s',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: '24px',
          right: '28px',
          fontFamily: 'Space Grotesk, sans-serif',
          fontSize: 'clamp(36px, 10vw, 64px)',
          fontWeight: 700,
          color: 'var(--st-border)',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        {step.stepNumber}
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '20px',
            border: `1px solid ${step.accentColor}`,
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            color: step.accentColor,
            textTransform: 'uppercase',
          }}
        >
          {step.tag}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
        <span style={{ fontSize: '24px' }}>{step.icon}</span>
        <h3
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '22px',
            fontWeight: 700,
            color: 'var(--st-text)',
            margin: 0,
          }}
        >
          {step.title}
        </h3>
      </div>

      <p style={{ color: 'var(--st-muted)', fontSize: '15px', margin: '0 0 20px 0', lineHeight: 1.6 }}>
        {step.description}
      </p>

      <AnimatePresence>
        {showDetail && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p style={{ color: 'var(--st-text)', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
              {step.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={() => {
          onInterestClick(step);
        }}
        variant="primary"
      >
        Get a Demo
      </Button>
    </motion.div>
  );
};

export default StepCard;
export { StepConnector };
