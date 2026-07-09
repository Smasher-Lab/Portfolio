import React from "react";
import { placementData } from "../data/placementData";

export default function About() {
  const { name, elevatorPitch, email, location, linkedin, github } = placementData.personal;
  const education = placementData.education;
  const achievements = placementData.achievements || [];

  return (
    <section className="about reveal" id="About">
      <div className="about-title">
        <h1 style={{ marginBottom: "14px" }} className="section-title">About Me</h1>
      </div>

      <div className="about-info">
        <div className="about-img-container">
          <div className="about-img"></div>
          {/* Quick Stats Summary for Recruiters */}
          <div className="recruiter-quick-stats">
            <h4>Quick Stats</h4>
            <ul>
              <li><strong>Major:</strong> Electrical & Electronics (EEE)</li>
              <li><strong>Institute:</strong> NIT Puducherry</li>
              <li><strong>Graduation:</strong> 2024 – 2028</li>
              <li><strong>Interests:</strong> Software & Embedded Systems</li>
            </ul>
          </div>
        </div>

        <div className="about-content">
          <h3>Electrical Engineering & Software Development</h3>
          <p className="elevator-pitch-text">
            {elevatorPitch}
          </p>

          <div className="my-info">
            <div className="personal-info">
              <h4>Contact & Profiles</h4>
              <ul>
                <li><strong>Name:</strong> {name}</li>
                <li><strong>Email:</strong> {email}</li>
                <li><strong>Location:</strong> {location}</li>
              </ul>
            </div>

            <div className="Edu-info">
              <h4>Education Timeline</h4>
              <ul className="edu-timeline">
                {education.map((edu, idx) => (
                  <li key={idx} className="edu-timeline-item">
                    <div className="edu-degree">{edu.degree}</div>
                    <div className="edu-inst">{edu.institution} ({edu.duration})</div>
                    <div className="edu-grade">{edu.grade}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Achievements & Extracurricular Activities */}
            {achievements.length > 0 && (
              <div className="achievements-info" style={{ gridColumn: "span 2", marginTop: "20px", textAlign: "left" }}>
                <h4 style={{ marginBottom: "12px", borderBottom: "1px solid var(--border-color)", paddingBottom: "8px" }}>
                  Achievements & Activities
                </h4>
                <ul className="achievements-list" style={{ listStyleType: "disc", paddingLeft: "20px", color: "var(--text-secondary)" }}>
                  {achievements.map((ach, idx) => (
                    <li key={idx} style={{ marginBottom: "8px", fontSize: "0.95rem", lineHeight: "1.5" }}>
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="about-btns" style={{ marginTop: "25px" }}>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              <button style={{ marginRight: "15px" }}>LinkedIn</button>
            </a>
            <a href={github} target="_blank" rel="noopener noreferrer">
              <button>GitHub</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
