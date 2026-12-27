
import React from "react";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import Blogger from "./Components/Blogger";
import Dashboard from "./Components/Dashboard/Dashboard";
import RogerAI from "./Components/RogerAI";

import "./App.css";

function App() {
  const currentPath = window.location.pathname;

  const isBlogger = currentPath === "/blogger";
  const isDashboard = currentPath === "/dashboard";

  if (isBlogger) {
    return <Blogger />;
  }

  if (isDashboard) {
    const isLoggedIn =
      sessionStorage.getItem("rogerLoggedIn") === "true";

    if (!isLoggedIn) {
      window.location.href = "/";
      return null;
    }

    return <Dashboard />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <RogerAI />
    </>
  );
}

export default App;

