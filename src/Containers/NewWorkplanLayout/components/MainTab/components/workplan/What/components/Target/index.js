import { Add, Remove } from '@mui/icons-material'
import {
  Box,
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import React, { useState } from 'react'
import CustomSlider from '../Threshold/CustomSlider'
import SliderItem from '../SliderItem'

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black',
  whiteSpace: 'nowrap'
}))
function Target() {

  const [activeTasks, setActiveTasks] = useState([])


  const taskList = [
    {
      name: "Collected Containers (%)",
      id: 'Containers',

    },
    {
      name: "Collected Weight(Tn)",
      id: 'Weight',

    },
    {
      name: "Working Hours (Hr)",
      id: 'Hours',

    }
  ]
  return (
    <Box pb={'30px'}>
      {taskList.map(data => (
        <SliderItem key={data?.id} data={data} active={activeTasks.includes(data?.id)} handleAdd={(data) => setActiveTasks(prev => [...prev, data?.id])} handleRemove={(data) => setActiveTasks(prev => prev.filter(el => el !== data?.id))} />

      ))}



    </Box>
  )
}

export default Target
