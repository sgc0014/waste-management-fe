import React from 'react'
import Mapbox from './components/Mapbox'
import LayoutContainer from '../../Containers/DashboardLayout';


function DriverDashboard() {
  return (
    <div>
      <LayoutContainer>

        <Mapbox />
      </LayoutContainer>
    </div>
  )
}

export default DriverDashboard