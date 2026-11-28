import React from "react";
import "../styles/TechStack.css";

const groups = [
  {
    verb: "to build interfaces with",
    tools: ["JavaScript", "HTML/CSS", "React", "Vue.js", "Node.js"],
  },
  {
    verb: "to train models with",
    tools: ["Python", "PyTorch", "NumPy", "Pandas", "Ollama"],
  },
  {
    verb: "to visualize data with",
    tools: ["D3.js", "Leaflet.js", "Matplotlib"],
  },
  {
    verb: "to render worlds with",
    tools: ["OpenGL", "GLSL", "Unity", "C#"],
  },
  {
    verb: "to process signals with",
    tools: ["MATLAB"],
  },
  {
    verb: "to prove things with",
    tools: ["Circom", "snarkjs"],
  },
  {
    verb: "to design with",
    tools: ["Photoshop", "Premiere Pro"],
  },
];

// Joins tools like a sentence: "A, B, C and D".
const joinTools = (tools) =>
  tools.map((tool, i) => {
    let sep = "";
    if (i < tools.length - 2) sep = ", ";
    else if (i === tools.length - 2) sep = " and ";
    return (
      <React.Fragment key={tool}>
        <span className="tech-item">{tool}</span>
        {sep && <span className="tech-sep">{sep}</span>}
      </React.Fragment>
    );
  });

const TechStack = () => {
  return (
    <div className="tech-container">
      <dl className="tech-list">
        {groups.map(({ verb, tools }) => (
          <div key={verb} className="tech-row">
            <dt>{verb}</dt>
            <dd>{joinTools(tools)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default TechStack;
