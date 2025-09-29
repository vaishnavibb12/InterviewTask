import React, { useState } from "react";
import "../Css/Navbar.css";
import "../App.css";
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import {
  FaFacebookF,
  FaFacebookMessenger,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="contact-info">
            <span>
              <IoIosCall />
              <a href="tel:+911234567890">+91 12345 56789</a>
            </span>
            <span>
              <MdEmail />{" "}
              <a href="mailto:demo@ngoexample.org">demo@ngoexample.org</a>
            </span>
          </div>
          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaFacebookMessenger />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header>
        <div className="container header-content">
          <div className="logo">
            <h2>
              Hope <span>For</span> All
            </h2>
          </div>

          <div className="menu-toggle" onClick={toggleMenu}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>

          <nav className={isOpen ? "nav-open" : ""}>
            <ul>
              <li>
                <a href="#" className="active">
                  Home
                </a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Event</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Navbar;
