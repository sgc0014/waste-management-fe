import React, { useEffect } from 'react';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from '../../Pages/MapFilter/components/Mapbox1.1';
import WorkplanMapbox from './components/WorkplanMapbox'
import CompareMap from './components/CompareMap'


import Report from './components/Reports';
import { useSelector } from 'react-redux';
import Preview from './components/previewWorkplan';
import ContainerList from './components/ContainerList';


function Dashboard() {
  const { showWorkplanRoute, editWorkplan, previewWorkplan, selectedWorkplan, isCompareMode } = useSelector(state => state.workplanReducer)
  console.log('editWorkplan', editWorkplan)


  return (
    <div>
      <LayoutContainer>
        {
          isCompareMode ?
            <>
              <CompareMap />
              <Report />
            </>

            :
            (previewWorkplan && !selectedWorkplan) ?
              <Preview />
              :
              showWorkplanRoute
                ? (<>
                  <WorkplanMapbox />
                </>)
                : (
                  <Mapbox />
                )}

      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
