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
      {/* Zero-blur GPU-friendly background grid & radial ambient glows */}
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-55" aria-hidden="true" />
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(620px circle at 10% 8%, rgba(37,99,235,0.22), transparent 60%), radial-gradient(560px circle at 92% 38%, rgba(147,51,234,0.18), transparent 60%), radial-gradient(520px circle at 32% 94%, rgba(6,182,212,0.14), transparent 60%)',
        }}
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
