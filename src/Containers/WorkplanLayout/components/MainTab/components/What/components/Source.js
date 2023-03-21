import {
  Button,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import CollapseList from './CollapseList'
import { ListItem } from './ListItem'
import { MenuItem } from './MenuItem'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { translate } from '../../../../../../../helpers/common'
import { setWorkplanAllFilter } from '../../../../../../../Redux/Action/workplanAction'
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
  selectedVechile,
  setSelectedVechile
}) => {
  const dispatch = useDispatch()
  const { selectedContainers, containers } = useSelector(state => state.workplanReducer)

  const [enableTab, setEnableTab] = useState(null)
  const [mainTab, setMainTab] = useState(null)

  const [selectedValue, setSelectedValue] = useState(null)

  const handleAddVechile = vechile => {
    setSelectedValue(vechile)
    dispatch(setWorkplanAllFilter({
      selectedContainers: [...selectedContainers, vechile]
    }))
  }
  const handleRemoveVechile = vechile => {
    dispatch(setWorkplanAllFilter({
      selectedContainers: selectedContainers.filter(el => el !== vechile)
    }))
  }
  const handleSetTab = (value) => {
    setEnableTab(value)
  }
  const test = [
    {
      name: 'Lifter',
      length: 8,
    },
    {
      name: 'Street Cleaner',
      length: 3,

    },
  ]
  return (
    <Box>
      <CollapseList
        selectedData={selectedContainers}
        handleAddData={handleAddVechile}
        handleRemoveData={handleRemoveVechile}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Containers'}
        handleSetTab={handleSetTab}
        data={containers}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={false}
        activeTab={'containers'}

      />



      <ResetButton handleReset={handleReset} />
    </Box>
  )
}

export default SourceComponent
