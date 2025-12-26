import React, { useContext, useEffect, useState } from 'react'
import { TransportContext } from '../context/TransportContext'

const RouteSelector = () => {
  const { setRoute } = useContext(TransportContext)
  const [routes, setRoutes] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000/routes')
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch routes");
        return res.json();
      })
      .then(data => {
        setRoutes(data);
        setError(null);
      })
      .catch(err => {
        console.error("Failed to fetch routes:", err);
        setError("Error loading routes. Ensure backend is running.");
      })
  }, [])

  const handleChange = (e) => {
    const selectedRouteId = parseInt(e.target.value);
    const selectedRoute = routes.find(r => r.routeId === selectedRouteId);
    setRoute(selectedRoute);
  }

  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <select onChange={handleChange}>
      <option value="">Select Route</option>
      {routes.map((route) => (
        <option key={route.routeId} value={route.routeId}>
          {route.routeName}
        </option>
      ))}
    </select>
  )
}

export default RouteSelector