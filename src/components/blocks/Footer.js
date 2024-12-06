import React from 'react';
// import Logo from '../../assets/Logo.png'

const Footer = () => {

    function handleMail(){
        fetch(`${process.env.REACT_APP_BACKEND_URL}/testmail`, {
            method: 'GET',
            headers: {
              'Accept': 'application/json',
            },
            credentials: 'include'
        })
        .then(res=>res.json())
        .then(data=>{
          console.log('Return data: ',data)
        })
        .catch(err=>{
            console.log('Trouble in connecting to the Server: ',err)
            alert("Trouble in connecting to the Server! Please try again later.")
        })
    }

    return (
        <footer className="bg-dark text-white py-4">
            <div className="container text-center">
                <div className="mb-3">
                {/* <img src={Logo} alt="MR Sons Logo" style={{height: '100px'}}/> */}
                    <span className="placeholder bg-primary text-dark p-2 rounded" onClick={handleMail}>
                        Drug Tracker
                    </span>
                </div>
                <p>© 2024 SAN Technovation. All Rights Reserved.</p>
                <p>No-14/1, VSM complex, Kanjikovil Road, Perundurai, Erode, Tamil Nadu, India - 638052</p>
                <p>Phone: +91 95001 73908</p>
            </div>
        </footer>
    );
};

export default Footer;