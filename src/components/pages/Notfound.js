import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/"); // Adjust the path to your home route
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center bg-light" style={{height: '80vh'}}>
      <h1 className="text-danger mb-4">404 - Page Not Found</h1>
      <p className="text-secondary mb-4">
        The page you are looking for does not exist.
      </p>
      <button
        className="btn btn-primary"
        onClick={handleHomeClick}
      >
        Go to Home
      </button>
    </div>
  );
};

export default NotFound;
