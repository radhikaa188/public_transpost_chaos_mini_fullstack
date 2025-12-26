import React, { useContext, useEffect, useState } from 'react'
import { TransportContext } from '../context/TransportContext'

const StopSelector = () => {
  const { route, setStop } = useContext(TransportContext)
  const [stops, setStops] = useState([])

  useEffect(() => {
    if (route) {
      fetch(`http://localhost:5000/stops/${route.routeId}`)
        .then(res => res.json())
        .then(data => setStops(data))
        .catch(err => console.error("Failed to fetch stops:", err))
    } else {
      setStops([]);
    }
  }, [route])

  const handleChange = (e) => {
    const selectedStopId = parseInt(e.target.value);
    const selectedStop = stops.find(s => s.stopId === selectedStopId);
    setStop(selectedStop);
  }

  if (!route) return null

  return (
    <select onChange={handleChange}>
      <option value="">Select Stop</option>
      {stops.map((stop) => (
        <option key={stop.stopId} value={stop.stopId}>
          {stop.name}
        </option>
      ))}
    </select>
  )
}

export default StopSelector