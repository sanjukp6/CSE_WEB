import React from 'react';
import './Card.css';

export default function Card({
  children,
  className = '',
  hover = true,
  onClick,
  ...props
}) {
  const cardClasses = `academic-card ${hover ? 'academic-card--hover' : ''} ${className}`.trim();

  return (
    <div className={cardClasses} onClick={onClick} {...props}>
      {children}
    </div>
  );
}
