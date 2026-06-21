import React, { useEffect, useState } from "react";
import profile from "../assets/aadarshphoto.jpg";

const roles = ["Mern stack Developer", "React Developer", "Web Designer"];

const Home = () => {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [char, setChar] = useState(0);

    useEffect(() => {
        if (char < roles[index].length) {
            const timeout = setTimeout(() => {
                setText(text + roles[index][char]);
                setChar(char + 1);
            }, 100);
            return () => clearTimeout(timeout);
        } else {
            setTimeout(() => {
                setText("");
                setChar(0);
                setIndex((index + 1) % roles.length);
            }, 1500);
        }
    }, [char, index, text]);

    return (
        <section id="home" className="home">
            <img src={profile} alt="Aadarsh" className="profile-img" />
            <h2>Hi, I'm Aadarsh Bondarwad👋</h2>
            <h3>{text}</h3>
        </section>
    );
};

export default Home;
