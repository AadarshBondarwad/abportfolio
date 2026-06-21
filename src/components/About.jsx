import React, { useEffect, useState } from "react";

import b1 from "../assets/b1.jpg";
import b2 from "../assets/b2.jpg";
import b3 from "../assets/b3.jpg";
import b4 from "../assets/b4.jpg";
import b5 from "../assets/b5.jpg";


const backgrounds = [b1, b2, b3, b4, b5];

const About = () => {
  const [visible, setVisible] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);

  // 🔹 Show animation
  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
  }, []);

  // 🔹 Background image changer (every 1 sec)
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className={`about ${visible ? "show" : ""}`}
      style={{
        backgroundImage: `url(${backgrounds[bgIndex]})`,
      }}
    >
      <div className="about-overlay">
        <h2>About Me</h2>

        <p className="about-text">
          Hi, I’m <span>Aadarsh</span>, a frontend developer passionate about
          building modern and responsive web applications using React.
        </p>

        <p className="about-text">
          I focus on clean UI, reusable components, and effective state
          management using React Hooks.
        </p>
      </div>
    </section>
  );
};

export default About;
