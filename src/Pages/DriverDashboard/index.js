import React from 'react';
import "../../App.css";
import LayoutContainer from '../../Containers/MiniLayout';
import Mapbox from './components/Mapbox';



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