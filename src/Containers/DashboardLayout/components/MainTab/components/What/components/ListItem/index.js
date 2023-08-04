import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import {
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'
import { useDispatch } from 'react-redux'

import DoneIcon from '@mui/icons-material/Done'
import {
  setFilterControl
} from '../../../../../../../../Redux/Action/filterAction'
import { translate } from '../../../../../../../../helpers/common'
import { useLocation } from 'react-router-dom'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
export const AltListItem = ({ value, handleAddFilterType, selected }) => {
  const location = useLocation()
  return (
    <Box
      width={'100%'}
      display={'flex'}
      alignItems={'center'}
      justifyContent={'space-between'}
      p={'16px 0'}
      borderBottom={'1px solid #E2E2E2'}
      flexDirection={localStorage.getItem('language') === 'he' && (location.pathname.includes('dashboard') || location.pathname.includes('reports')) ? 'row-reverse' : 'row'}
    >
      <Typography3
        sx={{
          display: 'flex',
          flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row',
          gap: '9px'
        }}
      >
        {translate(value?.name)}
        {selected?.name === value?.name && (
          <DoneIcon
            fontSize='small'
            style={{ color: '#41C76D', marginLeft: '' }}
          />
        )}
      </Typography3>
      <Box display={'flex'} gap={'4px'}>
        <IconButton
          onClick={() => handleAddFilterType(value)}
          sx={{
            border: '1px solid #5E5E5E',
            width: '32px',
            height: '32px'
          }}
        >
          <AddIcon />
        </IconButton>
      </Box>
    </Box>
  )
}
export const ListItem = ({ name, value, handleToggle, label }) => {
  const dispatch = useDispatch()
  const location = useLocation()

  return (
    <Box
      width={'100%'}
      display={'flex'}
      alignItems={'center'}
      justifyContent={'space-between'}
      p={'16px 0'}
      borderBottom={'1px solid #E2E2E2'}
      flexDirection={localStorage.getItem('language') === 'he' && (location.pathname.includes('dashboard') || location.pathname.includes('reports')) ? 'row-reverse' : 'row'}
    >
      <Typography3 sx={{
        display: 'flex',
        flexDirection: localStorage.getItem('language') === 'he' ? 'row-reverse' : 'row',
        gap: '9px'

      }}>
        {translate(label)}
        {value && (
          <DoneIcon
            fontSize='small'
            style={{ color: '#41C76D', marginLeft: '' }}
          />
        )}
      </Typography3>
      <Box display={'flex'} gap={'4px'}>
        <IconButton
          disabled={value}
          onClick={() =>
            dispatch(
              setFilterControl({
                [name]: !value
              })
            )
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
          disabled={!value}
          onClick={() =>
            dispatch(
              setFilterControl({
                [name]: !value
              })
            )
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
  )
}

