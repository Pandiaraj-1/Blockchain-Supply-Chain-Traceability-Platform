import React from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <div>
        <nav>
            <Link to='/create-batch'>Create Batch</Link>
        </nav>
    </div>
  )
}

export default Dashboard