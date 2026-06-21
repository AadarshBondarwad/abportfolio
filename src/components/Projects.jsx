import React, { useState } from "react";

const Projects = () => {
  const [show, setShow] = useState(false);

  return (
    <section id="projects">
      <h2>Projects</h2>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Projects" : "Show Projects"}
      </button>

      {show && (
        <ul>
          <li>Portfolio Website</li>
          <li>React CRUD App</li>
          <li>ATM Reducer App</li>
        </ul>
      )}
    </section>
  );
};

export default Projects;
