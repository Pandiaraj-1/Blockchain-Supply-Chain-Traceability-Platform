import React, { useEffect, useState } from "react";
import LoadingPage from "./Loading";

const DeviceDetails = () => {

    const [deviceInfo, setDeviceInfo] = useState(null)

  // Sample device data
//   const deviceInfo = {
//     channel: {
//       id: 2774098,
//       created_at: "2024-12-04T05:19:34Z",
//       name: "smart_container",
//       updated_at: "2024-12-04T05:19:34Z",
//     },
//     feeds: [
//       {
//         created_at: "2024-12-04T06:19:53Z",
//         field1: "677.00000",
//         field2: "0.00000",
//         field3: "0.00000",
//         field4: "28.00000",
//         field5: "61.00000",
//         field6: "0.00000",
//         field7: "0.00000",
//         field8: "1.00000",
//       },
//       // Additional feeds...
//     ],
//   };

  const [selectedFeed, setSelectedFeed] = useState(null);
  const [channel, setChannel] = useState(null)
  const [feeds, setFeeds] = useState(null)

  useEffect(()=>{
    fetch(`${process.env.REACT_APP_BACKEND_URL}/fetch-devices`, {
        method: 'GET',
        credentials: 'include'
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.success){
            setDeviceInfo(data.deviceData)
            console.log('data received: ',data.deviceData)
        }
        else{
            setDeviceInfo([])
            console.log("received data: ",data)
        }
        console.log('fetched devies: ',data.deviceData)
    })
    .catch(err=>{
        setDeviceInfo([])
        console.log('Trouble in connecting to the Server: ',err)
        alert("Trouble in connecting to the Server! Please try again later.")
    })
  },[])

  useEffect(()=>{
    if(deviceInfo!==null){
        setChannel(deviceInfo.channel)
        setFeeds(deviceInfo.feeds)
        console.log('deviceData: ',deviceInfo.channel)
      
    }
  },[deviceInfo])

  console.log('deviceInfo:',deviceInfo)
  console.log('feeds:',feeds)
  console.log('channel:',channel)

    if(deviceInfo===null||channel===null||feeds===null){
        return <LoadingPage/>
    }
    else if(deviceInfo.length===0){
        return(
            <div className="text-center" style={{minHeight:'70vh'}}>
                <p>No Data Available!</p>
            </div>
        )
    }
    else{
        return (
            <div className="container my-4">
              {/* Channel Details */}
              <div className="card bg-primary text-white mb-4">
                <div className="card-body">
                  <h5 className="card-title">Channel Details</h5>
                  <p><strong>ID:</strong> {channel.id}</p>
                  <p><strong>Created At:</strong> {new Date(channel.created_at).toLocaleString()}</p>
                  <p><strong>Name:</strong> {channel.name}</p>
                  <p><strong>Updated At:</strong> {new Date(channel.updated_at).toLocaleString()}</p>
                  <p className={`${feeds.slice(-1)[0].field8==='1.00000'?'bg-success':'bg-danger'}`}><strong className="text-light">Lock Status:</strong> {feeds.slice(-1)[0].field8==='1.00000'?'Locked':'Unlocked'}</p>
                  <button className="btn btn-light" onClick={()=>window.open(`https://www.google.com/maps?q=${feeds.splice(-1)[0].field6},${feeds.splice(-1)[0].field7}`)}>View current location</button>
                </div>
              </div>
              {/* Feeds List */}
              <h5>Feeds</h5>
              <ul className="list-group">
                {feeds.map((feed, index) => (
                  <li
                    key={index}
                    className="list-group-item d-flex justify-content-between align-items-center"
                    onClick={() => setSelectedFeed(feed)}
                    style={{ cursor: "pointer" }}
                  >
                    <span>{new Date(feed.created_at).toLocaleString()}</span>
                    <span className={`badge ${feed.field8 === "1.00000" ? "bg-success" : "bg-danger"}`}>
                      {feed.field8 === "1.00000" ? "Locked" : "Unlocked"}
                    </span>
                  </li>
                ))}
              </ul>
        
              {/* Feed Details Modal */}
              {selectedFeed && (
                <div
                  className="modal show d-block"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                  onClick={() => setSelectedFeed(null)}
                >
                  <div
                    className="modal-dialog modal-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title">Feed Details</h5>
                        <button
                          type="button"
                          className="btn-close"
                          onClick={() => setSelectedFeed(null)}
                        ></button>
                      </div>
                      <div className="modal-body">
                        <p><strong>Created At:</strong> {new Date(selectedFeed.created_at).toLocaleString()}</p>
                        <p><strong>Field1 (LDR):</strong> {selectedFeed.field1}</p>
                        <p><strong>Field2 (Force Sensor):</strong> {selectedFeed.field2}</p>
                        <p><strong>Field3 (Vibration Sensor):</strong> {selectedFeed.field3}</p>
                        {/* <p><strong>Field4 (Temperature in Celsius):</strong> {selectedFeed.field4}°C</p>
                        <p><strong>Field5 (Humidity):</strong> {selectedFeed.field5}</p> */}
                        <p><strong>Field4 (Latitude):</strong> {selectedFeed.field6}</p>
                        <p><strong>Field5 (Longitude):</strong> {selectedFeed.field7}</p>
                        <p className={`${selectedFeed.field8 === "1.00000" ? "text-success" : "text-danger"}`}><strong className="text-dark">Field6 (Lock Status):</strong> {selectedFeed.field8 === "1.00000" ? "Locked" : "Unlocked"}</p>
                        <button className="btn btn-outline-primary" onClick={()=>window.open(`https://www.google.com/maps?q=${selectedFeed.field6},${selectedFeed.field7}`)}>View in map</button>
                      </div>
                      <div className="modal-footer">
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => setSelectedFeed(null)}
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
        );
    }
};

export default DeviceDetails;
