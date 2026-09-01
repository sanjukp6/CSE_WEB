import React from 'react';
import { ImageIcon } from 'lucide-react';
import './ImagePlaceholder.css';

export default function ImagePlaceholder({
  src = null,
  alt = "Image container",
  aspectRatio = "16/9",
  label = "Image will be added",
  className = "",
  style = {},
  caption = null
}) {
  // If an image source is provided in future phases, render the actual image
  if (src) {
    return (
      <div 
        className={`image-container ${className}`}
        style={{ aspectRatio, ...style }}
      >
        <img src={src} alt={alt} className="image-container__img" />
        {caption && <span className="image-container__caption">{caption}</span>}
      </div>
    );
  }

  // Clean, intentional neutral empty state
  return (
    <div 
      className={`image-placeholder ${className}`}
      style={{ aspectRatio, ...style }}
      role="img"
      aria-label={label}
    >
      <div className="image-placeholder__content">
        <div className="image-placeholder__icon-wrap">
          <ImageIcon size={28} className="image-placeholder__icon" strokeWidth={1.5} />
        </div>
        <span className="image-placeholder__label">{label}</span>
      </div>
    </div>
  );
}
