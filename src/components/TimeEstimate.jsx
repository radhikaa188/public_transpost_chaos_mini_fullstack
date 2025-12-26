import React, { useContext, useEffect, useState } from 'react'
import { TransportContext } from '../context/TransportContext'

const TimeEstimate = () => {
  const { stop } = useContext(TransportContext)
  const [time, setTime] = useState(null)

  useEffect(() => {
    if (stop) {
      fetch(`http://localhost:5000/crowd/${stop.stopId}`)
        .then(res => res.json())
        .then(data => setTime(data.time))
        .catch(err => console.error("Failed to fetch time estimate:", err))
    } else {
      setTime(null);
    }
  }, [stop])

  if (!stop) return null

  return (
    <span>{time || "Loading..."}</span>
  )
}

export default TimeEstimate