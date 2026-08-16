// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './assets/components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import BackToTop from './assets/components/BackToTop';
import ScrollProgress from './assets/components/ScrollProgress';

function App() {
  return (
    <div className="relative">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <BackToTop />
    </div>
  );
}

export default App;