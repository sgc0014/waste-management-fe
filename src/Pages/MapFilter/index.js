import { Box } from '@mui/material';
import React from 'react';
import LayoutContainer from '../../Containers/DashboardLayout';
import MapBox from './components/Mapbox1.1';


function MapFilter() {
  return (
    <div>
      <LayoutContainer>
        <Box
          sx={{
            paddingTop: '3rem'
          }}
        >
          <MapBox />

        </Box>
      </LayoutContainer>
    </div >
  );
}

export default MapFilter;
