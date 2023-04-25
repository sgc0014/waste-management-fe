import React, { useEffect } from 'react';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from '../../Pages/MapFilter/components/Mapbox1.1';
import WorkplanMapbox from './components/Mapbox1.1'

import Report from './components/Reports';
import { useSelector } from 'react-redux';
import Preview from './components/previewWorkplan';
import ContainerList from './components/ContainerList';


function Dashboard() {
  const { showWorkplanRoute, editWorkplan, previewWorkplan, selectedWorkplan } = useSelector(state => state.workplanReducer)
  console.log('editWorkplan', editWorkplan)


  return (
    <div>
      <LayoutContainer>
        {
          (previewWorkplan && !selectedWorkplan) ?
            <Preview />
            :
            showWorkplanRoute
              ? (<>
                <WorkplanMapbox />
                {/* <ContainerList /> */}
              </>)
              : (
                <Mapbox />
              )}

      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
