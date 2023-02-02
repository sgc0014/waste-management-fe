import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import {
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import DoneIcon from '@mui/icons-material/Done'
import ResetButton from '../../ResetButton'
import CollapseList from './CollapseList'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))

const ClassesComponent = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure
}) => {
  const { vechiles, measureOptions, capacityOptions, binColorOptions, binSizeOptions, binPositionOptions } = useSelector(state => state.filterReducer)
  const dispatch = useDispatch()
  const checkifAlreadyExists = value => stateSelectedMeasure.includes(value)


  const [enableTab, setEnableTab] = useState(null)

  const handleAddVechile = vechile => {
  }
  const handleRemoveVechile = vechile => {
  }
  const handleSetTab = (value) => {
    console.log('enableTab', value)

    setEnableTab(value)
  }

  const handleAddParentData = (option) => {
    setSelectedMeasure([...stateSelectedMeasure, option?.value])
  }

  const handleRemoveParentData = (option) => {
    console.log(['as'])
    setSelectedMeasure(
      stateSelectedMeasure?.filter(
        value => value !== option?.value
      ))
  }





  const newOptions = measureOptions?.map(el => {
    if (el?.name?.toLowerCase().includes('capacity')) {
      return {
        ...el,
        options: capacityOptions
      }
    }
    if (el?.name?.toLowerCase().includes('position')) {
      return {
        ...el,
        options: binPositionOptions
      }
    }
    if (el?.name?.toLowerCase().includes('size')) {
      return {
        ...el,
        options: binSizeOptions
      }
    }
    if (el?.name?.toLowerCase().includes('color')) {
      return {
        ...el,
        options: binColorOptions
      }
    }
    return el
  }
  )
  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>
        {newOptions.map(option => (
          <CollapseList
            selectedData={[]}
            handleAddData={handleAddVechile}
            handleRemoveData={handleRemoveVechile}
            enableTab={enableTab}
            handleReset={handleReset}
            title={option?.name}
            handleSetTab={handleSetTab}
            data={option?.options?.map(el => el?.name)}
            activeTab={option?.name}
            handleAddParentData={() => handleAddParentData(option)}
            handleRemoveParentData={() => handleRemoveParentData(option)}
            parentSelected={checkifAlreadyExists(option?.value)}
          />
        ))}


      </Box>
    </Box>
  )
}
export default ClassesComponent