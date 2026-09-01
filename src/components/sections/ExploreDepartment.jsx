import React from 'react';
import { exploreModules } from '../../data/departmentData';
import SectionHeader from '../ui/SectionHeader';
import ExploreCard from '../ui/ExploreCard';
import './ExploreDepartment.css';

export default function ExploreDepartment() {
  return (
    <section className="explore-section section section--subtle" id="explore">
      <div className="container">
        <SectionHeader
          eyebrow="NAVIGATE"
          title="Explore CSE Department"
          description="Explore academic programs, faculty profiles, student initiatives, placements, and achievements."
          align="center"
        />

        <div className="explore-section__grid">
          {exploreModules.map((item) => (
            <ExploreCard
              key={item.id}
              title={item.title}
              description={item.description}
              icon={item.icon}
              href={item.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
