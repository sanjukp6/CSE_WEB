import React from 'react';
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  Award, 
  ArrowRight 
} from 'lucide-react';
import Card from './Card';
import './ExploreCard.css';

const iconMap = {
  BookOpen,
  Users,
  GraduationCap,
  Briefcase,
  Calendar,
  Award
};

export default function ExploreCard({
  title,
  description,
  icon = "BookOpen",
  href = "#"
}) {
  const IconComponent = iconMap[icon] || BookOpen;

  return (
    <Card className="explore-card" hover={true}>
      <div className="explore-card__top">
        <div className="explore-card__icon-box">
          <IconComponent size={24} className="explore-card__icon" strokeWidth={1.75} />
        </div>
      </div>
      <div className="explore-card__content">
        <h3 className="explore-card__title">{title}</h3>
        <p className="explore-card__description">{description}</p>
      </div>
      <div className="explore-card__footer">
        <a href={href} className="explore-card__link">
          <span>Explore</span>
          <ArrowRight size={16} className="explore-card__arrow" />
        </a>
      </div>
    </Card>
  );
}
