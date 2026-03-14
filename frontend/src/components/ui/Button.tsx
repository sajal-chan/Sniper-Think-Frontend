import React from 'react';
import { ButtonProps } from '../../types';
import Loader from './Loader';

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  variant = 'primary',
  disabled = false,
  loading = false,
}) => {
  const isBlocked = disabled || loading;
  const isPrimary = variant === 'primary';

  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '11px 24px',
    borderRadius: '8px',
    border: isPrimary ? 'none' : '1px solid var(--st-teal)',
    cursor: isBlocked ? 'not-allowed' : 'pointer',
    fontFamily: 'Inter, sans-serif',
    fontWeight: 500,
    fontSize: '14px',
    letterSpacing: '0.01em',
    opacity: isBlocked ? 0.55 : 1,
    transition: 'opacity 0.2s, transform 0.15s, box-shadow 0.2s',
    background: isPrimary ? 'var(--st-teal)' : 'transparent',
    color: isPrimary ? '#0A0A0A' : 'var(--st-teal)',
    boxShadow: isPrimary ? '0 0 20px rgba(0, 201, 167, 0.25)' : 'none',
  };

  return (
    <button style={style} onClick={onClick} disabled={isBlocked} aria-busy={loading}>
      {loading && <Loader />}
      {children}
    </button>
  );
};

export default Button;
