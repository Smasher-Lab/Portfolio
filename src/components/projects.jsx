import React from "react";
import { placementData } from "../data/placementData";

export default function Projects() {
  const projects = placementData.projects;

  return (
    <section className="Projects reveal" id="Projects">
      <h2 className="section-title">My Projects</h2>
      <p style={{ textAlign: "center", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
        A collection of web applications and development projects demonstrating hands-on programming experience.
      </p>

      <div className="grid-of-myprojects">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            {project.image && project.image !== "#" ? (
              <div
                className="projectimg"
                style={{ backgroundImage: `url(${project.image})` }}
              ></div>
            ) : (
              <div className="projectimg default-project-img">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="var(--text-secondary)">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-4h11v4zm0-5H4V9h11v4zm5 5h-4V9h4v9z"/>
                </svg>
              </div>
            )}

            <div className="project-info">
              <h4 style={{ fontSize: "1.2rem", marginBottom: "10px" }}>{project.title}</h4>
              <p className="proj-desc" style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                {project.description}
              </p>

              <div className="keywords" style={{ margin: "15px 0" }}>
                {project.tech.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="project-action-buttons">
                {project.live && project.live !== "#" && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>
                    <button className="proj-btn secondary" style={{ width: "100%" }}>Live Demo</button>
                  </a>
                )}
                {project.github && project.github !== "#" && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>
                    <button className="proj-btn" style={{ width: "100%" }}>Source Code</button>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
