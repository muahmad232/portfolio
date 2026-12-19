import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

// Each element reveals when it enters the viewport, not when its section loads.
const ScrollReveal = ({ children, className = '', delay = 0 }) => {
  const { ref, isVisible } = useScrollAnimation(0.08);
  return (
    <div ref={ref} className={`scroll-reveal ${isVisible ? 'scroll-reveal--visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}>
      {children}
    </div>
  );
};
export default ScrollReveal;
