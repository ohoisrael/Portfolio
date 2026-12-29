import React from "react";
import { projects } from "../../projects";
import "./hero.css";

const Hero = () => (
  <section id="home" className="hero">
    <div className="hero__intro">
      <div>
        <h1>We design and build websites, platforms and mobile apps</h1>
        <p className="hero__lede">
          OhoTech turns ideas into finished products, from the first sketch to
          launch.
        </p>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--solid">
            Start a project
          </a>
          <a href="#portfolio" className="hero__more">
            See our work
          </a>
        </div>
      </div>
      <div className="hero__art" aria-hidden="true">
        <div className="hero__mark" />
      </div>
    </div>
    <nav className="hero__projects" aria-label="Projects">
      <div className="hero__projects-inner">
        {projects.map((project) => (
          <a key={project.id} href={`#${project.id}`}>
            {project.name}
            <span>{project.kind}</span>
          </a>
        ))}
      </div>
    </nav>
  </section>
);

export default Hero;
