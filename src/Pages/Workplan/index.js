import React from 'react';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from '../../Pages/MapFilter/components/Mapbox1.1';
import Report from './components/Reports';



function Dashboard() {

  return (
    <div>
      <LayoutContainer>
        <Mapbox />
        <Report />
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
