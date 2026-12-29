import React from "react";
import SectionTitle from "../SectionTitle";
import "./about.css";

const About = () => (
  <section id="about">
    <div className="container split">
      <SectionTitle>About OhoTech</SectionTitle>
      <p className="about__text" data-reveal>
        We build high-quality, scalable software applications that help
        organisations work better, serve people faster and grow with confidence.
      </p>
    </div>
  </section>
);

export default About;
