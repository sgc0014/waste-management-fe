import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { ListItem } from './ListItem'
import CollapseList from './CollapseList'
import { setAllFilter } from '../../../../../../../Redux/Action/filterAction'


const PowerComponent = ({
  stateSelectedPickup, setSelectedPickup,
  stateDashboardType
}) => {
  const {
    filterControl: { average, totalVechile, vechilePerformance, driverPerformance },
    pickupOptions,
    selectPickup,
    pickupReasonChart
  } = useSelector(state => state.filterReducer)
  const dispatch = useDispatch()
  const measureOptions = [
    {
      name: 'average',
      value: average,
      label: 'Average'
    },
    {
      name: 'totalVechile',
      value: totalVechile,
      label: 'Total Vehicle'
    },
    {
      name: 'vechilePerformance',
      value: vechilePerformance,
      label: 'Vehicle Performance'
    }
  ]
  const measureOptions1 = [
    {
      name: 'average',
      value: average,
      label: 'Average'
    },

    {
      name: 'driverPerformance',
      value: driverPerformance,
      label: 'Driver Performance'
    },
    {
      name: 'vechilePerformance',
      value: vechilePerformance,
      label: 'Vehicle Performance'
    }
  ]
  const handleReset = () => {
    // dispatch(set)

  }
  const [enableTab, setEnableTab] = useState(null);

  const handleSetTab = (value) => {

    setEnableTab(value);
  };

  const handleAddVechile = (vechile) => {

    setSelectedPickup([...stateSelectedPickup, vechile])
  }
  const handleRemoveVechile = (vechile) => {

    setSelectedPickup(stateSelectedPickup.filter(el => el !== vechile))
  }
  const handleAddParentData = () => {

    dispatch(setAllFilter({
      pickupReasonChart: true
    }))
  }
  const handleRemoveParentData = () => {

    dispatch(setAllFilter({
      pickupReasonChart: false
    }))
  }

  return (
    <Box>

      <Box display={'flex'} flexDirection={'column'}>
        {/* {stateDashboardType !== 'truck' && stateDashboardType !== 'input3' && <CollapseList
          displaySelectedValue
          selectedData={stateSelectedPickup}
          handleAddData={(data) => {
            handleAddVechile(data)
          }
          }
          handleRemoveData={(data) => {
            handleRemoveVechile(data)
          }
          }
          enableTab={enableTab}
          handleReset={handleReset}
          title={'Pickup Reason'}
          handleSetTab={handleSetTab}
          data={pickupOptions}
          activeTab={'pickup reason'}
          handleAddParentData={() => handleAddParentData()}
          handleRemoveParentData={() => handleRemoveParentData()}
          parentSelected={pickupReasonChart}
          showSelected={false}
          disableMainTab={false}
        />} */}
        {
          stateDashboardType === 'container' ?
            measureOptions1.map(option => (
              <ListItem {...option} />
            ))
            :
            measureOptions.map(option => (
              <ListItem {...option} />
            ))}
      </Box>
      <ResetButton handleReset={handleReset} />

    </Box>
  )
}

export default PowerComponent