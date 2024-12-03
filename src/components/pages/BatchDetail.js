import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// Real batch data for the receiver
const batchData = {
  BN7890: [
    {
      urn: 'URN123456',
      batchNumber: 'BN7890',
      drugName: 'Paracetamol',
      quantity: 1000,
      manufacturer: 'ABC Pharma',
      endUser: 'John Doe (Receiver)',
      dateOfManufacturing: '2024-11-01',
      expiryDate: '2025-11-01',
      tamperSealNo: 'TS123456789',
      containerId: 'CON123',
      deliveryStatus: 'Shipped',
      lockStatus: 'locked',
    },
    {
      urn: 'URN123457',
      batchNumber: 'BN7890',
      drugName: 'Paracetamol',
      quantity: 500,
      manufacturer: 'ABC Pharma',
      endUser: 'John Doe (Receiver)',
      dateOfManufacturing: '2024-11-01',
      expiryDate: '2025-11-01',
      tamperSealNo: 'TS123456790',
      containerId: 'CON124',
      deliveryStatus: 'Shipped',
      lockStatus: 'unlocked',
    },
  ],
  BN7891: [
    {
      urn: 'URN123458',
      batchNumber: 'BN7891',
      drugName: 'Aspirin',
      quantity: 1000,
      manufacturer: 'XYZ Pharma',
      endUser: 'Jane Doe (Receiver)',
      dateOfManufacturing: '2024-12-01',
      expiryDate: '2025-12-01',
      tamperSealNo: 'TS123456791',
      containerId: 'CON125',
      deliveryStatus: 'Shipped',
      lockStatus: 'locked',
    },
    {
      urn: 'URN123459',
      batchNumber: 'BN7891',
      drugName: 'Aspirin',
      quantity: 500,
      manufacturer: 'XYZ Pharma',
      endUser: 'Jane Doe (Receiver)',
      dateOfManufacturing: '2024-12-01',
      expiryDate: '2025-12-01',
      tamperSealNo: 'TS123456792',
      containerId: 'CON126',
      deliveryStatus: 'Shipped',
      lockStatus: 'unlocked',
    },
  ],
};

const BatchDetail = () => {
  const { batchNumber } = useParams();
  const [batch, setBatch] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data from the backend
    setTimeout(() => {
      setBatch(batchData[batchNumber] || []);
      setLoading(false);
    }, 1500); // Simulated delay for data fetching
  }, [batchNumber]);

  const [deliveryStatus, setDeliveryStatus] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // Handle update of delivery status
  const handleUpdateStatus = (containerId) => {
    const updatedBatch = batch.map(item => {
      if (item.containerId === containerId && item.deliveryStatus === 'Shipped') {
        item.deliveryStatus = 'Delivered';
      }
      return item;
    });

    setBatch(updatedBatch);
    setStatusMessage(`Batch with Container ID ${containerId} marked as delivered.`);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container my-5">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4>Batch Details - Receiver</h4>
        </div>
        <div className="card-body">
          {batch && batch.length > 0 ? (
            <>
              {/* Common Batch Information (display only once for the batch) */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <h3 className='text-primary'>Batch Information</h3>
                    <div className='ms-2'>
                        <p className=""><strong>Batch Number:</strong> {batch[0].batchNumber}</p>
                        <p className=""><strong>URN:</strong> {batch[0].urn}</p>
                        <p className=""><strong>Manufacturer:</strong> {batch[0].manufacturer}</p>
                        <p className=""><strong>End User:</strong> {batch[0].endUser}</p>
                    </div>
                </div>
              </div>

              {/* Container-specific details for each container */}
              {batch.map((item) => (
                <div key={item.containerId} className="row mb-3">
                    <hr/>
                  {/* Additional Details (Container ID, Delivery Status, Lock Status, etc.) */}
                  <div className="col-md-6">
                    <ul className="list-group">
                      <li className="list-group-item"><strong>Drug Name:</strong> {item.drugName}</li>
                      <li className="list-group-item"><strong>Quantity:</strong> {item.quantity}</li>
                      <li className="list-group-item"><strong>Date of Manufacturing:</strong> {item.dateOfManufacturing}</li>
                      <li className="list-group-item"><strong>Expiry Date:</strong> {item.expiryDate}</li>
                      <li className="list-group-item"><strong>Tamper Seal No:</strong> {item.tamperSealNo}</li>
                      <li className="list-group-item"><strong>Container ID:</strong> {item.containerId}</li>
                      <li className="list-group-item"><strong>Delivery Status:</strong> {item.deliveryStatus}</li>
                      <li className="list-group-item"><strong>Lock Status:</strong> {item.lockStatus}</li>
                    </ul>
                  </div>

                  {/* Delivery Status Update Button */}
                  <div className="col-md-6 d-flex align-items-center justify-content-center">
                    <button
                      className={`btn ${item.lockStatus === 'locked' ? 'btn-success' : 'btn-danger'}`}
                      onClick={() => handleUpdateStatus(item.containerId)}
                    >
                      Update Status
                    </button>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div>No batch data available.</div>
          )}

          {/* Status Message */}
          {statusMessage && (
            <div className="mt-3 alert alert-info">
              {statusMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BatchDetail;
