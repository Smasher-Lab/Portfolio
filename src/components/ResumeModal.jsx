import React from "react";
import { placementData } from "../data/placementData";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { personal, education, skills, projects, achievements } = placementData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-modal-overlay" onClick={onClose}>
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Resume Preview</h2>
          <div className="modal-actions">
            <button className="print-btn" onClick={handlePrint}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ marginRight: "6px" }}>
                <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>
              </svg>
              Print / Save PDF
            </button>
            <button className="close-btn" onClick={onClose}>&times;</button>
          </div>
        </div>

        <div className="resume-paper" id="resume-print-area">
          {/* Header */}
          <div className="resume-header">
            <h1>{personal.name}</h1>
            <p className="resume-subtitle">{personal.title}</p>
            <div className="resume-contact-info">
              <span>{personal.email}</span> &bull; 
              <span> {personal.location}</span> &bull; 
              <a href={personal.linkedin} target="_blank" rel="noreferrer"> LinkedIn</a> &bull; 
              <a href={personal.github} target="_blank" rel="noreferrer"> GitHub</a>
            </div>
          </div>

          <div className="resume-divider"></div>

          {/* Profile Summary */}
          <div className="resume-section">
            <h3>Profile Summary</h3>
            <p>{personal.elevatorPitch}</p>
          </div>

          {/* Education */}
          <div className="resume-section">
            <h3>Education</h3>
            {education.map((edu, idx) => (
              <div key={idx} className="resume-item">
                <div className="resume-item-header">
                  <strong>{edu.degree}</strong>
                  <span>{edu.duration}</span>
                </div>
                <div className="resume-item-sub">
                  <span>{edu.institution}</span> &bull; 
                  <strong> {edu.grade}</strong>
                </div>
                <ul className="resume-bullet-list">
                  {edu.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="resume-section">
            <h3>Projects</h3>
            {projects.map((proj, idx) => (
              <div key={idx} className="resume-item">
                <div className="resume-item-header">
                  <strong>{proj.title}</strong>
                  <span>{proj.tech.join(", ")}</span>
                </div>
                <p className="resume-item-text" style={{ margin: "4px 0 0 0" }}>
                  {proj.description}
                </p>
              </div>
            ))}
          </div>

          {/* Achievements & Activities */}
          {achievements && achievements.length > 0 && (
            <div className="resume-section">
              <h3>Achievements & Activities</h3>
              <ul className="resume-bullet-list">
                {achievements.map((ach, idx) => (
                  <li key={idx}>{ach}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Skills */}
          <div className="resume-section">
            <h3>Technical Skills</h3>
            <div className="resume-skills-grid">
              <p style={{ margin: 0 }}>
                <strong>Software & CS Core:</strong> {skills.software.join(", ")}
              </p>
              <p style={{ marginTop: "8px", marginBottom: 0 }}>
                <strong>Electrical & Hardware:</strong> {skills.electrical.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
