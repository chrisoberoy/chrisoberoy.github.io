import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Compass, GraduationCap, Languages, Sparkles } from 'lucide-react';
import {
  achievements,
  additionalInfo,
  education,
  profile,
} from '../data/resumeData';

export default function AboutTimeline() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="journey-band" id="journey">
      <div className="wrap">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="section-eyebrow">
              <GraduationCap size={13} aria-hidden="true" />
              <span>02 / PROFILE &amp; EDUCATION</span>
            </div>
            <h2>
              Built on fundamentals.{' '}
              <span className="serif-accent">Driven by craft.</span>
            </h2>
          </div>
          <p className="section-desc">{profile.summary}</p>
        </motion.div>

        <div className="achievements-bento">
          {achievements.map((item, idx) => (
            <motion.div
              className="achievement-card"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <div className="achievement-metric">{item.metric}</div>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </motion.div>
          ))}
        </div>

        <div className="journey-grid">
          <div className="timeline-column" ref={timelineRef}>
            <div className="column-label">
              <GraduationCap size={14} aria-hidden="true" />
              <span>ACADEMIC TIMELINE</span>
            </div>

            <div className="timeline-wrapper">
              <div className="timeline-track" aria-hidden="true">
                <motion.div
                  className="timeline-fill"
                  style={{ scaleY: spineScaleY }}
                />
              </div>

              <div className="timeline-items">
                {education.map((edu, idx) => (
                  <motion.article
                    className={`timeline-card ${edu.current ? 'is-current' : ''}`}
                    key={edu.degree}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                  >
                    <span className="timeline-node" aria-hidden="true" />
                    <div className="timeline-top">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="timeline-score">{edu.score}</span>
                    </div>
                    <h3>{edu.degree}</h3>
                    <div className="timeline-inst">{edu.institution}</div>
                    <p>{edu.detail}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          <div className="dimensions-column">
            <div className="column-label">
              <Sparkles size={14} aria-hidden="true" />
              <span>BEYOND THE CODEBASE</span>
            </div>

            <motion.div
              className="dimension-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <div className="dimension-head">
                <Award size={16} aria-hidden="true" />
                <h3>Media Codecs &amp; Workflow</h3>
              </div>
              <p>
                Hands-on familiarity with next-gen video codecs, visual effects,
                and collaborative engineering sprints.
              </p>
              <div className="chip-list">
                {additionalInfo.mediaAndProcess.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="dimension-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <div className="dimension-head">
                <Languages size={16} aria-hidden="true" />
                <h3>Languages Known</h3>
              </div>
              <p>Multilingual communicator across engineering &amp; local teams.</p>
              <div className="chip-list">
                {additionalInfo.languages.map((lang) => (
                  <span key={lang}>{lang}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="dimension-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              <div className="dimension-head">
                <Compass size={16} aria-hidden="true" />
                <h3>Sports &amp; Strategy</h3>
              </div>
              <p>Competitive athletics and board strategy that sharpen focus.</p>
              <div className="chip-list">
                {additionalInfo.interests.map((interest) => (
                  <span key={interest}>{interest}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
