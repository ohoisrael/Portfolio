import React from "react";
import ThemeSwitch from "./ThemeSwitch";
import "./header.css";

const links = [
  { href: "#portfolio", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
];

const Header = () => (
  <header className="header">
    <div className="header__inner">
      <a href="#home" className="logo">
        <svg
          aria-hidden="true"
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
        >
          <path d="M1.2 8V1.2H8M18 24.8h6.8V18" />
          <circle cx="13" cy="13" r="5.6" />
        </svg>
        OhoTech
      </a>
      <nav className="header__nav" aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header__actions">
        <ThemeSwitch />
        <a href="#contact" className="btn btn--accent splash">
          Contact
        </a>
      </div>
    </div>
  </header>
);

export default Header;
