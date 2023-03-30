import React from 'react';
import { useSelector } from 'react-redux';
import LayoutContainer from '../../Containers/WorkplanLayout';
import Mapbox from './components/Mapbox1.1';



function Dashboard() {
  const { showWorkplanRoute, selectedWorkplan } = useSelector(state => state.workplanReducer)
  return (
    <div>
      <LayoutContainer>
      <Mapbox />
      </LayoutContainer>
    </div >
  );
}

export default Dashboard;
