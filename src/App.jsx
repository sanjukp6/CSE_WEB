import React from 'react';
import Header from './components/common/Header';
import Hero from './components/sections/Hero';
import AboutDepartment from './components/sections/AboutDepartment';
import DepartmentStats from './components/sections/DepartmentStats';
import ExploreDepartment from './components/sections/ExploreDepartment';
import LatestActivities from './components/sections/LatestActivities';
import Footer from './components/common/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-layout">
      <Header />
      <main className="app-main" id="main-content">
        <Hero />
        <AboutDepartment />
        <DepartmentStats />
        <ExploreDepartment />
        <LatestActivities />
      </main>
      <Footer />
    </div>
  );
}
