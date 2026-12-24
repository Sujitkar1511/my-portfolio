import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0B1020] text-slate-100">
      <CustomCursor />
      {/* Subtle fixed background grid & ambient glows */}
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none fixed -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-40 h-[460px] w-[460px] rounded-full bg-purple-600/18 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-0 left-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
