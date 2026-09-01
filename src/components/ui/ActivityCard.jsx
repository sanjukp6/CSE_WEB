import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import Card from './Card';
import ImagePlaceholder from './ImagePlaceholder';
import './ActivityCard.css';

export default function ActivityCard({
  title,
  date = null,
  description = null,
  image = null,
  href = "#"
}) {
  const displayDate = date || "—";
  const displayDesc = description || "Details will be announced.";

  return (
    <Card className="activity-card" hover={true}>
      <div className="activity-card__image-wrap">
        <ImagePlaceholder 
          src={image} 
          aspectRatio="16/9"
          label="Activity Image"
        />
      </div>

      <div className="activity-card__body">
        <div className="activity-card__meta">
          <Calendar size={14} className="activity-card__meta-icon" />
          <span className="activity-card__date">{displayDate}</span>
        </div>

        <h3 className="activity-card__title">{title}</h3>
        <p className="activity-card__description">{displayDesc}</p>
      </div>

      <div className="activity-card__footer">
        <a href={href} className="activity-card__link">
          <span>View Details</span>
          <ArrowRight size={15} className="activity-card__arrow" />
        </a>
      </div>
    </Card>
  );
}
