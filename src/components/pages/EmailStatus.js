import React, { useState } from 'react'
import LoadingOverlay from './ResponseWaiting';

function EmailStatus() {

    const [loader, setLoader] = useState(false)

    const handleUpdation = (value) => {
        fetch(`${process.env.REACT_APP_BACKEND_URL}/update-mailStatus`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({status: value}),
            credentials: "include",
          })
        .then((res) => res.json())
        .then((data) => {
            setLoader(false)
            alert(data.message);
        })
        .catch((err) => {
            setLoader(false)
            console.log("Trouble in connecting to the Server: ", err);
            alert("Trouble in connecting to the Server! Please try again later.");
        });
    }

  return (
    <div className='text-center' style={{minHeight: '75vh'}}>
        <h2 className='mt-4 text-primary'>Email Status</h2>
        <p>Handle the Email triggering status of Emergency Email</p>
        <button className='btn btn-success m-2' onClick={()=>handleUpdation(true)}>Enable Emergency Email</button>
        <button className='btn btn-danger m-2' onClick={()=>handleUpdation(false)}>Disable Emergency Email</button>
        <LoadingOverlay isVisible={loader}/>
    </div>
  )
}

export default EmailStatus