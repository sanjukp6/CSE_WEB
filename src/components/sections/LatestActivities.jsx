import React from 'react';
import { latestActivities } from '../../data/departmentData';
import SectionHeader from '../ui/SectionHeader';
import ActivityCard from '../ui/ActivityCard';
import './LatestActivities.css';

export default function LatestActivities() {
  return (
    <section className="activities-section section" id="activities">
      <div className="container">
        <SectionHeader
          eyebrow="UPDATES & EVENTS"
          title="Latest Activities"
          description="Recent workshops, guest lectures, technical symposiums, and departmental initiatives."
          align="center"
        />

        <div className="activities-section__grid">
          {latestActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              title={activity.title}
              date={activity.date}
              description={activity.description}
              image={activity.image}
              href={`#${activity.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
