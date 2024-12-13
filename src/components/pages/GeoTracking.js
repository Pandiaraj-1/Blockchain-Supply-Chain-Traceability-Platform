import React, { useState } from "react";

const GeoCheckDemo = () => {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [loader, setLoader] = useState(false);

  const handleCheck = () => {
    if (!latitude || !longitude) {
      alert("Please enter both latitude and longitude!");
      return;
    }

    setLoader(true);

    fetch(`${process.env.REACT_APP_BACKEND_URL}/check-geo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ lat: latitude, lon: longitude }),
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setLoader(false);
        alert(data.message);
      })
      .catch((err) => {
        setLoader(false);
        console.error("Trouble in connecting to the Server: ", err);
        alert("Trouble in connecting to the Server! Please try again later.");
      });
  };

  return (
    <div className="container my-5" style={{minHeight: '75vh'}}>
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10">
          <div className="card shadow border-primary">
            <div className="card-header bg-primary text-white text-center">
              <h4>Geo-Coordinates Validator</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="latitude" className="form-label">
                  Latitude
                </label>
                <input
                  type="text"
                  id="latitude"
                  className="form-control"
                  placeholder="Enter Latitude"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="longitude" className="form-label">
                  Longitude
                </label>
                <input
                  type="text"
                  id="longitude"
                  className="form-control"
                  placeholder="Enter Longitude"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                />
              </div>
              <button
                className="btn btn-primary w-100"
                onClick={handleCheck}
                disabled={loader}
              >
                {loader ? "Checking..." : "Check"}
              </button>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default GeoCheckDemo;
