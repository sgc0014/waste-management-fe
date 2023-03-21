import { Box } from '@mui/system'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { AltListItem, ListItem } from './ListItem'
import {
  setFilter,
  setFilterControl,
  setAllFilter
} from '../../../../../../../Redux/Action/filterAction';

const MeasuresComponent = ({

  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy
}) => {
  const {
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity
    },
    filterBy,
    group_by
  } = useSelector(state => state.filterReducer)

  const dispatch = useDispatch()
  // setFilterControl
  const measureOptions = [
    {
      name: 'totalLifts',
      value: totalLifts,
      label: 'Total_Lifts'
    },
    {
      name: 'totalBins',
      value: totalBins,
      label: 'Total_Bins'
    },

  ]

  const handleAddFilterType = value => {
    setStateGroupBy(value)
  }
  const handleReset = () => {
    setStateGroupBy(
      { name: 'Vehicle', value: 'plate' }

    )
    dispatch(
      setFilterControl({
        totalLifts: true,
        totalBins: true
      })
    )
  }
  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <Box>
        {filterBy?.map(filter => (
          <AltListItem
            selected={stateGroupBy}
            value={filter}
            handleAddFilterType={handleAddFilterType}
          />
        ))}
      </Box>

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <ListItem {...option} />
        ))}
      </Box>
      <ResetButton handleReset={handleReset} />

    </Box>
  )
}

export default MeasuresComponent