import React, { useState } from "react";

const CreateContainer = () => {
  // Dummy data for container IDs
  const dummyContainerIds = ["C-101", "C-102", "C-103", "C-104", "C-105"];

  const [urn, setUrn] = useState("");
  const [endUser, setEndUser] = useState("");
  const [containers, setContainers] = useState([]);
  const [newContainer, setNewContainer] = useState({
    containerId: "",
    tamperSealNo: "",
    drugName: "",
    quantity: "",
    manufacturingDate: "",
    expiryDate: "",
  });

  // Handle field change for common fields (URN, End User)
  const handleCommonFieldChange = (e) => {
    const { name, value } = e.target;
    if (name === "urn") setUrn(value);
    if (name === "endUser") setEndUser(value);
  };

  // Handle field change for the new container
  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setNewContainer({ ...newContainer, [name]: value });
  };

  // Add a container to the list
  const addContainer = () => {
    if (validateContainer(newContainer)) {
      setContainers([...containers, newContainer]);
      setNewContainer({
        containerId: "",
        tamperSealNo: "",
        drugName: "",
        quantity: "",
        manufacturingDate: "",
        expiryDate: "",
      });
    }
  };

  // Delete a container from the list
  const deleteContainer = (index) => {
    const updatedContainers = containers.filter((_, i) => i !== index);
    setContainers(updatedContainers);
  };

  // Validate container fields
  const validateContainer = (container) => {
    const { containerId, tamperSealNo, drugName, quantity, manufacturingDate, expiryDate } = container;
    if (!containerId || !tamperSealNo || !drugName || !quantity || !manufacturingDate || !expiryDate) {
      alert("All container fields are required!");
      return false;
    }
    if (new Date(manufacturingDate) > new Date(expiryDate)) {
      alert("Manufacturing date cannot be after expiry date!");
      return false;
    }
    if (quantity <= 0) {
      alert("Quantity must be greater than zero!");
      return false;
    }
    return true;
  };

  // Finalize Batch
  const createBatch = () => {
    if (!urn || !endUser) {
      alert("URN and End User fields are required!");
      return;
    }
    if (containers.length === 0) {
      alert("Please add at least one container!");
      return;
    }
    console.log("Batch Created:", { urn, endUser, containers }); // For demonstration
    alert("Batch created successfully!");
    setUrn("");
    setEndUser("");
    setContainers([]);
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4>Create Batch - Add Containers</h4>
        </div>
        <div className="card-body">
          {/* URN Input */}
          <div className="form-group">
            <label htmlFor="urn">URN</label>
            <input
              type="text"
              className="form-control"
              id="urn"
              name="urn"
              value={urn}
              onChange={handleCommonFieldChange}
              placeholder="Enter Unique Reference Number"
            />
          </div>

          {/* End User Input */}
          <div className="form-group">
            <label htmlFor="endUser">End User</label>
            <input
              type="text"
              className="form-control"
              id="endUser"
              name="endUser"
              value={endUser}
              onChange={handleCommonFieldChange}
              placeholder="Enter End User Name or ID"
            />
          </div>

          <hr />

          {/* Container Inputs */}
          <div className="form-group">
            <label htmlFor="containerId">Container ID</label>
            <select
              className="form-control"
              id="containerId"
              name="containerId"
              value={newContainer.containerId}
              onChange={handleFieldChange}
            >
              <option value="">Select Container ID</option>
              {dummyContainerIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="tamperSealNo">Tamper Seal Number</label>
            <input
              type="text"
              className="form-control"
              id="tamperSealNo"
              name="tamperSealNo"
              value={newContainer.tamperSealNo}
              onChange={handleFieldChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="drugName">Drug Name</label>
            <input
              type="text"
              className="form-control"
              id="drugName"
              name="drugName"
              value={newContainer.drugName}
              onChange={handleFieldChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              className="form-control"
              id="quantity"
              name="quantity"
              value={newContainer.quantity}
              onChange={handleFieldChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="manufacturingDate">Manufacturing Date</label>
            <input
              type="date"
              className="form-control"
              id="manufacturingDate"
              name="manufacturingDate"
              value={newContainer.manufacturingDate}
              onChange={handleFieldChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="expiryDate">Expiry Date</label>
            <input
              type="date"
              className="form-control"
              id="expiryDate"
              name="expiryDate"
              value={newContainer.expiryDate}
              onChange={handleFieldChange}
            />
          </div>
          <button className="btn btn-secondary mt-3" onClick={addContainer}>
            Add Container
          </button>
        </div>
      </div>

      {/* List of containers */}
      <div className="mt-4">
        <h5>Added Containers</h5>
        {containers.length > 0 ? (
          <ul className="list-group">
            {containers.map((container, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                {container.drugName} - {container.containerId}
                <button className="btn btn-danger btn-sm" onClick={() => deleteContainer(index)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No containers added yet.</p>
        )}
      </div>

      {/* Finalize Batch */}
      <button className="btn btn-primary mt-4" onClick={createBatch}>
        Create Batch
      </button>
    </div>
  );
};

export default CreateContainer;
