import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { skillCategories } from '../data/resumeData';

export default function SkillsMatrix() {
  return (
    <section className="section wrap" id="stack">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <div className="section-eyebrow">
            <Code2 size={13} aria-hidden="true" />
            <span>03 / TECHNICAL ARSENAL</span>
          </div>
          <h2>
            Full-spectrum <span className="serif-accent">engineering stack.</span>
          </h2>
        </div>
        <p className="section-desc">
          From low-level C/C++ and hardware-accelerated Android media pipelines
          to React interfaces, Flask/Node APIs, and Scikit-learn ML workflows.
        </p>
      </motion.div>

      <div className="skills-bento">
        {skillCategories.map((group, idx) => (
          <motion.article
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: (idx % 3) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="skill-card-top">
              <span className="skill-index">{group.index}</span>
              <h3>{group.title}</h3>
            </div>
            <div className="skill-pills">
              {group.items.map((skill) => (
                <span className="skill-pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
