import { Box } from '@mui/material';
import React from 'react';
import { useDispatch } from 'react-redux';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from './components/Mapbox1.1';



function Dashboard() {
  const dispatch = useDispatch();



  return (
    <div>
      <LayoutContainer>
        <Mapbox />
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
