import { Box } from '@mui/system'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { ListItem } from './ListItem'


const PowerComponent = () => {
  const {
    filterControl: { average, totalVechile, vechilePerformance }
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
      label: 'Total Vechile'
    },
    {
      name: 'vechilePerformance',
      value: vechilePerformance,
      label: 'Vechile Performance'
    }
  ]
  const handleReset = () => {
    // dispatch(set)

  }
  return (
    <Box>

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <ListItem {...option} />
        ))}
      </Box>
      <ResetButton handleReset={handleReset} />

    </Box>
  )
}

export default PowerComponent