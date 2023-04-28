import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import {
  Button,
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'

import DoneIcon from '@mui/icons-material/Done'
import { ArrowForwardIos } from '@mui/icons-material'


const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))

export const MenuItem = ({ selected, handleAdd, handleRemove, label, handleLabelClick }) => {
  return (
    <Box
      width={'100%'}
      display={'flex'}
      alignItems={'center'}
      justifyContent={'space-between'}
      p={'16px 0'}
      borderBottom={'1px solid #E2E2E2'}
    >
      <Button disabled={!handleLabelClick} disableRipple={!handleLabelClick} onClick={() => handleLabelClick()}>

        <Typography3 textTransform={'capitalize'}>
          {label}
          {selected && (
            <DoneIcon
              fontSize='small'
              style={{ color: '#41C76D', marginLeft: '9px' }}
            />
          )}
        </Typography3>
        {handleLabelClick &&
          <ArrowForwardIos
            sx={{
              width: '12px',
              height: '12px',
              marginLeft: '5px',
              color: 'black'
            }}
          />}

      </Button>
      <Box display={'flex'} gap={'4px'}>
        <IconButton
          disabled={selected}
          onClick={() =>
            handleAdd()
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
          disabled={selected}
          onClick={() =>
            handleRemove()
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

