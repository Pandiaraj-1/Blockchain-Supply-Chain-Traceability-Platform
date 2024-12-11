import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingPage from './Loading';

// const users = [
//   { userId: 'U001', fullName: 'John Doe', contact: '9876543210', role: 'Admin' },
//   { userId: 'U002', fullName: 'Jane Smith', contact: '8765432109', role: 'Manufacturer' },
//   { userId: 'U003', fullName: 'Alice Johnson', contact: '7654321098', role: 'Receiver' },
//   { userId: 'U004', fullName: 'Bob Brown', contact: '6543210987', role: 'Checkpoint1' },
// ];

const UserList = () => {
  const navigate = useNavigate();
  const [fetchedUsers, setFetchedUsers] = useState(null)

  const handleUserClick = (userId) => {
    navigate(`/user/${userId}`); // Redirect to detail page with userId as a parameter
  };

  useEffect(()=>{
    fetch(`${process.env.REACT_APP_BACKEND_URL}/fetch-users`, {
        method: 'GET',
        credentials: 'include'
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.success){
            setFetchedUsers(data.Users)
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



  if(fetchedUsers===null){
    return <LoadingPage/>
  }
  else{
    return (
        <div className="container-fluid my-5" style={{minHeight: '70vh'}}>
            <div className='text-end'>
                <button className='btn btn-primary my-2' onClick={()=>window.location.href="/create-user"}>Create User</button>
            </div>
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4>User List</h4>
            </div>
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead className="table-light">
                  <tr>
                    <th>User ID</th>
                    <th>Full Name</th>
                    <th>Contact</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                    {
                        (fetchedUsers.length===0)&&
                        <tr>
                            <td colSpan={4} className='text-center'>No Users found!</td>
                        </tr>
                    }
                  {(fetchedUsers&&fetchedUsers.length>0)&&fetchedUsers.map((user) => (
                    <tr
                      key={user.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => handleUserClick(user.id)}
                    >
                      <td>{user.id}</td>
                      <td>{user.fullname}</td>
                      <td>{user.contact}</td>
                      <td>{user.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    );
  }
};

export default UserList;
