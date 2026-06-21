import React, { useState } from "react";

const Skills = () => {
  const [filter, setFilter] = useState("all");

  const skills = [
     { name: "PYTHON", type: "language" },
    { name: "HTML", type: "frontend" },
    { name: "CSS", type: "frontend" },
    { name: "JavaScript", type: "frontend" },
    { name: "React", type: "frontend" },
    { name: "Git", type: "tools" },
    { name: "visual studio", type: "tools" },
    { name: "postman", type: "tools" },
  ];

  return (
    <section id="skills">
      <h2>Skills</h2>

      <div className="skill-buttons">
        
        <button onClick={() => setFilter("all")}>All</button>
         <button onClick={() => setFilter("language")}>language</button>
        <button onClick={() => setFilter("frontend")}>Frontend</button>
        <button onClick={() => setFilter("tools")}>Tools</button>
      </div>

      <ul>
        {skills
          .filter(skill => filter === "all" || skill.type === filter)
          .map((skill, index) => (
            <li key={index}>{skill.name}</li>
          ))}
      </ul>
    </section>
  );
};

export default Skills;
