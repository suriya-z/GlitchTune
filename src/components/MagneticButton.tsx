import React, { useRef, MouseEvent, ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
  style?: React.CSSProperties;
}

export default function MagneticButton({ children, className = '', onClick, strength = 0.3, style }: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    btn.style.setProperty('--ripple-x', `${px}%`);
    btn.style.setProperty('--ripple-y', `${py}%`);
  };

  const handleMouseLeave = () => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.style.transform = '';
  };

  return (
    <button
      ref={btnRef}
      className={`gt-btn-ripple gt-btn-glow gt-btn-shine gt-btn-arrow-slide transition-transform duration-300 ease-out ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
}
