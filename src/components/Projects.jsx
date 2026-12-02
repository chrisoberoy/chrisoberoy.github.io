import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Film,
  Globe,
  Image,
  Layers,
  Radio,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { projects } from '../data/resumeData';
import ProjectModal from './ProjectModal';

const categories = ['All', 'Android & Media', 'AI & Blockchain', 'Full-Stack Web'];

function ProjectSchematic({ project }) {
  switch (project.visualType) {
    case 'gallery':
      return (
        <div className="schematic schematic-gallery" aria-hidden="true">
          <div className="sch-chip">
            <Image size={12} />
            <span>TFLite Face Index</span>
          </div>
          <div className="gallery-mosaic">
            <div className="mosaic-tile tall">
              <span className="face-box" />
            </div>
            <div className="mosaic-tile" />
            <div className="mosaic-tile" />
            <div className="mosaic-tile wide">
              <span>TIMELINE · ROOM DB</span>
            </div>
          </div>
        </div>
      );
    case 'recorder':
      return (
        <div className="schematic schematic-recorder" aria-hidden="true">
          <div className="sch-chip">
            <Video size={12} />
            <span>HEVC H.265 · LOCKED CAPTURE</span>
          </div>
          <div className="pipeline-nodes">
            <span>Camera2</span>
            <i />
            <span>MediaCodec</span>
            <i />
            <span>MediaMuxer</span>
          </div>
          <div className="wave-bars">
            {Array.from({ length: 18 }).map((_, idx) => (
              <span key={idx} style={{ '--i': idx }} />
            ))}
          </div>
        </div>
      );
    case 'frames':
      return (
        <div className="schematic schematic-frames" aria-hidden="true">
          <div className="sch-chip">
            <Film size={12} />
            <span>EXOPLAYER · BITMAP POOL</span>
          </div>
          <div className="filmstrip">
            {[1, 2, 3, 4].map((f) => (
              <div className={`frame-cell ${f === 2 ? 'is-selected' : ''}`} key={f}>
                <span>00:0{f}</span>
              </div>
            ))}
          </div>
          <div className="scrubber-track">
            <div className="scrubber-thumb" />
          </div>
        </div>
      );
    case 'blockchain':
      return (
        <div className="schematic schematic-chain" aria-hidden="true">
          <div className="sch-chip">
            <ShieldCheck size={12} />
            <span>ETHEREUM · VERIFIED HASH</span>
          </div>
          <div className="chain-blocks">
            <div className="block-node">0x4A9…E1</div>
            <span className="chain-link" />
            <div className="block-node active">0x8F2…C7</div>
            <span className="chain-link" />
            <div className="block-node">0x1D0…9B</div>
          </div>
        </div>
      );
    case 'cctv':
      return (
        <div className="schematic schematic-cctv" aria-hidden="true">
          <div className="sch-chip">
            <Radio size={12} />
            <span>WEBRTC P2P · LIVE</span>
          </div>
          <div className="cctv-hud">
            <div className="hud-corner tl" />
            <div className="hud-corner tr" />
            <div className="hud-corner bl" />
            <div className="hud-corner br" />
            <div className="hud-reticle" />
            <span className="hud-label">CAM-01 ⇄ VIEWER · CAMERAX</span>
          </div>
        </div>
      );
    default:
      return (
        <div className="schematic schematic-web" aria-hidden="true">
          <div className="sch-chip">
            <Globe size={12} />
            <span>MERN · MULTILINGUAL UI</span>
          </div>
          <div className="browser-mock">
            <div className="browser-pills">
              <span>EN / HI / GU</span>
              <span>₹ SMART FILTER</span>
            </div>
            <div className="browser-cards">
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
      );
  }
}

function ProjectCard({ project, index, onSelect }) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.article
      ref={cardRef}
      className="project-card"
      style={{ '--card-accent': project.accent, '--card-soft': project.accentSoft }}
      onPointerMove={handlePointerMove}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      layout
    >
      <div className="card-spotlight" aria-hidden="true" />
      <div className="project-card-head">
        <span className="project-num">{project.index} // {project.category.toUpperCase()}</span>
        <button
          type="button"
          className="project-inspect-btn"
          onClick={() => onSelect(project)}
          aria-label={`Inspect architecture for ${project.name}`}
        >
          <span>Architecture</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        className="project-visual-btn"
        onClick={() => onSelect(project)}
        aria-label={`Open details for ${project.name}`}
      >
        <ProjectSchematic project={project} />
      </button>

      <div className="project-card-body">
        <div className="project-subtitle">{project.subtitle}</div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.stack.slice(0, 6).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {project.stack.length > 6 && (
            <span className="more-tag">+{project.stack.length - 6}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section className="section wrap" id="work">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div>
          <div className="section-eyebrow">
            <Layers size={13} aria-hidden="true" />
            <span>01 / SELECTED ENGINEERING WORK</span>
          </div>
          <h2>
            Systems I&apos;ve <span className="serif-accent">architected.</span>
          </h2>
        </div>
        <p className="section-desc">
          Production-minded Android media engines, on-device AI workflows,
          blockchain verification, and MERN web platforms. Select any project to
          inspect its architecture.
        </p>
      </motion.div>

      <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          const count =
            cat === 'All'
              ? projects.length
              : projects.filter((p) => p.categories.includes(cat)).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {isActive && (
                <motion.span
                  layoutId="activeFilterPill"
                  className="filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="filter-pill-text">
                {cat} <small>({count})</small>
              </span>
            </button>
          );
        })}
      </div>

      <div className="project-grid">
        {filtered.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <div className="work-footnote">
        <Cpu size={14} aria-hidden="true" />
        <span>
          Click any project card to view technical architecture highlights &amp;
          full stack breakdown.
        </span>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
