import React from "react";

const LoadingOverlay = ({ isVisible }) => {
  return (
    isVisible && (
      <div className="loading-overlay">
        <div className="loading-spinner">
          <div className="spinner-grow text-primary" role="status"></div>
          <div className="spinner-grow text-secondary" role="status"></div>
          <div className="spinner-grow text-success" role="status"></div>
          <div className="spinner-grow text-primary" role="status"></div>
          <div className="spinner-grow text-secondary" role="status"></div>
          <div className="spinner-grow text-success" role="status"></div>
        </div>
        <p className="loading-text">Processing, please wait...</p>
      </div>
    )
  );
};

export default LoadingOverlay;
