import {
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import CollapseList from './CollapseList'
import { translate } from '../../../../../../../helpers/common'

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
  selectedVechile,
  setSelectedVechile,
  stateDashboardType,
  setStateDashboardType,
  setSelectedContainer,
  stateSelectedContainer
}) => {
  const { vechiles, containers } = useSelector(state => state.filterReducer)

  const [enableTab, setEnableTab] = useState(null)

  const handleAddVechile = (vechile, type = 'vehicle') => {
    if (type === 'vehicle') {

      setSelectedVechile([...selectedVechile, vechile])
    } else {
      setSelectedContainer([...stateSelectedContainer, vechile])

    }
  }
  const handleRemoveVechile = (vechile, type = 'vehicle') => {
    if (type === 'vehicle') {

      setSelectedVechile(selectedVechile.filter(el => el !== vechile))
    } else {
      setSelectedContainer(stateSelectedContainer.filter(el => el !== vechile))
    }
  }
  const handleSetTab = (value) => {
    setEnableTab(value)
  }
  const handleReset = () => {
    setSelectedVechile([])

  }
  const handleAddParentData = type => {
    setStateDashboardType(type)
  }

  return (
    <Box>
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={(data) => handleAddVechile(data, 'vehicle')}
        handleRemoveData={(data) => handleRemoveVechile(data, 'vehicle')}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate('Truck Disposals')}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => { handleAddParentData('truck') }}
        parentSelected={stateDashboardType === 'truck'}
        activeTab={'vehicle'}

      />
      <CollapseList
        selectedData={stateSelectedContainer}
        handleAddData={(data) => handleAddVechile(data, 'container')}
        handleRemoveData={(data) => handleRemoveVechile(data, 'container')}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate('Containers')}
        handleSetTab={handleSetTab}
        data={containers}
        handleAddParentData={() => { handleAddParentData('container') }}
        parentSelected={stateDashboardType === 'container'}
        activeTab={'container'}


      />
      {/* <CollapseList
        selectedData={selectedVechile}
        handleAddData={handleAddVechile}
        handleRemoveData={handleRemoveVechile}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Street litter containers'}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={false}
        activeTab={'container'}


      />
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={handleAddVechile}
        handleRemoveData={handleRemoveVechile}
        enableTab={enableTab}
        handleReset={handleReset}
        title={'Street cleaners'}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={false}
        activeTab={'cleaners'}


      /> */}

      <ResetButton handleReset={handleReset} />
    </Box>
  )
}

export default SourceComponent
