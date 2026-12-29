import React from "react";
import Icon from "../Icon";
import "./services.css";

const services = [
  {
    icon: "web",
    title: "Websites and platforms",
    text: "Fast, accessible sites, portals and dashboards, built to grow with your organisation.",
  },
  {
    icon: "app",
    title: "Mobile apps",
    text: "Apps for iPhone and Android that feel natural on both.",
  },
];

const Services = () => (
  <section id="services" className="services">
    <div className="container services__grid">
      <h2 className="section-title">What we do</h2>
      {services.map((service) => (
        <div key={service.title} className="service">
          <Icon name={service.icon} size={30} />
          <h3>{service.title}</h3>
          <p>{service.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Services;
