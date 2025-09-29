import React from "react";
import "../Css/Footer.css";
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";
import linkdin from "../assets/linkedin.png";

const Footer = () => {
  return (
    <footer className="ngo-footer">
      <div className="footer-content">
        {/* Our Focus */}
        <div className="footer-section focus">
          <h3>Our Focus</h3>
          <p>
            We strive to bring positive change to underprivileged communities
            through education, healthcare, and sustainable development projects.
          </p>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>
            Email: <a href="mailto:demo@ngoexample.org">demo@ngoexample.org</a>
          </p>
          <p>
            Phone: <a href="tel:+911234567890">+91 12345 56789</a>
          </p>
        </div>

        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <img src={facebook} alt="Facebook" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <img src={twitter} alt="Twitter" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <img src={linkdin} alt="LinkedIn" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Hope For All NGO. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
