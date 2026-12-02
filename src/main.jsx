import React from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import Projects from './components/Projects';
import AboutTimeline from './components/AboutTimeline';
import SkillsMatrix from './components/SkillsMatrix';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import { profile } from './data/resumeData';
import './style.css';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="ambient-noise" aria-hidden="true" />
        <ScrollProgress />
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Projects />
          <AboutTimeline />
          <SkillsMatrix />
          <Credentials />
          <Contact />
        </main>
        <footer className="site-footer wrap">
          <a className="brand" href="#home">
            <span className="brand-badge" aria-hidden="true">
              KS
            </span>
            <span className="footer-name">{profile.name}</span>
          </a>
          <span className="footer-copy">
            Engineered with React &amp; Motion · © {new Date().getFullYear()}
          </span>
          <a className="back-top" href="#home">
            Back to top ↑
          </a>
        </footer>
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<App />);
