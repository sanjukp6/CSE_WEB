import React from 'react';
import { GraduationCap, Users, Briefcase, BookOpen } from 'lucide-react';
import Card from './Card';
import './StatCard.css';

const iconMap = {
  GraduationCap,
  Users,
  Briefcase,
  BookOpen
};

export default function StatCard({
  label,
  value = null,
  icon = "GraduationCap",
  caption = null
}) {
  const IconComponent = iconMap[icon] || GraduationCap;
  const displayValue = value !== null && value !== undefined && value !== "" ? value : "—";

  return (
    <Card className="stat-card" hover={true}>
      <div className="stat-card__header">
        <div className="stat-card__icon-wrap">
          <IconComponent size={22} className="stat-card__icon" strokeWidth={1.75} />
        </div>
      </div>
      <div className="stat-card__body">
        <span className="stat-card__value">{displayValue}</span>
        <h3 className="stat-card__label">{label}</h3>
        {caption && <span className="stat-card__caption">{caption}</span>}
      </div>
    </Card>
  );
}
