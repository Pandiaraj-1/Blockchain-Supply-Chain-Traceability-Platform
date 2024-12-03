import React from 'react';
// import Logo from '../../assets/Logo.png'

const Footer = () => {
    return (
        <footer className="bg-dark text-white py-4">
            <div className="container text-center">
                <div className="mb-3">
                {/* <img src={Logo} alt="MR Sons Logo" style={{height: '100px'}}/> */}
                    <span className="placeholder bg-secondary text-white p-2 rounded">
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