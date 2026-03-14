import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { InterestModalProps } from '../../types';
import { registerInterest } from '../../services/api';
import Button from '../ui/Button';

const InterestModal: React.FC<InterestModalProps> = ({ step, onClose }) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [selectedStep] = useState<string>(step.title);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = async (): Promise<void> => {
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    if (!email.trim()) {
      setError('Email is required');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (!selectedStep) {
      setError('Step reference is missing');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      await registerInterest({
        name: name.trim(),
        email: email.trim(),
        selectedStep,
      });
      setSuccess(true);
      setTimeout(() => onClose(), 2200);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    marginBottom: '18px',
    borderRadius: '8px',
    border: '1px solid var(--st-border)',
    background: '#0A0A0A',
    color: 'var(--st-text)',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    transition: 'border-color 0.2s',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '18px',
  };

  const labelTextStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '6px',
    fontSize: '13px',
    fontWeight: 500,
    color: 'var(--st-text)',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(4px)',
        zIndex: 1000,
        padding: '20px',
      }}
    >
      <motion.div
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
        initial={{ y: 80, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 80, opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={{
          background: 'var(--st-surface)',
          border: '1px solid var(--st-border)',
          borderTop: '1px solid rgba(0, 201, 167, 0.3)',
          borderRadius: '16px',
          padding: '40px',
          maxWidth: '480px',
          width: '100%',
          margin: '0 16px',
        }}
      >
        <div style={{ width: '40px', height: '3px', background: 'var(--st-teal)', borderRadius: '2px', marginBottom: '20px' }} />

        <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--st-text)', marginBottom: '12px' }}>
          Book Your Audit Call
        </h3>

        <p style={{ color: 'var(--st-muted)', fontSize: '14px', lineHeight: 1.6, marginBottom: '28px' }}>
          Interested in{' '}
          <span style={{ color: 'var(--st-teal)', fontWeight: 500 }}>{step.title}</span>? Drop your
          details and we'll walk you through it.
        </p>

        <label style={labelStyle}>
          <span style={labelTextStyle}>Full Name</span>
          <input
            type="text"
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            placeholder="Your name"
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span style={labelTextStyle}>Email Address</span>
          <input
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={inputStyle}
          />
        </label>

        <label style={labelStyle}>
          <span style={labelTextStyle}>Interested In</span>
          <input
            type="text"
            value={selectedStep}
            readOnly
            style={{ ...inputStyle, opacity: 0.6, cursor: 'not-allowed' }}
          />
        </label>

        {error !== null && (
          <p role="alert" style={{ color: '#F87171', fontSize: '13px', marginBottom: '16px' }}>
            {error}
          </p>
        )}

        {success && (
          <p role="status" style={{ color: 'var(--st-teal)', fontSize: '13px', marginBottom: '16px' }}>
            ✓ We'll reach out within 24 hours.
          </p>
        )}

        <div style={{ display: 'flex', gap: '12px' }}>
          <Button onClick={handleSubmit} loading={loading} disabled={success}>
            {success ? 'Request Sent!' : 'Book My Audit Call'}
          </Button>
          <Button onClick={onClose} variant="ghost" disabled={loading}>
            Cancel
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default InterestModal;
