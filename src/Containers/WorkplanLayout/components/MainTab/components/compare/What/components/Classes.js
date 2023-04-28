import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import {
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import DoneIcon from '@mui/icons-material/Done'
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

const ClassesComponent = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure
}) => {
  const filterState = useSelector(state => state.workplanReducer)
  const { bestRoute } = filterState
  const dispatch = useDispatch()


  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>

        <Box display={'flex'} flexDirection={'column'}>
          <ListItem handleAdd={() =>{}} handleRemove={() =>{}} label={'Lift Count'} name={'BinCount'} value={bestRoute} />
          <ListItem handleAdd={() =>{}} handleRemove={() =>{}} label={'Bin Count'} name={'BinCount'} value={bestRoute} />
          {/* <ListItem handleToggle={() => { }} label={'Fastest Route'} name={'Fastest Route'} value={'value'} /> */}


        </Box>


        {/* <Box
          width={'100%'}
          display={'flex'}
          alignItems={'center'}
          justifyContent={'space-between'}
          p={'16px 0'}
          borderBottom={'1px solid #E2E2E2'}
        >
          <Typography3>
            Pick Up Point(3)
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
            Location(3)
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
        </Box> */}

      </Box>
    </Box>
  )
}
export default ClassesComponent