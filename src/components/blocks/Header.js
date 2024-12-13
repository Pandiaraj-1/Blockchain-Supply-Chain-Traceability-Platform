import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Dcontext } from '../../context/DataContext';
// import Logo from '../../assets/Logo.png'

const Header = () => {

    const {isManufacturer, isAdmin, isAuth} = useContext(Dcontext)


    const handleNavCollapse = () => {
        const navBar = document.getElementById('navbarNav');
        if (navBar && navBar.classList.contains('show')) {
          const bootstrapCollapse = new window.bootstrap.Collapse(navBar, {
            toggle: true,
          });
          bootstrapCollapse.hide();
        }
      }


    const handleLogout = () =>{
        fetch(`${process.env.REACT_APP_BACKEND_URL}/logout`, {
            method: 'GET',
            credentials: 'include'
          })
          .then(res=>res.json())
          .then(data=>{
            alert(data.message)
              if(data.success){
                  window.location.href="/"
              }
              else{
                  alert(data.message)
              }
          })
          .catch(err=>{
              console.log('Trouble in connecting to the Server: ',err)
              alert("Trouble in connecting to the Server! Please try again later.")
          })
    }

    if(isAdmin===null || isManufacturer===null || isAuth===null){
        return <div>Loading</div>
    }
    else{
        return (
            <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
                <div className="container">
                    <a className="navbar-brand fw-bold" href="/">
                        {/* <img src={Logo} alt="MR Sons Logo" style={{height: '100px'}}/> */}
                        <span className=" bg-primary text-dark p-2 rounded">Drug Tracker</span>
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item" >
                                <Link to="/" className="nav-link" onClick={handleNavCollapse}>
                                    Dashboard
                                </Link>
                            </li>
                            {isManufacturer===true&&<li className="nav-item">
                                <Link to="/create-batch" className="nav-link" onClick={handleNavCollapse}>
                                    Create Batch
                                </Link>
                            </li>}
                            {isAuth===true&&<li className="nav-item">
                                <Link to="/geo" className="nav-link" onClick={handleNavCollapse}>
                                    Geo
                                </Link>
                            </li>}
                            {isManufacturer===true&&<li className="nav-item">
                                <Link to="/drugs" className="nav-link" onClick={handleNavCollapse}>
                                    Drugs
                                </Link>
                            </li>}
                            {isAdmin===true&&<li className="nav-item">
                                <Link to="/create-user" className="nav-link" onClick={handleNavCollapse}>
                                    Create User
                                </Link>
                            </li>}
                            {isAdmin===true&&<li className="nav-item">
                                <Link to="/user-list" className="nav-link" onClick={handleNavCollapse}>
                                    Users
                                </Link>
                            </li>}
                            {isAdmin===true&&<li className="nav-item">
                                <Link to="/device-list" className="nav-link" onClick={handleNavCollapse}>
                                    Devices
                                </Link>
                            </li>}
                            {isAdmin===true&&<li className="nav-item">
                                <Link to="/drug-list" className="nav-link" onClick={handleNavCollapse}>
                                    Drugs
                                </Link>
                            </li>}
                            <li className="nav-item">
                                {isAuth===true?
                                <button className='btn bg-primary fw-bold text-light rounded' onClick={()=>{handleLogout();handleNavCollapse()}}>Logout</button>
                                :<Link to="/login" className="nav-link bg-primary fw-bold text-light rounded" onClick={handleNavCollapse}>
                                    Login
                                </Link>
                                
                                }
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        );
    }


};

export default Header;