import React, { useEffect } from 'react';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from '../MapFilter/components/Mapbox1.1';
import WorkplanMapbox from './components/WorkplanMapbox'
import CompareMap from './components/CompareMap'


import Report from './components/Reports';
import { useSelector } from 'react-redux';
import Preview from './components/previewWorkplan';
import ContainerList from './components/ContainerList';
import WorkplanList from './components/Workplanlist';
import { Grid } from '@mui/material';
import WorkplanDetails from './components/WorkplanDetails';


function Dashboard() {
  const { showWorkplanRoute, editWorkplan, previewWorkplan, selectedWorkplan, isCompareMode } = useSelector(state => state.workplanReducer)
  console.log('editWorkplan', editWorkplan)


  return (
    <div>
      <LayoutContainer>
        <Grid container spacing={2} >
          <Grid sx={{ maxHeight: '560px', overflow: 'scroll' }} xs={7} item>
            <WorkplanList />

          </Grid>
          <Grid sx={{ maxHeight: '560px', overflow: 'scroll' }} xs={5} item>
            <WorkplanDetails />
          </Grid>
          <Grid sx={{ maxHeight: '560px', overflow: 'scroll' }} xs={8} item>
            <CompareMap />

          </Grid>
          <Grid sx={{ maxHeight: '560px', overflow: 'scroll' }} xs={4} item>
          </Grid>
        </Grid>
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
