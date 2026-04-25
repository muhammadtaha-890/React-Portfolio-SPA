import React from "react";
import "./Home.css";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Home() {
  return (
    <section className="home" id="home">

      {/* BACKGROUND PARTICLES */}
      <div className="particles">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <div className="home-container">

        {/* LEFT SIDE */}
        <motion.div
          className="home-left glass"
          initial={{ x: -120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >

          <p className="intro">Hello, I'm</p>

          <h1><span>Muhammad Taha</span></h1>

          <h2>
            <TypeAnimation
              sequence={[
                "Web Developer",
                2000,
                "React Developer",
                2000,
                "Frontend Engineer",
                2000,
                "Freelancer",
                2000
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="desc">
            I build modern, fast, and scalable web applications using React,
            JavaScript, and modern UI frameworks.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn">View Projects</a>
            <a href="/cv.pdf" download className="btn-outline">Download CV</a>
          </div>

          <div className="socials">
            <a href="https://github.com/muhammadtaha-890"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/muhammadtaha-464wd/"><FaLinkedin /></a>
            <a href="https://www.instagram.com/taha_hereeee/"><FaInstagram /></a>
          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="home-right"
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >

          <div className="image-glow">
            <img src="https://github.com/muhammadtaha-890/React-Portfolio-SPA/blob/main/src/Gemini_Generated_Image_ujslxnujslxnujsl.png?raw=true" alt="profile"/>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Home;
