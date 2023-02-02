import { Box } from '@mui/system'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { AltListItem, ListItem } from './components'


const MeasuresComponent = ({
  handleReset,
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
      label: 'Total Lifts'
    },
    {
      name: 'totalBins',
      value: totalBins,
      label: 'Total Bins'
    },
    {
      name: 'binPosition',
      value: binPosition,
      label: 'Bin Position'
    },
    {
      name: 'binSize',
      value: binSize,
      label: 'Bin Size'
    },
    {
      name: 'binColor',
      value: binColor,
      label: 'Bin Color'
    },
    {
      name: 'binCapacity',
      value: binCapacity,
      label: 'Bin Capacity'
    }
  ]

  const handleAddFilterType = value => {
    setStateGroupBy(value)
  }

  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <ResetButton handleReset={handleReset} />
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
    </Box>
  )
}

export default MeasuresComponent