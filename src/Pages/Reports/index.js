import React from 'react'
import { useSelector } from 'react-redux'
import ContainerReport from './components/Container/containerReport'
import TruckReport from './components/truckReport'

function Report() {
  const { dashboardType } = useSelector(state => state.filterReducer)
  console.log('dashboardType', dashboardType)
  return (
    <div>
      {
        dashboardType === 'truck' ?
          <TruckReport />
          :
          <ContainerReport />

      }
    </div>
  )
}

export default Report