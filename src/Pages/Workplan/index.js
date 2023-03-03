import { Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import _ from 'lodash';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CardOverview from '../../Components/ChartOverview';
import LayoutContainer from '../../Containers/WorkplanLayout';
import { setFilter } from '../../Redux/Action/filterAction';
import BarChart from './components/BarChart';
import MapBox from './components/MapBox';


function Dashboard() {
  const dispatch = useDispatch();



  return (
    <div>
      <LayoutContainer>
        <Box></Box>
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
