import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

const Paperclip: React.FC<Props> = ({ className = '', size = 54 }) => {
  return (
    <svg
      className={`paperclip ${className}`}
      width={size}
      height={size * 1.55}
      viewBox="0 0 54 84"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 14.5c0-6.4 5.1-11.5 11.5-11.5S41 8.1 41 14.5V58c0 8.3-6.7 15-15 15s-15-6.7-15-15V22.5c0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5V56"
        stroke="#9aa3ad"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M18 14.5c0-6.4 5.1-11.5 11.5-11.5S41 8.1 41 14.5V58c0 8.3-6.7 15-15 15s-15-6.7-15-15V22.5c0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5V56"
        stroke="#e8edf2"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
};

export default Paperclip;
