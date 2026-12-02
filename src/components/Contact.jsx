import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Globe2,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { profile } from '../data/resumeData';

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Codolio: Globe2,
};

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  return (
    <section className="contact-band" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <Mail size={13} aria-hidden="true" />
            <span>05 / LET&apos;S BUILD TOGETHER</span>
          </div>

          <h2>
            Ready to engineer <br />
            something <span className="serif-accent">remarkable.</span>
          </h2>

          <p className="contact-lead">
            Open to software engineering internships, Android / Kotlin builds,
            full-stack product collaborations, and applied AI roles.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <div className="contact-card-label">
                <Mail size={15} aria-hidden="true" />
                <span>EMAIL</span>
              </div>
              <a className="contact-value" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(profile.email, 'email')}
                aria-label="Copy email address"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-card-label">
                <Phone size={15} aria-hidden="true" />
                <span>PHONE</span>
              </div>
              <a className="contact-value" href={profile.phoneHref}>
                {profile.phone}
              </a>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy(profile.phone, 'phone')}
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-card">
              <div className="contact-card-label">
                <MapPin size={15} aria-hidden="true" />
                <span>LOCATION</span>
              </div>
              <span className="contact-value">{profile.location}</span>
              <a
                className="copy-btn"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={13} aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="contact-socials">
            {profile.socials.map((soc) => {
              const Icon = socialIcons[soc.label] || Globe2;
              return (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{soc.label}</span>
                  <small>{soc.handle}</small>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
