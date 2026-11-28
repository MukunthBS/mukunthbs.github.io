import React from "react";
import "../styles/AboutMe.css";

const AboutMe = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <div className="hero-section">
          <div className="hero-left">
            <div className="profile-image">
              <img src="/assets/profile.jpg" alt="Mukunth" />
            </div>
          </div>
          <div className="hero-right">
            <div className="intro-window">
              <p className="intro">
                <a
                  href="https://www.whatyoumissedintamilclass.io/post/vanakkam-a-tamil-greeting-for-the-soul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vanakkam-link"
                >
                  Vanakkam
                </a>
                ! I'm Mukunth — a developer fluent in code and caffeine. I turn
                tangled ideas into clean interfaces and try to keep the crying
                (mine or the user's) to a minimum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
