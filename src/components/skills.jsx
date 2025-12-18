import React from "react";

export default function Skills() {
  const skills = [
    {
      title: "Frontend",
      keywords: ["React", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "Backend",
      keywords: ["Node.js", "Express", "Django"],
    },
    {
      title: "Databases",
      keywords: ["MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      title : "pyhton",
      keywords : ["pyhton"],
      svg : "#"
    }
  ];

  return (
    <section className="Skills reveal" id="Skills">
      <h2 style={{ marginBottom: "14px" }}>My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index}>
            <h3>{skill.title}</h3><span>{skill.svg}</span>
            <div className="keywords">
              {skill.keywords.map((keyword, i) => (
                <span key={i}>{keyword}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


 {/* <div>
          <h3>Frontend</h3>
          <div className="keywords">
            <span>React</span><span>JavaScript</span><span>HTML</span><span>CSS</span>
          </div>
        </div>

        <div>
          <h3>Backend</h3>
          <div className="keywords">
            <span>Node.js</span><span>Express</span><span>Django</span>
          </div>
        </div>

        <div>
          <h3>Databases</h3>
          <div className="keywords">
            <span>MongoDB</span><span>PostgreSQL</span><span>MySQL</span>
          </div>
        </div> */}