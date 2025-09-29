import React from "react";
import "../Css/Hero.css";

function hero() {
  return (
    <div>
      {" "}
      <section className="hero">
        <div className="hero-content">
          <h1>Hope for All</h1>
          <p>Empowering Lives Through Education and Support</p>
          <button className="btn volunteer">
            <a href="#">Donate Now</a>
          </button>
        </div>
      </section>
    </div>
  );
}

export default hero;
