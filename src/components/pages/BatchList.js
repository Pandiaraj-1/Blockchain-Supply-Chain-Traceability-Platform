import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// Dummy data for batches
const batchList = [
  {
    urn: 'URN123456',
    batchNumber: 'BN7890',
    drugName: 'Paracetamol',
    containerId: 'CON123',
    deliveryStatus: 'Shipped',
    lockStatus: 'locked', // Can be 'locked' or 'unlocked'
  },
  {
    urn: 'URN123457',
    batchNumber: 'BN7891',
    drugName: 'Aspirin',
    containerId: 'CON124',
    deliveryStatus: 'Shipped',
    lockStatus: 'unlocked',
  },
];

const BatchList = () => {

  

  const navPage = useNavigate();

  // Function to handle row click (redirect to batch details)
  const handleRowClick = (batchNumber) => {
    navPage(`/batch/${batchNumber}`)
  };

  return (
    <div className="container my-5" style={{minHeight: '70vh'}}>
      <h2 className='text-center text-primary'>Batch List</h2>
      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Batch Number</th>
            <th>Drug Name</th>
            <th>Container ID</th>
            <th>Delivery Status</th>
            <th>Lock Status</th>
          </tr>
        </thead>
        <tbody>
          {batchList.map((batch, index) => (
            <tr key={index} onClick={() => handleRowClick(batch.batchNumber)} style={{ cursor: 'pointer' }}>
              <td>{batch.batchNumber}</td>
              <td>{batch.drugName}</td>
              <td>{batch.containerId}</td>
              <td>{batch.deliveryStatus}</td>
              <td className={`${batch.lockStatus === 'locked' ? 'bg-success' : 'bg-danger'} fw-bold`}>{batch.lockStatus}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BatchList;
