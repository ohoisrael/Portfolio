import React, { useRef } from "react";
import { mark } from "../../mark";
import { projects } from "../../projects";
import "./hero.css";

const headline = "We design and build websites, platforms and mobile apps";

const Hero = () => {
  const logo = useRef(null);

  // The layers of the logo shift a little with the mouse, which gives it depth.
  const followPointer = (event) => {
    if (event.pointerType !== "mouse") return;
    const { style } = logo.current;
    style.setProperty("--px", event.clientX / window.innerWidth - 0.5);
    style.setProperty("--py", event.clientY / window.innerHeight - 0.5);
  };

  return (
    <section id="home" className="hero" onPointerMove={followPointer}>
      <div className="hero__intro">
        <div>
          <h1 aria-label={headline}>
            {headline.split(" ").map((word, i) => (
              <React.Fragment key={word + i}>
                <span className="hero__word" aria-hidden="true">
                  <span style={{ "--i": i }}>{word}</span>
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>
          <p className="hero__lede">
            OhoTech turns ideas into finished products, from the first sketch to
            launch.
          </p>
          <div className="hero__actions">
            <a href="#contact" className="btn btn--solid splash">
              Start a project
            </a>
            <a href="#portfolio" className="hero__more">
              See our work
            </a>
          </div>
        </div>
        <div className="hero__art" aria-hidden="true">
          <div className="hero__mark" ref={logo}>
            <span className="hero__wave" />
            <span className="hero__wave hero__wave--late" />
            {mark.map((layer) => (
              <span
                key={layer.part}
                className={`hero__layer hero__layer--${layer.part}`}
                style={{
                  "--dark": `url("${layer.dark}")`,
                  "--light": `url("${layer.light}")`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <nav className="hero__projects" aria-label="Projects">
        <div className="hero__projects-inner">
          {projects.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="splash">
              {project.name}
              <span>{project.kind}</span>
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
};

export default Hero;
