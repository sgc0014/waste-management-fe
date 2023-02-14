import {
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import CollapseList from './CollapseList'

const Typography1 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 500,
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
  selectedVechile,
  setSelectedVechile
}) => {
  const { vechiles } = useSelector(state => state.filterReducer)

  const [enableTab, setEnableTab] = useState(null)
  const [selectedValue, setSelectedValue] = useState(null)

  const handleAddVechile = vechile => {
    setSelectedValue(vechile)
  }
  const handleRemoveVechile = vechile => {
    setSelectedValue(vechile)

  }
  const handleSetTab = (value) => {
    setEnableTab(value)
  }
  const test = [
    {
      name: 'Lifter',
      length: 8,
      data: vechiles
    },
    {
      name: 'Street Cleaner',
      length: 3,
      data: vechiles

    },
  ]
  return (
    <Box>
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={handleAddVechile}
        handleRemoveData={handleRemoveVechile}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Truck'}
        handleSetTab={handleSetTab}
        data={test}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={false}
        activeTab={'vehicle'}

      />
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={handleAddVechile}
        handleRemoveData={handleRemoveVechile}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Containers'}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={false}
        activeTab={'container'}


      />


      <ResetButton handleReset={handleReset} />
    </Box>
  )
}

export default SourceComponent
