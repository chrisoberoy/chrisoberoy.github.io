import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  Cpu,
  Download,
  Github,
  Linkedin,
  MapPin,
  Pause,
  Play,
  Terminal,
  Zap,
} from 'lucide-react';
import { heroHighlights, profile, tickerItems } from '../data/resumeData';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const heroRef = useRef(null);
  const [tickerPaused, setTickerPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const panelY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.7, 0.15]);

  return (
    <>
      <section className="hero-section" id="home" ref={heroRef}>
        <motion.div
          className="hero-aurora"
          aria-hidden="true"
          style={{ scale: glowScale, opacity: glowOpacity }}
        />
        <div className="hero-grid-bg" aria-hidden="true" />

        <div className="wrap hero-layout">
          <motion.div
            className="hero-copy"
            style={{ y: copyY }}
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div className="status-pill" variants={itemVariants}>
              <span className="status-dot" aria-hidden="true" />
              <span>B.TECH CSE (2023–2027) · OPEN TO ENGINEERING ROLES</span>
            </motion.div>

            <motion.h1 variants={itemVariants}>
              Engineering{' '}
              <span className="text-gradient">high-craft</span>
              <br />
              mobile, web &amp;{' '}
              <span className="serif-accent">intelligent</span> systems.
            </motion.h1>

            <motion.p className="hero-lead" variants={itemVariants}>
              I&apos;m <strong>Krishna Sharma</strong> — a Computer Science
              undergraduate in Vadodara crafting native{' '}
              <strong>Kotlin &amp; Jetpack Compose</strong> architectures,
              hardware-accelerated media pipelines, <strong>MERN</strong> web
              platforms, and applied <strong>AI / RAG</strong> solutions.
            </motion.p>

            <motion.div className="hero-actions" variants={itemVariants}>
              <a className="btn-primary" href="#work">
                <span>Explore Selected Projects</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                className="btn-secondary"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <motion.div className="hero-meta-row" variants={itemVariants}>
              <span className="meta-item">
                <MapPin size={14} aria-hidden="true" />
                {profile.location}
              </span>
              <span className="meta-divider" aria-hidden="true" />
              <div className="hero-social-links">
                <a
                  href={profile.socials[0].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Krishna Sharma on GitHub"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials[1].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Krishna Sharma on LinkedIn"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            style={{ y: panelY }}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dev-console">
              <div className="console-topbar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="console-filename">
                  <Terminal size={12} aria-hidden="true" />
                  krishna.architecture.kt
                </span>
                <span className="console-badge">MVVM · COMPOSE</span>
              </div>

              <div className="console-body">
                <pre className="code-snippet" aria-label="Developer profile summary in Kotlin syntax">
                  <code>
                    <span className="c-kw">data class</span>{' '}
                    <span className="c-type">EngineerProfile</span>(
                    {'\n'}  <span className="c-prop">name</span> ={' '}
                    <span className="c-str">&quot;Krishna Sharma&quot;</span>,
                    {'\n'}  <span className="c-prop">focus</span> = listOf(
                    {'\n'}    <span className="c-str">&quot;Android (Kotlin / Compose)&quot;</span>,
                    {'\n'}    <span className="c-str">&quot;Camera2 / MediaCodec / WebRTC&quot;</span>,
                    {'\n'}    <span className="c-str">&quot;MERN Stack &amp; Applied AI&quot;</span>
                    {'\n'}  ),
                    {'\n'}  <span className="c-prop">dsaSolved</span> ={' '}
                    <span className="c-num">200</span>,{' '}
                    <span className="c-comment">// LeetCode + Java</span>
                    {'\n'}  <span className="c-prop">cgpa</span> ={' '}
                    <span className="c-num">8.1</span>
                    {'\n'})
                  </code>
                </pre>

                <div className="console-metrics">
                  {heroHighlights.map((item) => (
                    <div className="metric-tile" key={item.label}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>

                <div className="console-footer">
                  <span className="console-status">
                    <Cpu size={13} aria-hidden="true" />
                    <span>Hardware HEVC · TFLite · WebRTC · Ethereum</span>
                  </span>
                  <span className="console-ping">
                    <Zap size={12} aria-hidden="true" />
                    <span>{profile.coordinates}</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="ticker-band" aria-label="Core engineering capabilities">
        <div className="ticker-controls">
          <button
            type="button"
            className="ticker-toggle"
            onClick={() => setTickerPaused((p) => !p)}
            aria-label={tickerPaused ? 'Resume capability ticker' : 'Pause capability ticker'}
          >
            {tickerPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            <span>{tickerPaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
        <div className={`ticker-marquee ${tickerPaused ? 'is-paused' : ''}`}>
          <div className="ticker-track">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span className="ticker-item" key={`${item}-${idx}`}>
                <span className="ticker-sep" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
