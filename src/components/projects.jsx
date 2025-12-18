import React, { useEffect, useState } from "react";
// import animetracker from "../assets/animetracker.png"

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description: "Personal portfolio built with React and modern CSS.",
      image: "/projects/Portfolio.png",
      live: "#",
      github: "https://github.com/Smasher-Lab/Portfolio.git",
      tech: ["React", "CSS"]
    },
    {
      id: 2,
      title: "Keeper App",
      description: "Notes app with authentication and CRUD features.",
      image: "/projects/Keeper-APp.png",
      live: "#",
      github: "https://github.com/Smasher-Lab/Keeper.git",
      tech: ["React", "Node.js"]
    },
    {
      id: 3,
      title: "Anime Tracker",
      description:"Track your favorite anime series with a clean, intuitive interface. Features include watchlist management, episode tracking, and ratings.",
      image: "/projects/animetracker.png",
      live: "",
      github: "https://github.com/Smasher-Lab/My-Anime-Tracker.git",
      tech: ["HTML", "CSS", "JavaScript"]
    },
    {
        id : 4,
        title : "Whether App",
        description : "small whether app with openApi integrated",
        image : "#",
        live : "#",
        github : "#",
        tech : ["html","css","javascript","Api"]
      }
  ];
  const [cards, setCards] = useState(3)

  return (
    <section className="Projects reveal" id="Projects">
      <h3 style={{marginBottom : "14px"}} >My Projects</h3>

      <div className="grid-of-myprojects">
        {projects.slice(0,cards).map((project) => (
          <div key={project.id}>
            <div
              className="projectimg"
              style={{ backgroundImage: `url(${project.image})` }}
            ></div>

            <div className="project-info">
              <h4>{project.title}</h4>
              <p>{project.description}</p>

              <div className="keywords">
                {project.tech.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>

              <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
                <a href={project.live} target="_blank">
                  <button>Live</button>
                </a>
                <a href={project.github} target="_blank">
                  <button>Code</button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      {cards < projects.length && <button style={{marginTop: "30px"}} onClick={()=>(setCards(projects.length))}>Viewmore</button>}
    </section>
  );
}
