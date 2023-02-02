import { Box } from '@mui/system'
import React from 'react'
import { useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { ListItem } from './components'


const PowerComponent = ({ handleReset }) => {
  const {
    filterControl: { average, totalVechile, vechilePerformance }
  } = useSelector(state => state.filterReducer)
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

  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <ListItem {...option} />
        ))}
      </Box>
    </Box>
  )
}

export default PowerComponent