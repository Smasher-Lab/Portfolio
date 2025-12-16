import React from "react";

export default function Hero() {
  return (
    <section className="hero reveal" id="Home">
      <div className="Hero-info">
        <h1>
          Hi, I'm <span>Lalith</span>
        </h1>
        <h3>
          EEE Student at <span>NIT Puducherry</span> | <span>Web Developer</span>
        </h3>

        <div className="Hero-btns">
          <a href="#Projects"><button>View Work</button></a>
          <a href="#Contact"><button>Hire Me</button></a>
          <a href="/resume.pdf" download>
            <button>Download CV</button>
          </a>
        </div>
      </div>

      <div className="Hero-Logo">
        <img src="/projects/me.JPG" alt="Lalith profile" />
      </div>
    </section>
  );
}
