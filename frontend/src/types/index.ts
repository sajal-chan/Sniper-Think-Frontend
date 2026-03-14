import React from 'react';

export type AnimationType = 'slideLeft' | 'slideRight' | 'zoomIn' | 'flipIn' | 'rotateIn';

export interface StrategyStep {
  id: number;
  stepNumber: string;
  title: string;
  description: string;
  icon: string;
  accentColor: string;
  animationType: AnimationType;
  detail: string;
  tag: string;
}

export interface InterestFormData {
  name: string;
  email: string;
  selectedStep: string;
}

export interface InterestResponse {
  message: string;
}

export interface IntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
}

export interface StepCardProps {
  step: StrategyStep;
  index: number;
  isActive: boolean;
  onInterestClick: (step: StrategyStep) => void;
  onVisible: (index: number) => void;
}

export interface ProgressIndicatorProps {
  steps: StrategyStep[];
  activeStepIndex: number;
  onStepClick: (index: number) => void;
}

export interface InterestModalProps {
  step: StrategyStep;
  onClose: () => void;
}

export interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
}
