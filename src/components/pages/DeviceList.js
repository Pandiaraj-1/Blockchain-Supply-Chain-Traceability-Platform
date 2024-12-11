import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingPage from './Loading';

// Mock device data
const devices = [
  {
    deviceId: 'D001',
    lockStatus: 'Locked',
    availability: 'Available',
    lastUsed: '2024-12-01 10:30 AM',
  },
  {
    deviceId: 'D002',
    lockStatus: 'Unlocked',
    availability: 'Damaged',
    lastUsed: '2024-12-02 02:15 PM',
  },
  {
    deviceId: 'D003',
    lockStatus: 'Locked',
    availability: 'On Track',
    lastUsed: '2024-12-03 08:00 AM',
  },
];

const DeviceList = () => {
  const navigate = useNavigate();
  const [fetchedDevices, setFetchedDevices] = useState(null)
  const [lockStatus, setLockStatus] = useState(null)
  useEffect(()=>{
    fetch(`${process.env.REACT_APP_BACKEND_URL}/fetch-devices`, {
        method: 'GET',
        credentials: 'include'
    })
    .then(res=>res.json())
    .then(data=>{
        if(data.success){
            setFetchedDevices(data.deviceData)
        }
        else{
            setFetchedDevices([])
        }
        console.log('fetched devies: ',data.deviceData)
    })
    .catch(err=>{
        setFetchedDevices([])
        console.log('Trouble in connecting to the Server: ',err)
        alert("Trouble in connecting to the Server! Please try again later.")
    })
  },[])


  useEffect(()=>{
    if(fetchedDevices){
        
        console.log('chh:',fetchedDevices.feeds.splice(-1)[0].field8)
        const status = fetchedDevices.feeds.splice(-1)[0].field8==='1.00000'
        setLockStatus(status)
    }
  },[fetchedDevices])

  if(fetchedDevices===null||lockStatus===null){
    return <LoadingPage/>
  }
  else{
    return (
        <div className="container my-5" style={{minHeight: '70vh'}}>
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h4>Available Devices</h4>
            </div>
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Device ID</th>
                    <th>Lock Status</th>
                    <th>Last Update</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                    {
                        fetchedDevices&&
                        <tr>
                            <td>{fetchedDevices.channel.id}</td>
                            <td className={`${lockStatus===true?'text-success':'text- '} fw-bold`}>{lockStatus===true?'Locked':'UnLocked'}</td>
                            <td>{fetchedDevices.feeds.splice(-1)[0].created_at}</td>
                            <td>
                                <button
                                className="btn btn-primary btn-sm"
                                onClick={() => navigate(`/devices/${fetchedDevices.channel.id}`)}
                                >
                                View Details
                                </button>
                            </td>
                        </tr>
                    }
                    {   
                        fetchedDevices.length===0&&
                        <tr>
                            <td className='text-center' colSpan={4}>No Devices found!</td>
                        </tr>
                    }
                  {/* {devices.map((device) => (
                    <tr key={device.deviceId}>
                      <td>{device.deviceId}</td>
                      <td>{device.lockStatus}</td>
                      <td>{device.lastUsed}</td>
                      <td>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => navigate(`/devices/${device.deviceId}`)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))} */}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    );
  }

};

export default DeviceList;
