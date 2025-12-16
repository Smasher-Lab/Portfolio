import React from "react";

export default function About() {
  return (
    <section className="about reveal" id="About">
      <div className="about-title">
        <h1 style={{marginBottom : "14px"}} >About Me</h1>
      </div>

      <div className="about-info">
        <div className="about-img"></div>

        <div className="about-content">
          <h3>Who am I?</h3>
          <p>
            I'm an EEE student at NIT Puducherry transitioning into full-stack
            development. I love building clean, scalable web apps and learning
            modern technologies.
          </p>

          <div className="my-info">
            <div className="personal-info">
              <h4>Personal Info</h4>
              <ul>
                <li><strong>Name:</strong> Mukku Lalith</li>
                <li><strong>Email:</strong> your@email.com</li>
                <li><strong>Location:</strong> India</li>
              </ul>
            </div>

            <div className="Edu-info">
              <h4>Education</h4>
              <ul>
                <li><strong>B.Tech EEE</strong> – NIT Puducherry (2024–2028)</li>
                <li><strong>Class 11–12</strong> – Narayana, Vijayawada</li>
              </ul>
            </div>
          </div>

          <div className="about-btns">
            <button style={{ marginRight: "30px" }}>LinkedIn</button>
            <button>GitHub</button>
          </div>
        </div>
      </div>
    </section>
  );
}
