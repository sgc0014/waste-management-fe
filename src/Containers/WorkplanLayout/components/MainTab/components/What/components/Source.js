import {
  styled, Typography as MuiTypography
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { setWorkplanAllFilter } from '../../../../../../../Redux/Action/workplanAction'
import CollapseList from '../../../../../../DashboardLayout/components/MainTab/components/What/components/CollapseList'
import ResetButton from '../../ResetButton'
const Typography1 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '18px'
}))

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
const SourceComponent = ({
  handleReset,


}) => {
  const dispatch = useDispatch()
  const { selectedContainers, containers, type, vechiles, selectedVechile } = useSelector(state => state.workplanReducer)

  const [enableTab, setEnableTab] = useState(null)
  const [mainTab, setMainTab] = useState(null)


  const handleAddVechile = (vechile, type) => {
    if (type === 'container') {
      dispatch(setWorkplanAllFilter({
        selectedContainers: [...selectedContainers, vechile],
        selectedVechile: []

      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedVechile: [...selectedVechile, vechile],
        selectedContainers: []
      }))
    }

  }
  const handleRemoveVechile = (vechile, type) => {
    if (type === 'container') {
      dispatch(setWorkplanAllFilter({
        selectedContainers: selectedContainers.filter(el => el !== vechile)
      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedVechile: selectedVechile.filter(el => el !== vechile)
      }))
    }
  }
  const handleSetTab = (value) => {
    setEnableTab(value)
  }

  const handleAddParentData = (value) => {
    dispatch(setWorkplanAllFilter({
      type: value
    }))
  }
  const handleSelectAll = (type) => {
    if (type === 'container' && selectedContainers.length !== containers.length) {
      dispatch(setWorkplanAllFilter({
        selectedContainers: containers.map(el => el?.name ?? el),
      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedContainers: []
      }))
    }
  }
  return (
    <Box>
      <CollapseList
        selectedData={selectedContainers}
        handleAddData={(el) => handleAddVechile(el, 'container')}
        handleRemoveData={(el) => handleRemoveVechile(el, 'container')}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Containers'}
        handleSetTab={handleSetTab}
        data={containers}
        handleAddParentData={() => { handleAddParentData('container') }}
        parentSelected={type === 'container'}
        activeTab={'containers'}
        handleSelectAll={() => handleSelectAll('container')}
      />
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={(el) => handleAddVechile(el, 'truck')}
        handleRemoveData={(el) => handleRemoveVechile(el, 'truck')}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Truck Disposal'}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => { handleAddParentData('truck') }}
        parentSelected={type === 'truck'}
        activeTab={'truck'}

      />



      <ResetButton handleReset={handleReset} />
    </Box>
  )
}

export default SourceComponent
