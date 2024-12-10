import React, { useState } from "react";
import LoadingOverlay from "./ResponseWaiting";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loader, setLoader] = useState(false)

  const validateForm = () => {
    const newErrors = {};
    if (!username) newErrors.username = "Username is required";
    if (!password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    setLoader(true)
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length === 0) {

      fetch(`${process.env.REACT_APP_BACKEND_URL}/login`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({username, password}),
          credentials: 'include'
      })
      .then(res=>res.json())
      .then(data=>{
        setLoader(false)
          if(data.success){
              alert(data.message)
              window.location.href="/"
          }
          else{
              alert(data.message)
          }
      })
      .catch(err=>{
        setLoader(false)
          console.log('Trouble in connecting to the Server: ',err)
          alert("Trouble in connecting to the Server! Please try again later.")
      })

    } else {
      setLoader(false)
      setErrors(formErrors);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-light" style={{height: '80vh'}}>
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h3 className="text-center text-primary mb-4">Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label text-secondary">
              Username
            </label>
            <input
              type="text"
              id="username"
              className={`form-control ${errors.username ? "is-invalid" : ""}`}
              value={username}
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
            />
            {errors.username && (
              <div className="invalid-feedback">{errors.username}</div>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label text-secondary">
              Password
            </label>
            <input
              type="password"
              id="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={password}
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
      <LoadingOverlay isVisible={loader}/>
    </div>
  );
};

export default LoginPage;
