import React from 'react';
import { ArrowRight, ChevronRight, BookOpen } from 'lucide-react';
import { departmentInfo } from '../../data/departmentData';
import Button from '../ui/Button';
import ImagePlaceholder from '../ui/ImagePlaceholder';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__container">
        <div className="hero__content">
          <h1 className="hero__title">
            {departmentInfo.department}
          </h1>

          <p className="hero__subtitle">
            {departmentInfo.institution}, Davanagere
          </p>

          <p className="hero__description">
            {departmentInfo.heroDescription}
          </p>

          <div className="hero__actions">
            <Button variant="primary" size="lg" as="a" href="#explore">
              <span>Explore Department</span>
              <ArrowRight size={18} />
            </Button>

            <Button variant="outline" size="lg" as="a" href="#about">
              <span>Learn More</span>
            </Button>
          </div>
        </div>

        <div className="hero__visual">
          <ImagePlaceholder 
            aspectRatio="4/3"
            label="Department Visual Container"
            className="hero__image-container"
          />
        </div>
      </div>
    </section>
  );
}
