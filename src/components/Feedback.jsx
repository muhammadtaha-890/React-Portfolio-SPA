import React from "react";
import "./Feedback.css";

const feedbackData = [
  {
    name: "Ali Khan",
    message: "Great developer! The website was responsive and very professional.",
    role: "Client"
  },
  {
    name: "Sara Ahmed",
    message: "Very creative and hardworking. Delivered the project on time.",
    role: "Client"
  },
  {
    name: "John Smith",
    message: "Excellent React skills and clean code. Highly recommended.",
    role: "Company"
  }
];

function Feedback() {
  return (
    <section className="feedback" id="feedback">

      <h2 className="feedback-title">Client Feedback</h2>

      <div className="feedback-container">

        {feedbackData.map((item, index) => (
          <div className="feedback-card" key={index}>

            <p className="feedback-message">"{item.message}"</p>

            <h3>{item.name}</h3>
            <span>{item.role}</span>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Feedback;