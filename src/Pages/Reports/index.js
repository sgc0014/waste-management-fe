import React from 'react'
import { useSelector } from 'react-redux'
import TruckReport from './components/truckReport'

function Report() {
  const { dashboardType } = useSelector(state => state.filterReducer)
  console.log('dashboardType', dashboardType)
  return (
    <div>
      <TruckReport />

    </div>
  )
}

export default Report