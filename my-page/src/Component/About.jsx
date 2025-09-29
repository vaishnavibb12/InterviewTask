import React from "react";
import "../Css/About.css";
import about from "../assets/mg2.jpg";

function About() {
  return (
    <div>
      {" "}
      <section className="about">
        <div className="about-container">
          <div className="about-image">
            <img src={about} />
          </div>

          <div className="about-content">
            <h2>About Our Mission</h2>
            <p>
              At Hope For All, we are dedicated to supporting underprivileged
              communities through education, healthcare, and empowerment
              programs. Our mission is to bring hope, opportunity, and dignity
              to every individual we serve.
            </p>
            <button>Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
