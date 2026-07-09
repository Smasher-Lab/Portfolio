import React from "react";
import { placementData } from "../data/placementData";

export default function Experience() {
  const experiences = placementData.experience;

  return (
    <section className="experience reveal" id="Experience">
      <h2 className="section-title">Experience & Positions of Responsibility</h2>
      <p style={{ textAlign: "center", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
        Professional internships, technical club leadership, and institutional responsibilities.
      </p>

      <div className="timeline-container">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-node">
              <div className="node-glow"></div>
            </div>
            
            <div className="timeline-content-card">
              <span className="exp-type-tag">{exp.type}</span>
              <div className="card-header-flex">
                <div>
                  <h3 className="role-title">{exp.role}</h3>
                  <h4 className="org-name">{exp.organization}</h4>
                </div>
                <span className="duration-pill">{exp.duration}</span>
              </div>
              <p className="exp-description">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
