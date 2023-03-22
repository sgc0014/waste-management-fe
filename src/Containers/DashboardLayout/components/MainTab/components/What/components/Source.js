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
  setSelectedVechile
}) => {
  const { vechiles } = useSelector(state => state.filterReducer)

  const [enableTab, setEnableTab] = useState(null)

  const handleAddVechile = vechile => {
    setSelectedVechile([...selectedVechile, vechile])
  }
  const handleRemoveVechile = vechile => {
    setSelectedVechile(selectedVechile.filter(el => el !== vechile))
  }
  const handleSetTab = (value) => {
    setEnableTab(value)
  }
  const handleReset = () => {
    setSelectedVechile([])

  }
  return (
    <Box>
      <CollapseList
        selectedData={selectedVechile}
        handleAddData={handleAddVechile}
        handleRemoveData={handleRemoveVechile}
        enableTab={enableTab}
        handleReset={handleReset}
        title={translate('Truck Disposals')}
        handleSetTab={handleSetTab}
        data={vechiles}
        handleAddParentData={() => { }}
        handleRemoveParentData={() => { }}
        parentSelected={false}
        activeTab={'vehicle'}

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
