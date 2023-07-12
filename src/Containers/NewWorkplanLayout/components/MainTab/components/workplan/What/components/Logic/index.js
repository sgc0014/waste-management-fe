import { Box } from '@mui/system'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { Typography as MuiTypography, styled } from '@mui/material'
import { setWorkplanFilter } from '../../../../../../../../Redux/Action/workplanAction'
import CollapseList from '../../../../../../../DashboardLayout/components/MainTab/components/What/components/CollapseList'
import ResetButton from '../../../ResetButton'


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




  return (
    <Box pr={'12px'}>
      <ResetButton handleReset={handleReset} />
      <Box display={'flex'} flexDirection={'column'}>


      </Box>
    </Box>
  )
}

export default MeasuresComponent