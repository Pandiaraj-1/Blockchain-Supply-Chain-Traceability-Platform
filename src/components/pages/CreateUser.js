import React, { useState } from 'react';
import LoadingOverlay from './ResponseWaiting';

const CreateUser = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contact: '',
    username: '',
    role: '',
    password: '',
    confirmPassword: '',
    manufacturerUrn: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loader, setLoader] = useState(false)
  const [errors, setErrors] = useState({});

  // Validate email format
  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Validate contact number
  const validateContact = (contact) =>
    /^[0-9]{10}$/.test(contact);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.email.trim() || !validateEmail(formData.email))
      newErrors.email = 'Valid email is required';
    if (!formData.contact.trim() || !validateContact(formData.contact))
      newErrors.contact = 'Valid 10-digit contact number is required';
    if (!formData.username.trim())
      newErrors.username = 'Username is required';
    if (!formData.role.trim())
      newErrors.role = 'Role selection is required';
    if (formData.role === 'manufacturer' && !formData.manufacturerUrn.trim())
      newErrors.manufacturerUrn = 'Manufacturer URN is required';
    if (!formData.password.trim())
      newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = (e) => {
    setLoader(true)
    e.preventDefault();

    if (!validateForm()){
      setLoader(false)
      return;
    }

    console.log('User data submitted:', formData);

    fetch(`${process.env.REACT_APP_BACKEND_URL}/create-user`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({formData}),
          credentials: 'include'
    })
    .then(res=>res.json())
    .then(data=>{
        setLoader(false)
        if(data.success){
            alert(data.message)
            window.location.href="/user-list"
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

    // Reset form
    setFormData({
      fullName: '',
      email: '',
      contact: '',
      username: '',
      role: '',
      password: '',
      confirmPassword: '',
      manufacturerUrn: '',
    });
    setErrors({});

  };
  

  return (
    <div className="container my-5" style={{minHeight: '70vh'}}>
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4>Create New User</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                />
                {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Contact</label>
                <input
                  type="text"
                  className={`form-control ${errors.contact ? 'is-invalid' : ''}`}
                  name="contact"
                  value={formData.contact}
                  onChange={handleInputChange}
                />
                {errors.contact && <div className="invalid-feedback">{errors.contact}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                />
                {errors.username && <div className="invalid-feedback">{errors.username}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Role</label>
                <select
                  className={`form-select ${errors.role ? 'is-invalid' : ''}`}
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                >
                  <option value="" disabled>Select Role</option>
                  <option value="admin">Director General, NCB</option>
                  <option value="admin">Zonal Director, NCB</option>
                  <option value="manufacturer">Manufacturer</option>
                  <option value="receiver">Receiver</option>
                  <option value="checkpoint1">Checkpoint 1</option>
                  <option value="checkpoint2">Checkpoint 2</option>
                </select>
                {errors.role && <div className="invalid-feedback">{errors.role}</div>}
              </div>

              {/* Show Manufacturer URN field only if role is "manufacturer" */}
              {formData.role === 'manufacturer' && (
                <div className="col-md-6 mb-3">
                  <label className="form-label">Manufacturer URN</label>
                  <input
                    type="text"
                    className={`form-control ${errors.manufacturerUrn ? 'is-invalid' : ''}`}
                    name="manufacturerUrn"
                    value={formData.manufacturerUrn}
                    onChange={handleInputChange}
                  />
                  {errors.manufacturerUrn && <div className="invalid-feedback">{errors.manufacturerUrn}</div>}
                </div>
              )}

              <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />
                {errors.confirmPassword && (
                  <div className="invalid-feedback">{errors.confirmPassword}</div>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-3">
              Create User
            </button>
          </form>
        </div>
      </div>
      <LoadingOverlay isVisible={loader}/>
    </div>
  );
};

export default CreateUser;
