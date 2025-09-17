import React from "react";
import Project from "../components/Project";

function Portfolio() {
const projects = [
  { 
    title: "Hospital Appointment System", 
    description: "CRUD based web app using PHP & MySQL", 
    tech: "PHP, MySQL, HTML, CSS",
    link: "https://mahi24bca-ops.github.io/hospital-management-system/" 
  },
  { 
    title: "Jewellery Website", 
    description: "Jewellery website using HTML and CSS", 
    tech: "HTML, CSS",
    link:"https://mahi24bca-ops.github.io/jewellery-website2/"
  },
  { 
    title: "FS Practical App", 
    description: "Full stack app from practicals", 
    tech: "React, Node.js",
  }
];

  return (
    <section className="portfolio">
      <h2>My Projects</h2>
      <div className="projects">
        {projects.map((p, i) => (
          <Project key={i} project={p} />
        ))}
      </div>
    </section>
  );
}


export default Portfolio;
