import React, { Component } from "react";
import "./Footer.css"

class Footer extends Component {
  render() {
    return (
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <h3 className="footer-logo">MetalMaster</h3>
            <p className="footer-text">
              © {new Date().getFullYear()} MetalMaster. All Rights Reserved.
            </p>
          </div>

          <div className="footer-right">
            <a href="/about" className="footer-link">About</a>
            <a href="/contact" className="footer-link">Contact</a>
            <a href="/privacy" className="footer-link">Privacy Policy</a>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer;
