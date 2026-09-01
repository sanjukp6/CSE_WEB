import React from 'react';
import './SectionHeader.css';

export default function SectionHeader({
  title,
  eyebrow = null,
  description = null,
  align = 'center',
  className = ''
}) {
  return (
    <div className={`section-header section-header--${align} ${className}`}>
      {eyebrow && (
        <span className="section-header__eyebrow">{eyebrow}</span>
      )}
      <h2 className="section-header__title">{title}</h2>
      {description && (
        <p className="section-header__description">{description}</p>
      )}
      <div className="section-header__line" />
    </div>
  );
}
