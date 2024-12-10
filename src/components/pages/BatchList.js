import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dcontext } from '../../context/DataContext';
import LoadingPage from './Loading';

// Dummy data for batches
const batchList = [
  {
    urn: 'URN123456',
    batchNumber: 'BN7890',
    drugName: 'Paracetamol',
    containerId: 'CON123',
    deliveryStatus: 'Shipped',
    lockStatus: 'locked',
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
  const {isManufacturer} = useContext(Dcontext)
  const [batches, setBatches] = useState(null)

  useEffect(()=>{


    fetch(`${process.env.REACT_APP_BACKEND_URL}/getAllContainers`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      credentials: 'include'
  })
  .then(res=>res.json())
  .then(data=>{
    if(data.success){
      setBatches(data.containers)
    }
    else{
      alert(data.message)
    }
  })
  .catch(err=>{
      console.log('Trouble in connecting to the Server: ',err)
      alert("Trouble in connecting to the Server! Please try again later.")
  })

  },[])

  const convertTime = (timeStamp) => {
    const dateObj = new Date(timeStamp);

    const date = dateObj.toLocaleDateString();
    const time = dateObj.toLocaleTimeString();

    return `${date+', '+time}`
  }


  

  const navPage = useNavigate();

  // Function to handle row click (redirect to batch details)
  const handleRowClick = (batchNumber) => {
    navPage(`/container/${batchNumber}`)
  };


  if(batches===null){
    return <LoadingPage/>
  }
  else{
    return (
      <div className="container-fluid my-5" style={{minHeight: '70vh'}}>
        <h2 className='text-center text-primary'>Batch List</h2>
        {(isManufacturer&&isManufacturer===true)&&<div className='text-end'>
          <button className='my-2 btn btn-primary' onClick={()=>window.location.href="/create-batch"}>Create Batch</button>
        </div>}
        <div className='table-responsive'>
          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>Batch Id</th>
                <th>Created at</th>
                <th>Manufacturer</th>
                <th>Delivery Status</th>
                <th>Lock Status</th>
              </tr>
            </thead>
            <tbody>
              {batches&&batches.length===0&&<tr>
                <td className='text-center' colSpan={5}>No Batches found!</td>
              </tr>}
              {batches&&batches.map((batch, index) => (
                <tr key={index} onClick={() => handleRowClick(batch.id)} style={{ cursor: 'pointer' }}>
                  <td>{batch.id}</td>
                  <td>{batch.timestamp}</td>
                  <td>{batch.urn}</td>
                  <td>{batch.status}</td>
                  <td className={`${batch.lockStatus === 'locked' ? 'bg-success' : 'bg-danger'} fw-bold`}>{batch.lockStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

};

export default BatchList;
