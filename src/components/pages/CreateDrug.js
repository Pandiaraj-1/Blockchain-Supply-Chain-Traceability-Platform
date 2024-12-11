import React, { useContext, useEffect, useState } from "react";
import { Dcontext } from "../../context/DataContext";
import LoadingPage from "./Loading";
import LoadingOverlay from "./ResponseWaiting";

const CreateDrugData = () => {
  const { currentUser, isManufacturer } = useContext(Dcontext);

  const [urn, setUrn] = useState("");
  const [drugList, setDrugList] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loader, setLoader] = useState(false)

  const [drugInfo, setDrugInfo] = useState(null);

  console.log(drugInfo)

  useEffect(() => {
    if (currentUser !== null) {
      setUrn(currentUser.urn);
    }
  }, [currentUser]);

  useEffect(() => {
    if (drugInfo !== null) {
      if (drugInfo[0] !== "" || drugInfo[1].length !== 0 || drugInfo[2].length !== 0) {
        if (drugInfo[1].length === drugInfo[2].length) {
          setDrugList((prev) => {
            let tempArr = [...prev];
            drugInfo[1].forEach((data, i) => {
              tempArr.push({
                drugName: data,
                existingQuantity: drugInfo[2][i],
                addedQuantity: 0,
              });
            });
            return tempArr;
          });
        }
      }
    }
  }, [drugInfo]);

  useEffect(() => {
    if (urn !== "") {
      fetch(`${process.env.REACT_APP_BACKEND_URL}/getDrugDataByURN`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ urn }),
        credentials: "include",
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            if (data.data.length !== 0) {
              setDrugInfo(data.data);
            } else {
              setErrorMessage(data.message);
            }
          } else {
            setErrorMessage(data.message);
          }
        })
        .catch((err) => {
          console.log("Trouble in connecting to the Server: ", err);
          alert("Trouble in connecting to the Server! Please try again later.");
        });
    }
  }, [urn]);

  const drugOptions = [
    "Chemical – Acetic Anhydride",
    "Chemical – Ephedrine",
    "Chemical – Pseudoephedrine",
    "Chemical – Anthranilic Acid",
    "Chemical - N-Acetyl Anthranilic Acid",
    "Chemical - 4-Anilino-N-phenethylpiperidine",
    "Chemical - N-Phenethyl-4-Piperidone (NPP)",
  ];

  const handleQuantityChange = (index, value) => {
    setDrugList((prevList) => {
      // Check if the drug exists in the list, if not, initialize it
      const updatedList = [...prevList];
      const drug = updatedList[index];
  
      if (drug) {
        drug.addedQuantity = value ? parseInt(value) : 0;
      } else {
        // If drug does not exist in the list, add it with initial values
        updatedList.push({
          drugName: drugOptions[index],  // Assuming you're using the drug name from the drugOptions array
          existingQuantity: 0,           // Initialize with 0 or any relevant value
          addedQuantity: value ? parseInt(value) : 0,
        });
      }
      return updatedList;
    });
  };
  

  const handleSubmit = async (e) => {
    setLoader(true)
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!urn || drugList.length === 0) {
      setErrorMessage("Please provide a URN and add at least one drug.");
      setLoader(false)
      return;
    }

    const drugNames = [];
    const drugQuantities = [];

    drugList.forEach((drug) => {
      const totalQuantity = Number(drug.existingQuantity) + drug.addedQuantity;
      if (totalQuantity > 0) {
        drugNames.push(drug.drugName);
        drugQuantities.push(totalQuantity);
      }
    });

    if (drugNames.length === 0) {
      setErrorMessage("Please add at least one drug with a valid quantity.");
      setLoader(false)
      return;
    }

    fetch(`${process.env.REACT_APP_BACKEND_URL}/createDrugData`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        urn,
        drugNames,
        drugQuantities,
      }),
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setLoader(false)
        alert(data.message);
        if (data.success) {
          setSuccessMessage("Drug data added successfully!");
          setUrn("");
          setDrugList([]);
          window.location.href = "/";
        } else {
          setErrorMessage(data.message);
        }
      })
      .catch((err) => {
        setLoader(false)
        console.log("Trouble in connecting to the Server: ", err);
        alert("Trouble in connecting to the Server! Please try again later.");
      });
  };

  if (isManufacturer === null) {
    return <LoadingPage />;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header text-white bg-primary">
          <h4>Add Drug Data</h4>
        </div>
        <div className="card-body">
          {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
          {successMessage && <div className="alert alert-success">{successMessage}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="urn" className="form-label">
                URN
              </label>
              <input
                type="text"
                className="form-control"
                id="urn"
                placeholder="Enter URN"
                value={urn}
                onChange={(e) => setUrn(e.target.value)}
                readOnly
                required
              />
            </div>

            <div className="mb-3">
              <h5>Drug List</h5>
              {drugOptions.map((drug, index) => {
                const existingDrug = drugList.find((item) => item.drugName === drug);
                const existingQuantity = existingDrug ? existingDrug.existingQuantity : 0;

                return (
                    <div key={index} className="mb-3">
                    <label htmlFor={drug} className="form-label">
                        {drug}
                    </label>
                    <div className="d-flex">
                        <input
                        type="text"
                        className="form-control me-2"
                        value={existingQuantity}
                        readOnly
                        />
                        <input
                        type="number"
                        className="form-control"
                        placeholder="Add quantity"
                        onChange={(e) => handleQuantityChange(index, e.target.value)}
                        />
                    </div>
                    </div>
                );
                })}

            </div>

            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </div>
      <LoadingOverlay isVisible={loader}/>
    </div>
  );
};

export default CreateDrugData;
