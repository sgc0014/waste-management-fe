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


function Dashboard() {
  const { showWorkplanRoute, editWorkplan, previewWorkplan, selectedWorkplan, isCompareMode } = useSelector(state => state.workplanReducer)
  console.log('editWorkplan', editWorkplan)


  return (
    <div>
      <LayoutContainer>
        <Grid container spacing={4} >
          <Grid xs={8} item>
            <WorkplanList />

          </Grid>
          <Grid xs={4} item>
          </Grid>
          <Grid xs={8} item>
            <CompareMap />

          </Grid>
          <Grid xs={4} item>
          </Grid>
        </Grid>
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
