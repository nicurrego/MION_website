
import React from 'react';

// Using a simple SVG for the Origami crane (Orizuru)
export const Origami = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 2 L2 22 L12 18 L22 22 Z"></path>
    <path d="M12 18 L12 2"></path>
  </svg>
);
