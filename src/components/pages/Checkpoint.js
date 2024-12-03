import React from 'react'
import QRCodeReader from '../qr/Qr'

function Checkpoint() {
  return (
    <div className='text-center'>
        <h1 className='my-2 text-primary'>Checkpoint</h1>
        <QRCodeReader/>
    </div>
  )
}

export default Checkpoint