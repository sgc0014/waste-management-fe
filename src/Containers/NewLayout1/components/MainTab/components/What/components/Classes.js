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
import ResetButton from '../../ResetButton'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))

const ClassesComponent = ({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure
}) => {
  const { vechiles, measureOptions } = useSelector(state => state.filterReducer)
  const dispatch = useDispatch()
  const checkifAlreadyExists = value => stateSelectedMeasure.includes(value)

  return (
    <Box>
      <ResetButton handleReset={handleReset} />

      <Box display={'flex'} flexDirection={'column'}>
        {measureOptions.map(option => (
          <Box
            width={'100%'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={'16px 0'}
            borderBottom={'1px solid #E2E2E2'}
          >
            <Typography3>
              {option?.name}
              {checkifAlreadyExists(option?.value) && (
                <DoneIcon
                  fontSize='small'
                  style={{ color: '#41C76D', marginLeft: '9px' }}
                />
              )}
            </Typography3>
            <Box display={'flex'} gap={'4px'}>
              <IconButton
                disabled={checkifAlreadyExists(option?.value)}
                onClick={() => {
                  setSelectedMeasure([...stateSelectedMeasure, option?.value])
                }}
                sx={{
                  border: '1px solid #5E5E5E',
                  width: '32px',
                  height: '32px'
                }}
              >
                <AddIcon />
              </IconButton>
              <IconButton
                disabled={!checkifAlreadyExists(option?.value)}
                onClick={() => {
                  setSelectedMeasure(
                    stateSelectedMeasure?.filter(
                      value => value !== option?.value
                    )
                  )
                }}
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
        ))}
      </Box>
    </Box>
  )
}
export default ClassesComponent