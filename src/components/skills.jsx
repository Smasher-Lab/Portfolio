import React from "react";
import { placementData } from "../data/placementData";

export default function Skills() {
  const { software, electrical } = placementData.skills;

  return (
    <section className="Skills reveal" id="Skills">
      <h2 className="section-title">Technical Expertise</h2>
      <p style={{ textAlign: "center", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
        A dual specialization combining Core Computer Science fundamentals with Electrical Engineering.
      </p>

      <div className="skills-split-container">
        {/* Software & CS Fundamentals */}
        <div className="skills-column software-skills">
          <h3>Software Engineering & CS Core</h3>
          <div className="keywords" style={{ marginTop: "0", gap: "12px" }}>
            {software.map((skill, index) => (
              <span key={index} className="skill-pill-tag" style={{ fontSize: "0.95rem", padding: "8px 16px" }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Electrical & Hardware Systems */}
        <div className="skills-column electrical-skills">
          <h3>Electrical & Embedded Systems</h3>
          <div className="keywords" style={{ marginTop: "0", gap: "12px" }}>
            {electrical.map((skill, index) => (
              <span key={index} className="skill-pill-tag electrical-pill" style={{ fontSize: "0.95rem", padding: "8px 16px" }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}