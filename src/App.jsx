import React, { useEffect } from "react";
import Header from "./Components/header/Header";
import Hero from "./Components/hero/Hero";
import Portfolio from "./Components/portfolio/Portfolio";
import Services from "./Components/services/Services";
import About from "./Components/about/About";
import Contact from "./Components/contact/Contact";
import Footer from "./Components/Footer/Footer";
import Nav from "./Components/nav/Nav";
import { startMotion } from "./motion";

const App = () => {
  useEffect(startMotion, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Nav />
    </>
  );
};

export default App;
