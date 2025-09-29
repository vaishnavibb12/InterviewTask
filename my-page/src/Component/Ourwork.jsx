import React from "react";
import "../Css/OurWork.css";
import { FaBook, FaFemale, FaTools } from "react-icons/fa";

function OurWork() {
  return (
    <section className="our-work">
      <h2 className="section-title">Our Work</h2>
      <div className="work-cards">
        <div className="work-card">
          <FaBook className="work-icon" />
          <h3>Child Education</h3>
          <p>
            Providing quality education to underprivileged children to help them
            build a brighter future.
          </p>
        </div>

        <div className="work-card">
          <FaFemale className="work-icon" />
          <h3>Women Empowerment</h3>
          <p>
            Supporting women with resources, skills, and opportunities to lead
            independent lives.
          </p>
        </div>

        <div className="work-card">
          <FaTools className="work-icon" />
          <h3>Skill Training</h3>
          <p>
            Offering vocational training to enhance skills and improve
            employment opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}

export default OurWork;
