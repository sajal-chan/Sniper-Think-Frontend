import React from 'react';

const Loader: React.FC = () => (
  <span
    style={{
      display: 'inline-block',
      width: '14px',
      height: '14px',
      border: '2px solid rgba(0, 201, 167, 0.3)',
      borderTopColor: '#00C9A7',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      flexShrink: 0,
    }}
    aria-label="Loading"
    role="status"
  />
);

export default Loader;
