import React from "react";
import "../Css/GetInvolved.css";

function GetInvolved() {
  return (
    <div>
      <section className="get-involved">
        <h2>Get Involved</h2>
        <p>
          Join us in making a difference! Volunteer your time or donate to
          support our cause.
        </p>
        <div className="cta-buttons">
          <button className="btn volunteer">Volunteer</button>
          <button className="btn donate">Donate</button>
        </div>
      </section>
    </div>
  );
}

export default GetInvolved;
