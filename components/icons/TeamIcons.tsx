
import React from 'react';

interface IconProps {
  className?: string;
}

export const BesiktasIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="white" stroke="black" strokeWidth="4"/>
    <path d="M25 25 L75 25 L75 75 L25 75 Z" fill="black"/>
    <path d="M35 35 L65 35 L65 65 L35 65 Z" fill="white"/>
    <text x="50" y="55" fontFamily="Arial, sans-serif" fontSize="10" fill="black" textAnchor="middle" fontWeight="bold">BJK</text>
  </svg>
);

export const AuroraIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" fill="#FBBF24"/>
  </svg>
);
