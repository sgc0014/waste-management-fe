import { Box } from '@mui/system'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { Typography as MuiTypography, styled } from '@mui/material'
import { setWorkplanAllFilter } from '../../../../../../../../Redux/Action/workplanAction'
import ResetButton from '../../../ResetButton'
import { ListItem } from './ListItem'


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

}) => {
  const dispatch = useDispatch()

  const {
    bestRoute
  } = useSelector(state => state.workplanReducer)



  const handleAdd = value => {
    dispatch(setWorkplanAllFilter({
      bestRoute: true
    }))
  }
  const handleRemove = value => {
    dispatch(setWorkplanAllFilter({
      bestRoute: false
    }))
  }

  return (
    <Box maxHeight={'320px'} overflow={'auto'} pr={'12px'}>
      <ResetButton handleReset={handleReset} />
      <Box display={'flex'} flexDirection={'column'}>
        <ListItem handleAdd={handleAdd} handleRemove={handleRemove} label={'Best Route'} name={'Best Route'} value={bestRoute} />
        {/* <ListItem handleToggle={() => { }} label={'Fastest Route'} name={'Fastest Route'} value={'value'} /> */}


      </Box>
    </Box>
  )
}

export default MeasuresComponent