import React from "react";
import { projects } from "../../projects";
import SectionTitle from "../SectionTitle";
import "./portfolio.css";

const newTab = { target: "_blank", rel: "noopener noreferrer" };

const Project = ({ project }) => (
  <article
    id={project.id}
    className={`project project--${project.layout}`}
    data-reveal="picture"
  >
    <a className="project__media" href={project.url} {...newTab}>
      <img {...project.image} decoding="async" />
    </a>
    <div className="project__caption" data-reveal>
      <div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
      </div>
      <a className="link" href={project.url} {...newTab}>
        {project.linkLabel}
      </a>
    </div>
  </article>
);

const Portfolio = () => (
  <section id="portfolio" className="portfolio">
    <div className="container">
      <SectionTitle>Our work</SectionTitle>
      <div className="portfolio__grid">
        {projects.map((project) => (
          <Project key={project.id} project={project} />
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
