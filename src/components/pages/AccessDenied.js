import React from 'react';

const AccessDenied = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <div className="text-center p-4 border rounded shadow bg-white">
        <h1 className="text-danger">Access Denied</h1>
        <p className="text-muted">
          You do not have permission to access this page.
        </p>
        <a href="/" className="btn btn-primary">
          Go to Home
        </a>
      </div>
    </div>
  );
};

export default AccessDenied;
