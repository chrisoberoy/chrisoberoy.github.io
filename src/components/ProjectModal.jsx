import React, { useEffect, useRef } from 'react';
import { CheckCircle2, Layers, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  const handleCancel = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="modal-project-title"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      style={
        project
          ? { '--card-accent': project.accent, '--card-soft': project.accentSoft }
          : undefined
      }
    >
      {project && (
        <div className="dialog-surface">
          <div className="dialog-head">
            <div>
              <span className="dialog-eyebrow">
                {project.index} // {project.subtitle.toUpperCase()}
              </span>
              <h1 id="modal-project-title" className="dialog-title">
                {project.name}
              </h1>
            </div>
            <button
              type="button"
              className="dialog-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p className="dialog-tagline">{project.tagline}</p>
          <p className="dialog-desc">{project.description}</p>

          <div className="dialog-section">
            <div className="dialog-section-label">
              <Layers size={14} aria-hidden="true" />
              <span>ARCHITECTURE &amp; IMPLEMENTATION</span>
            </div>
            <ul className="dialog-arch-list">
              {project.architecture.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dialog-section">
            <div className="dialog-section-label">
              <span>TECHNOLOGY STACK</span>
            </div>
            <div className="project-tags">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
