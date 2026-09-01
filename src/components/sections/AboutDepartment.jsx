import React from 'react';
import { Compass, Target, ArrowRight, UserCheck, Quote } from 'lucide-react';
import { departmentInfo, hodInfo, departmentVision, departmentMission } from '../../data/departmentData';
import SectionHeader from '../ui/SectionHeader';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import Button from '../ui/Button';
import Card from '../ui/Card';
import './AboutDepartment.css';

export default function AboutDepartment() {
  return (
    <section className="about-dept section section--subtle" id="about">
      <div className="container">
        {/* Top: Department Overview */}
        <div className="about-dept__overview">
          <div className="about-dept__content">
            <SectionHeader
              eyebrow="OVERVIEW"
              title="About the Department"
              align="left"
              className="about-dept__header"
            />

            <p className="about-dept__text">
              {departmentInfo.aboutDescription}
            </p>

            <p className="about-dept__subtext">
              The curriculum integrates theoretical computing principles with hands-on laboratory experiences, preparing students to excel in software engineering, emerging technologies, and academic research.
            </p>

            <div className="about-dept__action">
              <Button variant="outline" size="md" as="a" href="#explore">
                <span>Read More</span>
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          <div className="about-dept__visual">
            <ImagePlaceholder 
              aspectRatio="4/3"
              label="Department Overview Visual"
              className="about-dept__image-container"
            />
          </div>
        </div>

        {/* Middle: Head of Department (HOD) Profile */}
        <div className="about-dept__hod-block">
          <Card className="about-dept__hod-card" hover={false}>
            <div className="about-dept__hod-grid">
              <div className="about-dept__hod-photo-col">
                <ImagePlaceholder 
                  src={hodInfo.image}
                  aspectRatio="1/1"
                  label="HOD Photograph"
                  className="about-dept__hod-photo"
                />
              </div>

              <div className="about-dept__hod-info-col">
                <div className="about-dept__hod-badge">
                  <UserCheck size={15} className="about-dept__hod-badge-icon" />
                  <span>HEAD OF DEPARTMENT</span>
                </div>

                <h3 className="about-dept__hod-name">{hodInfo.name}</h3>
                <p className="about-dept__hod-title">{hodInfo.designation}</p>
                <p className="about-dept__hod-dept">{hodInfo.department}</p>
                <p className="about-dept__hod-inst">{hodInfo.institution}</p>

                <div className="about-dept__hod-quote-box">
                  <Quote size={18} className="about-dept__hod-quote-icon" />
                  <p className="about-dept__hod-message">"{hodInfo.message}"</p>
                </div>

                <div className="about-dept__hod-actions">
                  <Button variant="outline" size="sm" as="a" href="#faculty">
                    <span>View Faculty Profile</span>
                    <ArrowRight size={15} />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom: Department Vision & Mission */}
        <div className="about-dept__vm-block">
          <div className="about-dept__vm-header">
            <span className="about-dept__vm-eyebrow">FOUNDATION & PURPOSE</span>
            <h3 className="about-dept__vm-title">Vision & Mission</h3>
          </div>

          <div className="about-dept__vm-grid">
            {/* Vision Card */}
            <Card className="about-dept__vision-card" hover={true}>
              <div className="about-dept__card-header">
                <div className="about-dept__icon-wrap">
                  <Compass size={24} className="about-dept__icon" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="about-dept__card-tag">VISION</span>
                  <h4 className="about-dept__card-title">Department Vision</h4>
                </div>
              </div>
              
              <div className="about-dept__card-body">
                <blockquote className="about-dept__vision-text">
                  "{departmentVision}"
                </blockquote>
              </div>
            </Card>

            {/* Mission Card */}
            <Card className="about-dept__mission-card" hover={true}>
              <div className="about-dept__card-header">
                <div className="about-dept__icon-wrap">
                  <Target size={24} className="about-dept__icon" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="about-dept__card-tag">MISSION</span>
                  <h4 className="about-dept__card-title">Department Mission</h4>
                </div>
              </div>

              <ul className="about-dept__mission-list">
                {departmentMission.map((item, index) => (
                  <li key={index} className="about-dept__mission-item">
                    <div className="about-dept__mission-num">{index + 1}</div>
                    <p className="about-dept__mission-text">{item}</p>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
