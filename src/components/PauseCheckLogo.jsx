import React from 'react';

export default function PauseCheckLogo({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L6 9V19.5C6 28.4 11.9 35.8 20 38C28.1 35.8 34 28.4 34 19.5V9L20 3Z"
        fill="#121927"
        stroke="#F59E0B"
        strokeWidth="2.2"
      />
      <rect x="14.5" y="13.5" width="4" height="13" rx="1.5" fill="#F59E0B" />
      <rect x="21.5" y="13.5" width="4" height="13" rx="1.5" fill="#F59E0B" />
    </svg>
  );
}
