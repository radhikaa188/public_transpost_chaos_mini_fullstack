import React, { useContext, useEffect, useState } from 'react'
import { TransportContext } from '../context/TransportContext'

const CrowdStatus = () => {
  const { stop } = useContext(TransportContext)
  const [crowd, setCrowd] = useState(null)

  useEffect(() => {
    if (stop) {
      fetch(`http://localhost:5000/crowd/${stop.stopId}`)
        .then(res => res.json())
        .then(data => setCrowd(data.crowd))
        .catch(err => console.error("Failed to fetch crowd status:", err))
    } else {
      setCrowd(null);
    }
  }, [stop])

  if (!stop) return null

  return (
    <span className={crowd === 'High' ? 'text-red' : crowd === 'Medium' ? 'text-yellow' : 'text-green'}>
      {crowd || "Loading..."}
    </span>
  )
}

export default CrowdStatus