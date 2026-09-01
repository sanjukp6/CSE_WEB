import React from 'react';
import './Button.css';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  href,
  onClick,
  className = '',
  ...props
}) {
  const Component = as === 'a' || href ? 'a' : 'button';
  const buttonClasses = `btn btn--${variant} btn--${size} ${className}`.trim();

  return (
    <Component
      href={href}
      onClick={onClick}
      className={buttonClasses}
      {...props}
    >
      {children}
    </Component>
  );
}
