import React from "react";
import "./About.css";
import { motion } from "framer-motion";

function About() {
  return (
    <section className="about" id="about">

      <motion.div
        className="about-card glass"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <h2 className="title">About Me</h2>

        <p className="intro">
          I am <b>Muhammad Taha</b>, a passionate Web Developer focused on
          building modern, responsive, and high-performance web applications
          using React and JavaScript. I enjoy turning ideas into clean,
          functional, and user-friendly digital experiences.
        </p>

        <p className="intro">
          My approach is simple: write clean code, design with purpose,
          and deliver solutions that actually solve real-world problems.
        </p>

        {/* STATS */}
        <div className="stats">

          <div className="stat">
            <h3>20+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="stat">
            <h3>2+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat">
            <h3>15+</h3>
            <p>Happy Clients</p>
          </div>

        </div>

        <div className="highlight">
          “Clean code. Modern UI. Real-world solutions.”
        </div>

      </motion.div>

    </section>
  );
}

export default About;