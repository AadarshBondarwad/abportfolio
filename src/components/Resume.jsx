import React, { useRef } from "react";

const Resume = () => {
  const resumeRef = useRef();

  return (
    <section id="resume" ref={resumeRef}>
      <h2>Resume</h2>
      <a className="resume-btn" href="/resume.pdf" download>
        Download Resume
      </a>
    </section>
  );
};

export default Resume;
