import { Box } from '@mui/material';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from './components/Mapbox1.1';
import Preview from './components/previewWorkplan';



function Dashboard() {
  const { showWorkplanRoute, selectedWorkplan } = useSelector(state => state.workplanReducer)
  return (
    <div>
      <LayoutContainer>
        {
          (selectedWorkplan && !showWorkplanRoute) ?

            <Preview />
            :
            selectedWorkplan ? <Mapbox />
              : ''

        }
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
