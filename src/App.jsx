import React, { useRef, useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contacts from "./components/Contacts";


function App() {

  // 🔹 useRef for sections
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const resumeRef = useRef(null);
  const contactsRef = useRef(null);

  // 🔹 useState for active section (navbar highlight)
  const [active, setActive] = useState("home");

  // 🔹 scroll handler
  const scrollToSection = (section) => {
    section.current.scrollIntoView({ behavior: "smooth" });
  };

  // 🔹 useEffect for scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { name: "home", ref: homeRef },
        { name: "about", ref: aboutRef },
        { name: "skills", ref: skillsRef },
        { name: "projects", ref: projectsRef },
        { name: "resume", ref: resumeRef },
        { name: "contacts", ref: contactsRef },
        
      ];

      sections.forEach(sec => {
        const top = sec.ref.current.getBoundingClientRect().top;
        if (top >= 0 && top < 200) {
          setActive(sec.name);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 🔹 Navbar receives hooks */}
      <Navbar
        scrollToSection={scrollToSection}
        refs={{
          homeRef,
          aboutRef,
          skillsRef,
          projectsRef,
          resumeRef,
          contactsRef,
        }}
        active={active}
      />

      {/* 🔹 Sections */}
      <section ref={homeRef}><Home /></section>
      <section ref={aboutRef}><About /></section>
      <section ref={skillsRef}><Skills /></section>
      <section ref={projectsRef}><Projects /></section>
      <section ref={resumeRef}><Resume /></section>
      <section ref={contactsRef}><Contacts /></section>
    </>

  );
 


}



export default App;
