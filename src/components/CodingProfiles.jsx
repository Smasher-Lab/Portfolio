import React from "react";
import { placementData } from "../data/placementData";

export default function CodingProfiles() {
  const { github, linkedin, leetcode } = placementData.codingProfiles;

  return (
    <section className="coding-profiles reveal" id="CodingProfiles">
      <h2 className="section-title">Professional & Coding Profiles</h2>
      <p style={{ textAlign: "center", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" }}>
        Connect with me on LinkedIn, explore my open-source projects on GitHub, or view my problem-solving activity on LeetCode.
      </p>

      <div className="profiles-grid">
        {/* GitHub Card */}
        <div className="profile-card github flex-center-col" style={{ minHeight: "auto", padding: "40px" }}>
          <div className="profile-card-header flex-center-col" style={{ margin: "0 0 20px 0" }}>
            <svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <h3 style={{ marginTop: "10px" }}>GitHub</h3>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "20px" }}>
            Explore my code repositories, projects, and development activity.
          </p>
          <a href={github} target="_blank" rel="noopener noreferrer" className="profile-link-btn" style={{ width: "100%", margin: 0 }}>
            View GitHub &rarr;
          </a>
        </div>

        {/* LeetCode Card */}
        <div className="profile-card leetcode flex-center-col" style={{ minHeight: "auto", padding: "40px" }}>
          <div className="profile-card-header flex-center-col" style={{ margin: "0 0 20px 0" }}>
            <svg viewBox="0 0 24 24" width="48" height="48" fill="#FFA116">
              <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.777 9.778a1.375 1.374 0 0 0 0 1.942l4.885 4.885a1.375 1.375 0 0 0 1.942 0l9.778-9.777a1.375 1.375 0 0 0 0-1.942L14.444.414A1.375 1.375 0 0 0 13.483 0zm0 1.902l3.963 3.962L8.257 15.053l-3.963-3.962 9.189-9.189zm8.614 7.218a1.375 1.375 0 0 0 0 1.943l-2.443 2.443a1.375 1.375 0 0 0 0 1.942l-4.885 4.885a1.375 1.375 0 0 0-1.942 0l-2.443-2.442a1.375 1.375 0 0 0 0-1.943l7.328-7.328a1.375 1.375 0 0 0 1.942 0l2.443-2.443a1.375 1.375 0 0 0 0-1.942z"/>
            </svg>
            <h3 style={{ marginTop: "10px" }}>LeetCode</h3>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "20px" }}>
            Check my DSA achievements and track my problem-solving progress.
          </p>
          <a href={leetcode} target="_blank" rel="noopener noreferrer" className="profile-link-btn" style={{ width: "100%", margin: 0 }}>
            View LeetCode &rarr;
          </a>
        </div>

        {/* LinkedIn Card */}
        <div className="profile-card linkedin flex-center-col" style={{ minHeight: "auto", padding: "40px" }}>
          <div className="profile-card-header flex-center-col" style={{ margin: "0 0 20px 0" }}>
            <svg viewBox="0 0 24 24" width="48" height="48" fill="#0077B5">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <h3 style={{ marginTop: "10px" }}>LinkedIn</h3>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "20px" }}>
            Connect with me professionally and view my academic background.
          </p>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="profile-link-btn" style={{ width: "100%", margin: 0 }}>
            View LinkedIn &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
