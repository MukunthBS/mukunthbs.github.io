import React from "react";
import "../styles/Contact.css";
import SocialLinks from "./SocialLinks";

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-main">
        <div className="contact-left">
          <h2 className="section-title">where-i-am</h2>
          <p className="contact-place">
            <i className="fa-solid fa-location-dot"></i> Salt Lake City, UT
          </p>
        </div>

        <div className="contact-right">
          <span className="contact-label">say hello at</span>
          <a className="contact-email" href="mailto:bsmukunth@gmail.com">
            bsmukunth@gmail.com
          </a>
          <SocialLinks className="footer-links" hide={["Email"]} />
        </div>
      </div>

      <p className="contact-bottom">
        {new Date().getFullYear()} Mukunth Balaramachandran Srinivasan
      </p>
    </div>
  );
};

export default Contact;
