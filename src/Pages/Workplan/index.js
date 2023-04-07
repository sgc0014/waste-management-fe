import React from 'react';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from '../../Pages/MapFilter/components/Mapbox1.1';
import WorkplanMapbox from './components/Mapbox1.1'

import Report from './components/Reports';
import { useSelector } from 'react-redux';
import Preview from './components/previewWorkplan';



function Dashboard() {
  const { showWorkplanRoute, editWorkplan } = useSelector(state => state.workplanReducer)
  return (
    <div>
      <LayoutContainer>
        {
          editWorkplan ?
            <Preview />
            :
            showWorkplanRoute
              ?
              <>
                <WorkplanMapbox />
                <Report />
              </>
              :
              <Mapbox />}

      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
