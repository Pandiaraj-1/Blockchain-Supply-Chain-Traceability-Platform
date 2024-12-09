import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import LoadingPage from './Loading';
import LoadingOverlay from './ResponseWaiting';

// Mock user data for demonstration
// const users = [
//   { userId: 'U001', fullName: 'John Doe', contact: '9876543210', role: 'Admin', email: 'john@example.com' },
//   { userId: 'U002', fullName: 'Jane Smith', contact: '8765432109', role: 'Manufacturer', manufacturerUrn: 'URN001' },
//   { userId: 'U003', fullName: 'Alice Johnson', contact: '7654321098', role: 'Receiver', email: 'alice@example.com' },
//   { userId: 'U004', fullName: 'Bob Brown', contact: '6543210987', role: 'Checkpoint1', email: 'bob@example.com' },
// ];

const UserDetail = () => {
  const { userId } = useParams();
  
  const [fetchedUser, setFetchedUser] = useState(null)
  const [loader, setLoader] = useState(false)

  // Find the user by userId
//   const user = users.find((u) => u.userId === userId);
  const [formData, setFormData] = useState(fetchedUser || {});

  // Update state on input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission (for now, just log the data)
  const handleSubmit = (e) => {
    setLoader(true)
    e.preventDefault();
    console.log('Updated User Data:', formData);
    if(formData.id===Number(userId) && formData.fullname!=='' && formData.username!=='' && formData.email!=='' && formData.contact!=='' && formData.role!==''){
        fetch(`${process.env.REACT_APP_BACKEND_URL}/update-user`, {
            method: 'POST',
            headers: {
                "Content-type": "application/json"
            },
            credentials: 'include',
            body: JSON.stringify({formData})
        })
        .then(res=>res.json())
        .then(data=>{
            setLoader(false)
            alert(data.message)
            if(data.success){
                window.location.href="/user-list"
            }
        })
        .catch(err=>{
            setLoader(false)
            console.log('Trouble in connecting to the Server: ',err)
            alert("Trouble in connecting to the Server! Please try again later.")
        })
    }
    else{
        setLoader(false)
        alert('Please provide all details!')
    }


  };


  useEffect(()=>{
    fetch(`${process.env.REACT_APP_BACKEND_URL}/fetch-user`, {
        method: 'POST',
        headers: {
            "Content-type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({userId})
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.success){
            setFetchedUser(data.User)
            setFormData(data.User)
        }
        else{
            alert(data.message)
        }
    })
    .catch(err=>{
        console.log('Trouble in connecting to the Server: ',err)
        alert("Trouble in connecting to the Server! Please try again later.")
    })
  },[])
  

  console.log('form Data:', formData);

  if (fetchedUser===null) {
    return <LoadingPage/>;
  }
  else{
    return (
        <div className="container-fluid my-5">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4>Edit User Details</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="userId" className="form-label">User ID</label>
                  <input
                    type="text"
                    id="userId"
                    className="form-control"
                    value={formData.id}
                    readOnly
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullname"
                    className="form-control"
                    value={formData.fullname}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="userName" className="form-label">Username</label>
                  <input
                    type="text"
                    id="userName"
                    name="username"
                    className="form-control"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="contact" className="form-label">Contact</label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    className="form-control"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="role" className="form-label">Role</label>
                  <select
                    id="role"
                    name="role"
                    className="form-select"
                    defaultValue={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="admin">Admin</option>
                    <option value="manufacturer">Manufacturer</option>
                    <option value="receiver">Receiver</option>
                    <option value="checkpoint1">Checkpoint 1</option>
                    <option value="checkpoint2">Checkpoint 2</option>
                  </select>
                </div>
                {formData.role === 'manufacturer' && (
                  <div className="mb-3">
                    <label htmlFor="manufacturerUrn" className="form-label">Manufacturer URN</label>
                    <input
                      type="text"
                      id="manufacturerUrn"
                      name="manufacturerUrn"
                      className="form-control"
                      value={formData.urn || ''}
                      onChange={handleChange}
                    />
                  </div>
                )}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter new password"
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </form>
            </div>
          </div>
          <LoadingOverlay isVisible={loader}/>
        </div>
    );
  }






};

export default UserDetail;
