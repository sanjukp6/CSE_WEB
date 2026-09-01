import React from 'react';
import { Compass, Target, CheckCircle2 } from 'lucide-react';
import { departmentVision, departmentMission } from '../../data/departmentData';
import SectionHeader from '../ui/SectionHeader';
import Card from '../ui/Card';
import './VisionMission.css';

export default function VisionMission() {
  return (
    <section className="vision-mission-section section" id="vision-mission">
      <div className="container">
        <SectionHeader
          eyebrow="FOUNDATION & PURPOSE"
          title="Vision & Mission"
          description="Guiding principles driving academic excellence, innovation, and ethical leadership in the Department of Computer Science and Engineering."
          align="center"
        />

        <div className="vision-mission__grid">
          {/* Vision Card */}
          <Card className="vision-card" hover={true}>
            <div className="vision-card__header">
              <div className="vision-card__icon-wrap">
                <Compass size={26} className="vision-card__icon" strokeWidth={1.75} />
              </div>
              <div>
                <span className="vision-card__eyebrow">OUR ASPIRATION</span>
                <h3 className="vision-card__title">Department Vision</h3>
              </div>
            </div>
            
            <div className="vision-card__body">
              <p className="vision-card__quote">
                "{departmentVision}"
              </p>
            </div>
          </Card>

          {/* Mission Card */}
          <Card className="mission-card" hover={true}>
            <div className="mission-card__header">
              <div className="mission-card__icon-wrap">
                <Target size={26} className="mission-card__icon" strokeWidth={1.75} />
              </div>
              <div>
                <span className="mission-card__eyebrow">OUR COMMITMENT</span>
                <h3 className="mission-card__title">Department Mission</h3>
              </div>
            </div>

            <ul className="mission-card__list">
              {departmentMission.map((item, index) => (
                <li key={index} className="mission-card__item">
                  <div className="mission-card__num">{index + 1}</div>
                  <p className="mission-card__text">{item}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
