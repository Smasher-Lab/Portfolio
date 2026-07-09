import React from "react";

export default function Hero({ onOpenResume }) {
  return (
    <section className="hero reveal" id="Home">
      <div className="Hero-info">
        <h1>
          Hi, I'm <span>Lalith</span>
        </h1>
        <h3>
          EEE Student at <span>NIT Puducherry</span> | <span>Aspiring Software Developer</span>
        </h3>

        <div className="Hero-btns" style={{ display: "flex", gap: "15px" }}>
          <a href="#Projects"><button>View Work</button></a>
          <button onClick={onOpenResume}>View Resume</button>
        </div>
      </div>

      <div className="Hero-Logo">
        <img src="/projects/me.JPG" alt="Lalith profile" />
      </div>
    </section>
  );
}
