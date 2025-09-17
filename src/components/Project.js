import React from "react";

function Project({ project }) {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <small>{project.tech}</small>
      {project.link && (
        <p>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: "#ff9800", textDecoration: "none", fontWeight: "bold" }}
          >
            🔗 View on GitHub
          </a>
        </p>
      )}
    </div>
  );
}

export default Project;
