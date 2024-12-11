import React, { useContext, useState, useEffect } from "react";
import { Dcontext } from "../../context/DataContext";
import LoadingPage from "./Loading";
import LoadingOverlay from "./ResponseWaiting";

const CreateContainer = () => {
  const [fetchedDevice, setFetchedDevice] = useState(null);
  const { currentUser } = useContext(Dcontext);

  const [formData, setFormData] = useState({
    id: "",
    urn: currentUser.urn.trim().toLowerCase(),
    receiver: "",
    containerId: "",
    tamperSealNo: "",
    drugName: "",
    quantity: "",
    manufacturingDate: "",
    expiryDate: "",
    otherDrugName: "",
    deliveryStatus: ""
  });

  const [errors, setErrors] = useState({});
  const [isOtherDrug, setIsOtherDrug] = useState(false);
  const [loader, setLoader] = useState(false)

  const drugOptions = [
    "Chemical – Acetic Anhydride",
    "Chemical – Ephedrine",
    "Chemical – Pseudoephedrine",
    "Chemical – Anthranilic Acid",
    "Chemical - N-Acetyl Anthranilic Acid",
    "Chemical - 4-Anilino-N-phenethylpiperidine",
    "Chemical - N-Phenethyl-4-Piperidone (NPP)",
  ];

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/fetch-devices-info`, {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFetchedDevice(data.deviceData);
        } else {
          setFetchedDevice(null);
        }
      })
      .catch((err) => {
        console.log('Error in fetching Devices:',err)
        setFetchedDevice(null);
        alert("Error connecting to the server, Please try again later");
      });
  }, []);

  

  const validateForm = () => {
    const newErrors = {};
    if (!formData.id.trim()) newErrors.id = "Batch ID is required.";
    if (!formData.receiver.trim()) newErrors.receiver = "Receiver is required.";
    if (!formData.containerId.trim()) newErrors.containerId = "Container ID is required.";
    if (!formData.tamperSealNo.trim()) newErrors.tamperSealNo = "Tamper Seal Number is required.";
    if (!formData.drugName) newErrors.drugName = "Drug Name is required.";
    if (isOtherDrug && !formData.otherDrugName.trim())
      newErrors.otherDrugName = "Other Drug Name is required.";
    if (!formData.quantity || formData.quantity < 1)
      newErrors.quantity = "Quantity must be a positive number.";
    if (!formData.manufacturingDate)
      newErrors.manufacturingDate = "Manufacturing Date is required.";
    if (!formData.expiryDate) newErrors.expiryDate = "Expiry Date is required.";
    if (!formData.deliveryStatus) newErrors.deliveryStatus = "Delivery Status is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    setLoader(true)
    e.preventDefault();
    if (validateForm()) {

      fetch(`${process.env.REACT_APP_BACKEND_URL}/createContainer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ formData }),
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => {
          setLoader(false)
          alert(data.message);
          if (data.success) {
            setFormData({
                id: "",
                urn: currentUser.urn.trim().toLowerCase(),
                receiver: "",
                containerId: "",
                tamperSealNo: "",
                drugName: "",
                quantity: "",
                manufacturingDate: "",
                expiryDate: "",
                otherDrugName: "",
                deliveryStatus: ""
              })
            window.location.href="/"
          }
        })
        .catch((err) => {
          setLoader(false)
          console.log("Trouble in connecting to the Server: ", err);
          alert("Trouble in connecting to the Server! Please try again later.");
        });

    }
    else{
        setLoader(false)
        alert("Please provide all details!")
    }
  };

  console.log(formData)


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "drugName") {
      setIsOtherDrug(value === "Other");
    }
  };


  if (currentUser === null || fetchedDevice === null) {
    return <LoadingPage />;
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Create Batch</h2>
      <form onSubmit={handleSubmit} className="needs-validation">
        <div className="mb-3">
          <label className="form-label fw-bold">Manufacturer URN</label>
          <input
            type="text"
            value={formData.urn}
            name="urn"
            readOnly
            className="form-control-plaintext"
          />
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Batch ID</label>
          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleChange}
            className="form-control"
          />
          {errors.id && <p className="text-danger">{errors.id}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Receiver/ End User's username</label>
          <input
            type="text"
            name="receiver"
            value={formData.receiver}
            onChange={handleChange}
            className="form-control"
          />
          {errors.receiver && <p className="text-danger">{errors.receiver}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Container ID</label>
          <select
            name="containerId"
            defaultValue={formData.containerId}
            onChange={handleChange}
            className="form-select"
          >
            <option value="" disabled>Select IOT Device Id</option>
            {fetchedDevice && (
              <option value={fetchedDevice.id}>
                {`${fetchedDevice.id} - ${fetchedDevice.name}`}
              </option>
            )}
          </select>
          {errors.containerId && <p className="text-danger">{errors.containerId}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Tamper Seal Number</label>
          <input
            type="text"
            name="tamperSealNo"
            value={formData.tamperSealNo}
            onChange={handleChange}
            className="form-control"
          />
          {errors.tamperSealNo && <p className="text-danger">{errors.tamperSealNo}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Drug Name</label>
          <select
            name="drugName"
            value={formData.drugName}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select Drug</option>
            {drugOptions.map((drug, index) => (
              <option key={index} value={drug}>
                {drug}
              </option>
            ))}
          </select>
          {errors.drugName && <p className="text-danger">{errors.drugName}</p>}
        </div>

        {isOtherDrug && (
          <div className="mb-3">
            <label className="form-label fw-bold">Other Drug Name</label>
            <input
              type="text"
              name="otherDrugName"
              value={formData.otherDrugName}
              onChange={handleChange}
              className="form-control"
            />
            {errors.otherDrugName && <p className="text-danger">{errors.otherDrugName}</p>}
          </div>
        )}

        <div className="mb-3">
          <label className="form-label fw-bold">Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="form-control"
          />
          {errors.quantity && <p className="text-danger">{errors.quantity}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Manufacturing Date</label>
          <input
            type="date"
            name="manufacturingDate"
            value={formData.manufacturingDate}
            onChange={handleChange}
            className="form-control"
          />
          {errors.manufacturingDate && (
            <p className="text-danger">{errors.manufacturingDate}</p>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Expiry Date</label>
          <input
            type="date"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className="form-control"
          />
          {errors.expiryDate && <p className="text-danger">{errors.expiryDate}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-bold">Delivery Status</label>
          <select
            name="deliveryStatus"
            value={formData.deliveryStatus}
            onChange={handleChange}
            className="form-select"
          >
            <option value="" disabled>Select delivery status</option>
            <option value="shipped" disabled={currentUser.role!=='manufacturer'}>Shipped</option>
            <option value="crossedcheckpoint2" disabled={currentUser.role!=='checkpoint1'}>Crossed Checkpoint 1</option>
            <option value="crossedcheckpoint2" disabled={currentUser.role!=='checkpoint1'}>Crossed Checkpoint 2</option>
            <option value="delivered" disabled={currentUser.role!=='receiver'}>Delivered</option>
          </select>
          {errors.deliveryStatus && <p className="text-danger">{errors.deliveryStatus}</p>}
        </div>

        <button type="submit" className="btn btn-primary w-100 my-2">
          Submit
        </button>
      </form>
      <LoadingOverlay isVisible={loader} />
    </div>
  );
};

export default CreateContainer;
