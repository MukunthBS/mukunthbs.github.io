import React from "react";
import "../styles/Works.css";

const projects = [
  {
    title: "Cards on the Table",
    subtitle: "Secure card games without a trusted party",
    summary:
      "A client-server card game where shuffling and masking are verified with zero-knowledge proofs, so nobody, not even the server, can cheat or peek at the deck.",
    tech: ["Circom", "snarkjs", "JavaScript"],
    github: "https://github.com/maadscientist/ZK_blackjack",
  },
  {
    title: "GPU Pipeline",
    subtitle: "Rendering techniques in OpenGL",
    summary:
      "3D scenes built up from the pipeline: tessellation, deferred shading and shadow mapping, written in GLSL.",
    tech: ["OpenGL", "GLSL", "C++"],
    github: "https://github.com/MukunthBS/Interactive-Computer-Graphics",
  },
  {
    title: "Moe",
    subtitle: "A small programming language",
    summary:
      "An interpreter written in Racket with integers, closures, lists, arithmetic and conditionals, backed by full test coverage.",
    tech: ["Racket"],
    github: "https://github.com/MukunthBS/moe",
  },
  {
    title: "Tamil NER & Sentiment",
    subtitle: "NLP for a low-resource language",
    summary:
      "Annotated Tamil datasets and encoded them with MuRIL (BERT) embeddings for entity recognition and sentiment analysis, with a React front end for trying the models.",
    tech: ["Python", "React"],
  },
];

const Works = () => {
  return (
    <div className="works-container">
      <ol className="works-index">
        {projects.map((project) => (
          <li key={project.title} className="work">
            <div className="work-body">
              <div className="work-heading">
                <h3>{project.title}</h3>
                <span className="work-subtitle">{project.subtitle}</span>
              </div>
              <p className="work-summary">{project.summary}</p>
              <div className="work-meta">
                <span className="work-tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-link"
                  >
                    <i className="fab fa-github"></i> code
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Works;
