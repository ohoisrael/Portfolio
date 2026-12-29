import React from "react";
import Icon from "../Icon";
import "./nav.css";

const items = [
  { href: "#home", icon: "home", label: "Home" },
  { href: "#portfolio", icon: "work", label: "Work" },
  { href: "#services", icon: "services", label: "Services" },
  { href: "#contact", icon: "mail", label: "Contact" },
];

// Shown on phones only, where the links in the header are hidden.
const Nav = () => (
  <nav className="dock" aria-label="Quick navigation">
    {items.map((item) => (
      <a key={item.href} href={item.href} className="splash">
        <Icon name={item.icon} />
        {item.label}
      </a>
    ))}
  </nav>
);

export default Nav;
