import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      {/* Background image */}
      <div className="contact-background"></div>

      {/* Contact Card */}
      <div className="contact-card">
        <h2 className="contact-title">Get in Touch</h2>
        <p className="contact-info">
          <strong>Email:</strong> support@metalmaster.com
        </p>
        <p className="contact-info">
          <strong>Phone:</strong> +91 9876543210
        </p>
        <p className="contact-info">
          <strong>Address:</strong> 123 Steel Street, Industrial Zone, India
        </p>

        <div className="social-icons">
          <a href="#" aria-label="Twitter">
            <img src="https://img.icons8.com/color/48/000000/twitter--v1.png" alt="Twitter"/>
          </a>
          <a href="#" aria-label="LinkedIn">
            <img src="https://img.icons8.com/color/48/000000/linkedin.png" alt="LinkedIn"/>
          </a>
          <a href="#" aria-label="GitHub">
            <img src="https://img.icons8.com/material-rounded/48/000000/github.png" alt="GitHub"/>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
