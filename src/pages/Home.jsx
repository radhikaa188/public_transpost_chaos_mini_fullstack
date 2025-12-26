import React, { useContext } from 'react'
import { TransportContext } from '../context/TransportContext'
import RouteSelector from '../components/RouteSelector'
import StopSelector from '../components/StopSelector'
import TimeEstimate from '../components/TimeEstimate'
import CrowdStatus from '../components/CrowdStatus'

const Home = () => {
  const { route, stop } = useContext(TransportContext)

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>Public Transport Tracker</h1>
        <p>Real-time crowd levels and arrival estimates</p>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Select Route</h3>
          <RouteSelector />
        </div>

        {route && (
          <div className="card">
            <h3>Select Stop</h3>
            <StopSelector />
          </div>
        )}

        {stop && (
          <>
            <div className="card">
              <h3>Crowd Level</h3>
              <div className="value"><CrowdStatus /></div>
            </div>
            <div className="card">
              <h3>Estimated Arrival</h3>
              <div className="value"><TimeEstimate /></div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Home