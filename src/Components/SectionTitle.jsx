import React from "react";

// The heading stays put while the words inside rise into place (see motion.css).
const SectionTitle = ({ children }) => (
  <h2 className="section-title" data-reveal="title">
    <span>{children}</span>
  </h2>
);

export default SectionTitle;
