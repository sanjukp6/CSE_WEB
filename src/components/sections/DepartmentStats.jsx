import React from 'react';
import { departmentStats } from '../../data/departmentData';
import SectionHeader from '../ui/SectionHeader';
import StatCard from '../ui/StatCard';
import './DepartmentStats.css';

export default function DepartmentStats() {
  return (
    <section className="stats-section section" id="stats">
      <div className="container">
        <SectionHeader
          eyebrow="KEY METRICS"
          title="Department at a Glance"
          description="Key academic and institutional indicators for the Department of Computer Science and Engineering."
          align="center"
        />

        <div className="stats-section__grid">
          {departmentStats.map((stat) => (
            <StatCard
              key={stat.id}
              label={stat.label}
              value={stat.value}
              icon={stat.icon}
              caption={stat.caption}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
