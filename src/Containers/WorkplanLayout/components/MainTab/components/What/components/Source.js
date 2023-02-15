import {
  Button,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import CollapseList from './CollapseList'
import { ListItem } from './ListItem'
import { MenuItem } from './MenuItem'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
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
  const { vechiles } = useSelector(state => state.filterReducer)

  const [enableTab, setEnableTab] = useState(null)
  const [mainTab, setMainTab] = useState(null)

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
    },
    {
      name: 'Street Cleaner',
      length: 3,

    },
  ]
  return (
    <Box>
      {
        !mainTab ?

          <Box>
            {test.map((item) => (
              <MenuItem
                handleAdd={() => { }}
                handleRemove={() => { }}
                handleLabelClick={() => { setMainTab('truck') }}
                label={item?.name}
                selected={false}
              />
            ))}
          </Box>
          :
          <Box>
            <Button onClick={() => setMainTab(null)}>
              <Typography1 color={'black'} textTransform={'capitalize'}>
                <ArrowBackIosNewIcon
                  sx={{
                    width: '12px',
                    height: '12px',
                    marginLeft: '5px',
                    color: 'black'
                  }}
                />  Back to Truck
              </Typography1>
            </Button>
            <CollapseList
              selectedData={selectedVechile}
              handleAddData={handleAddVechile}
              handleRemoveData={handleRemoveVechile}
              enableTab={enableTab}
              handleReset={handleReset}
              title={'Truck Disposals'}
              handleSetTab={handleSetTab}
              data={vechiles}
              handleAddParentData={() => { }}
              handleRemoveParentData={() => { }}
              parentSelected={false}
              activeTab={'vehicle'}

            />
          </Box>
      }





      <ResetButton handleReset={handleReset} />
    </Box>
  )
}

export default SourceComponent
