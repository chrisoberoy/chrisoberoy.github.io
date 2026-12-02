import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Shield } from 'lucide-react';
import { certifications } from '../data/resumeData';

export default function Credentials() {
  return (
    <section className="section wrap credentials-section" id="credentials">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <div className="section-eyebrow">
            <Shield size={13} aria-hidden="true" />
            <span>04 / VERIFIED CERTIFICATIONS</span>
          </div>
          <h2>
            Continuous <span className="serif-accent">learning &amp; credentials.</span>
          </h2>
        </div>
        <p className="section-desc">
          Industry-backed certifications in Agentic AI, RAG pipelines,
          networking protocols, IoT systems, and advanced Java engineering.
        </p>
      </motion.div>

      <div className="credential-grid">
        {certifications.map((cert, idx) => (
          <motion.article
            className="credential-row"
            key={cert.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
          >
            <div className="credential-issuer">
              <BadgeCheck size={16} aria-hidden="true" />
              <span>{cert.issuer}</span>
            </div>
            <h3>{cert.title}</h3>
            <span className="credential-tag">{cert.tag}</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
