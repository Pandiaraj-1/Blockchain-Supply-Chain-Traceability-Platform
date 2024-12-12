import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Dcontext } from '../../context/DataContext';
import LoadingPage from './Loading';
import LoadingOverlay from './ResponseWaiting';

// const containerData = {
//   CON123: {
//     urn: 'URN123456',
//     batchNumber: 'BN7890',
//     drugName: 'Paracetamol',
//     quantity: 1000,
//     manufacturer: 'ABC Pharma',
//     endUser: 'John Doe (Receiver)',
//     dateOfManufacturing: '2024-11-01',
//     expiryDate: '2025-11-01',
//     tamperSealNo: 'TS123456789',
//     containerId: 'CON123',
//     deliveryStatus: 'Shipped',
//     lockStatus: 'locked',
//   },
//   CON124: {
//     urn: 'URN123457',
//     batchNumber: 'BN7890',
//     drugName: 'Paracetamol',
//     quantity: 500,
//     manufacturer: 'ABC Pharma',
//     endUser: 'John Doe (Receiver)',
//     dateOfManufacturing: '2024-11-01',
//     expiryDate: '2025-11-01',
//     tamperSealNo: 'TS123456790',
//     containerId: 'CON124',
//     deliveryStatus: 'Shipped',
//     lockStatus: 'unlocked',
//   },
// };

const ContainerDetail = () => {

  
  const {isAuth, isReceiver, isCheckpoint1, isCheckpoint2} = useContext(Dcontext)

  const { containerId } = useParams();
  const [container, setContainer] = useState(null);
  const [loader, setLoader] = useState(false)
  const [note, setNote] = useState('')

  console.log(container)
  useEffect(() => {
    if(containerId){
      fetch(`${process.env.REACT_APP_BACKEND_URL}/getContainerById`, {
        method: 'POST',
        headers: {
          "Content-type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({id:containerId})
      })
      .then(res=>res.json())
      .then(data=>{

        if(data.success){
          setContainer(data.container)
        }
        else{
          alert(data.message)
        }
      })
      .catch(err=>{
          console.log('Trouble in connecting to the Server: ',err)
          alert("Trouble in connecting to the Server! Please try again later.")
      })
    }
  }, [containerId]);

  console.log('ccc:',container)

  const handleUpdateStatus = () => {
    setLoader(true)
    fetch(`${process.env.REACT_APP_BACKEND_URL}/update-container`, {
      method: 'POST',
      headers: {
        "Content-type": "application/json"
      },
      credentials: 'include',
      body: JSON.stringify({formData: container})
    })
    .then(res=>res.json())
    .then(data=>{
      setLoader(false)
        if(data.success){
            alert(data.message)
            window.location.reload()
        }
        else{
            alert(data.message)
        }
    })
    .catch(err=>{
      setLoader(false)
        console.log('Trouble in connecting to the Server: ',err)
        alert("Trouble in connecting to the Server! Please try again later.")
    })
  };

  console.log("Note: ",note)


  const handleReportSubmission = () =>{
    setLoader(true)
    if(note===''){
      alert('Please enter a Note!')
      setLoader(false)
      return
    }
    fetch(`${process.env.REACT_APP_BACKEND_URL}/reportcheckpoint`, {
      method: 'POST',
      headers: {
        "Content-type": "application/json"
      },
      credentials: 'include',
      body: JSON.stringify({formData: container, note: note})
    })
    .then(res=>res.json())
    .then(data=>{
      setLoader(false)
        if(data.success){
            alert(data.message)
            window.location.reload()
        }
        else{
            alert(data.message)
        }
    })
    .catch(err=>{
      setLoader(false)
        console.log('Trouble in connecting to the Server: ',err)
        alert("Trouble in connecting to the Server! Please try again later.")
    })
  }


  if (!container||isAuth===null) return <LoadingPage/>;

  return (
    <div className="container-fluid my-5">
      <div className='text-start'>
        <button className='btn btn-primary my-2' onClick={()=>window.location.href=`/`}><i className='bi bi-arrow-left'></i> Batch page</button>
      </div>
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4>Batch Details</h4>
        </div>
        <div className="card-body">

        <div className='text-end'>
          {
            isCheckpoint1===true&&(
              <button className={`btn btn-${container.status === 'crossedcheckpoint1' ? 'secondary' : 'primary'}`} style={{height: 'max-content'}} disabled={(isCheckpoint1===true&&container.status==='crossedcheckpoint1')||container.status==='crossedcheckpoint1'} onClick={handleUpdateStatus}>Mark Checkpoint 1</button>
            )
          }
          {
            isCheckpoint2===true&&(
              <button className={`btn btn-${container.status === 'crossedcheckpoint2' ? 'secondary' : 'primary'}`} style={{height: 'max-content'}} disabled={(isCheckpoint2===true&&(container.status==='crossedcheckpoint2'||container.status==='shipped'))||container.status==='crossedcheckpoint2'} onClick={handleUpdateStatus}>Mark Checkpoint 2</button>
            )
          }
          {
            isReceiver===true&&(
              <button className={`btn btn-${container.status === 'delivered' ? 'secondary' : 'primary'}`} style={{height: 'max-content'}} disabled={(isReceiver===true)&&container.status==='delivered'} onClick={handleUpdateStatus}>Mark as Delivered</button>
            )
          }
      </div>

            <p><strong>Batch Number:</strong> {container.id}</p>
            <p><strong>URN:</strong> {container.urn}</p>
            <p><strong>Manufacturer:</strong> {container.manufacturer}</p>
            <p><strong>Receiver:</strong> {container.receiver}</p>
            <p className='text-info' role='button' onClick={()=>window.location.href="/devices/2774098"}><strong className='text-dark'>Container ID:</strong> {container.containerId}</p>
            <p><strong>Drug Name:</strong> {container.drugName}</p>
            <p><strong>Quantity:</strong> {container.quantity}</p>
            <p><strong>Date of Manufacturing:</strong> {container.manufacturingDate}</p>
            <p><strong>Expiry Date:</strong> {container.expiryDate}</p>
            <p><strong>Tamper Seal No:</strong> {container.tamperSealNo}</p>
            <p><strong>Delivery Status:</strong> {container.status}</p>
            <p className={`${container.lockStatus==='locked'?'text-success':'text-danger'} fw-bold`}><strong className='text-dark'>Lock Status:</strong> {container.lockStatus}</p>

            <div className='my-2'>
              {
                isCheckpoint1===true&&(
                  <div className='d-flex flex-wrap justify-content-center align-items-center gap-2 col-12'>
                    <textarea className="border border-secondary rounded orm-control col-10 col-md-8 col-lg-6 col-xl-4 " placeholder="Note of Malfunction" id="floatingTextarea" row={1} required value={note} onChange={(e)=>setNote(e.target.value)}></textarea>
                    <button className={`btn btn-outline-${container.status === 'crossedcheckpoint1' ? 'secondary' : 'danger'}`} disabled={(isCheckpoint1===true&&container.status==='crossedcheckpoint1')||container.status==='crossedcheckpoint1'} onClick={handleReportSubmission}>Report Malfunction</button>
                  </div>
                )
              }
              {
                isCheckpoint2===true&&(
                  <div className='d-flex flex-wrap justify-content-center align-items-center gap-2 col-12'>
                    <textarea className="border border-secondary rounded orm-control col-10 col-md-8 col-lg-6 col-xl-4 " placeholder="Note of Malfunction" id="floatingTextarea" row={1} required value={note} onChange={(e)=>setNote(e.target.value)}></textarea>
                    <button className={`btn btn-outline-${container.status === 'crossedcheckpoint2' ? 'secondary' : 'danger'}`} disabled={(isCheckpoint2===true&&(container.status==='crossedcheckpoint2'||container.status==='shipped'))||container.status==='crossedcheckpoint2'} onClick={handleReportSubmission}>Report Malfunction</button>
                  </div>
                )
              }
            </div>

            <div className='text-center mt-4'>
                {
                  isCheckpoint1===true&&(
                    <button className={`btn btn-${container.status === 'crossedcheckpoint1' ? 'secondary' : 'primary'}`} style={{height: 'max-content'}} disabled={(isCheckpoint1===true&&container.status==='crossedcheckpoint1')||container.status==='crossedcheckpoint1'} onClick={handleUpdateStatus}>Mark Checkpoint 1</button>
                  )
                }
                {
                  isCheckpoint2===true&&(
                    <button className={`btn btn-${container.status === 'crossedcheckpoint2' ? 'secondary' : 'primary'}`} style={{height: 'max-content'}} disabled={(isCheckpoint2===true&&(container.status==='crossedcheckpoint2'||container.status==='shipped'))||container.status==='crossedcheckpoint2'} onClick={handleUpdateStatus}>Mark Checkpoint 2</button>
                  )
                }
                {
                  isReceiver===true&&(
                    <button className={`btn btn-${container.status === 'delivered' ? 'secondary' : 'primary'}`} style={{height: 'max-content'}} disabled={(isReceiver===true)&&container.status==='delivered'} onClick={handleUpdateStatus}>Mark as Delivered</button>
                  )
                }
            </div>

        </div>
      </div>
      <LoadingOverlay isVisible={loader} />
    </div>
  );
};

export default ContainerDetail;
