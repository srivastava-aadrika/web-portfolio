import React from "react";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      {/* Animated Rocket */}
      <div className="rocket">
        <div className="window"></div>
        <div className="flame"></div>
        <div className="smoke"></div>
      </div>

      {/* Explosion */}
      <div className="explosion"></div>

      {/* 404 Text */}
      <h1 className="minecraft-text crash-text">404</h1>

      {/* Home Button */}
      <a href="/" className="home-btn">
        Go Home
      </a>
    </div>
  );
};

export default NotFound;
