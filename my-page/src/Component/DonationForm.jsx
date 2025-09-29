import React from "react";
import "../Css/DonationForm.css";

const DonationForm = () => {
  return (
    <section className="donation-form-section">
      <div className="form-container">
        <h2>Support Us</h2>
        <form className="donation-form">
          <label>
            Amount
            <input type="number" placeholder="Enter amount" required />
          </label>

          <label>
            Name
            <input type="text" placeholder="Your Name" required />
          </label>

          <label>
            Email
            <input type="email" placeholder="Your Email" required />
          </label>

          <label>
            I want to:
            <select required>
              <option value="">Select an option</option>
              <option value="volunteer">Volunteer</option>
              <option value="donate">Donate</option>
            </select>
          </label>

          <button type="submit" className="btn-submit">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default DonationForm;
