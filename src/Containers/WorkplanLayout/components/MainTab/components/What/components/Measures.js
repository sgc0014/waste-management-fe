import { Box } from '@mui/system'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import ResetButton from '../../ResetButton'
import { AltListItem, ListItem } from './ListItem'
import { IconButton, Typography as MuiTypography, styled } from '@mui/material'
import DoneIcon from '@mui/icons-material/Done'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
const Typography4 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '13px',
  fontWeight: 400,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
const MeasuresComponent = ({
  handleReset,
  value,
  handleToggle,
  stateGroupBy,
  setStateGroupBy
}) => {
  const {
    filterControl: {
      totalLifts,
      totalBins,
      binPosition,
      binSize,
      binColor,
      binCapacity
    },
    filterBy,
    group_by
  } = useSelector(state => state.filterReducer)

  const dispatch = useDispatch()
  // setFilterControl
  const measureOptions = [
    {
      name: 'totalLifts',
      value: totalLifts,
      label: 'Total Lifts'
    },
    {
      name: 'totalBins',
      value: totalBins,
      label: 'Total Bins'
    },
    {
      name: 'binPosition',
      value: binPosition,
      label: 'Bin Position'
    },
    {
      name: 'binSize',
      value: binSize,
      label: 'Bin Size'
    },
    {
      name: 'binColor',
      value: binColor,
      label: 'Bin Color'
    },
    {
      name: 'binCapacity',
      value: binCapacity,
      label: 'Bin Capacity'
    }
  ]

  const handleAddFilterType = value => {
    setStateGroupBy(value)
  }

  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <ResetButton handleReset={handleReset} />
      <Box display={'flex'} flexDirection={'column'}>
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Container Volume(3)
            <Typography4 variant={'span'}>
              {` <${'set'}>`}
            </Typography4>

            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          </Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => {

              }

              }
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <AddIcon />
            </IconButton>
            <Typography3 sx={{ padding: '0 5px' }}>0</Typography3>
            <IconButton
              onClick={() => {

              }

              }
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <RemoveIcon />
            </IconButton>
          </Box>
        </Box>
        <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Container 
            <Typography4 variant={'span'}>
            </Typography4>

            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          </Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => {

              }

              }
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <AddIcon />
            </IconButton>
            <Typography3 sx={{ padding: '0 5px' }}>0</Typography3>
            <IconButton
              onClick={() => {

              }

              }
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <RemoveIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default MeasuresComponent