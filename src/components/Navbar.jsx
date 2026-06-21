import React, { useState } from "react";

const Navbar = ({ scrollToSection, refs, active }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <h1 className="logo">Aadarsh Bondarwad</h1>

      <button className="menu-btn" onClick={() => setOpen(!open)}>☰</button>

      <nav className={`nav-links ${open ? "show" : ""}`}>
        <span className={active==="home" ? "active" : ""} onClick={() => scrollToSection(refs.homeRef)}>Home</span>
        <span className={active==="about" ? "active" : ""} onClick={() => scrollToSection(refs.aboutRef)}>About</span>
        <span className={active==="skills" ? "active" : ""} onClick={() => scrollToSection(refs.skillsRef)}>Skills</span>
        <span className={active==="projects" ? "active" : ""} onClick={() => scrollToSection(refs.projectsRef)}>Projects</span>
        <span className={active==="resume" ? "active" : ""} onClick={() => scrollToSection(refs.resumeRef)}>Resume</span>
        <span className={active==="contacts" ? "active" : ""} onClick={() => scrollToSection(refs.contactsRef)}>Contacts</span>
      </nav>
    </header>
  );
};

export default Navbar;
