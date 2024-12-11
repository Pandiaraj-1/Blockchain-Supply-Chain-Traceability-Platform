import React, { useEffect, useState } from "react";
import LoadingPage from "./Loading"; // Assuming you have a loading page component.

const DrugList = () => {
  const [drugData, setDrugData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Fetch the latest drug data when the component mounts
    fetch(`${process.env.REACT_APP_BACKEND_URL}/getLatestDrugData`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // If you need to send cookies or credentials with the request
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setDrugData(data.uniqueData); // Store the unique drug data in state
        } else {
          setErrorMessage(data.message); // Show error message if request fails
        }
      })
      .catch((err) => {
        console.log("Error fetching drug data: ", err);
        setErrorMessage("Failed to fetch drug data. Please try again later.");
      })
      .finally(() => {
        setLoading(false); // Set loading state to false once the data is fetched
      });
  }, []);

  if (loading) {
    return <LoadingPage />; // Show a loading page while data is being fetched
  }

  return (
    <div className="container mt-5" style={{minHeight: '70vh'}}>
      <h3 className="text-primary">Latest Drug Data</h3>
      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      <div className="list-group">
        {drugData.length === 0 ? (
          <div className="alert alert-info">No drug data available.</div>
        ) : (
          drugData.map((record) => (
            <div className="list-group-item m-1" key={record.urn}>
              <h5 className="bg-primary textlight d-inline px-2">URN: {record.urn}</h5>
              <ul>
                <li><strong>Timestamp:</strong> {new Date(record.timestamp * 1000).toLocaleString()}</li>
                <li className="w-100 text-wrap"><p className="text-wrap d-inline" style={{wordWrap: "break-word"}}><strong>Data Hash:</strong> {record.dataHash}</p></li>
              </ul>

              <div className="table-responsive">
                {/* Drug Names and Quantities displayed in a table */}
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Drug Name</th>
                      <th>Quantity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {record.drugNames.map((name, index) => (
                      <tr key={index}>
                        <td>{name}</td>
                        <td>{record.drugQuantities[index]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p><strong>Total Quantity:</strong> {record.totalQuantity}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DrugList;
