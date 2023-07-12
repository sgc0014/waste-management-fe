import { Add, Remove } from '@mui/icons-material'
import {
  Box,
  IconButton,
  Typography as MuiTypography,
  styled
} from '@mui/material'
import React from 'react'
import CustomSlider from '../Threshold/CustomSlider'

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: prop => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 500,
  lineHeight: '18.72px',
  color: active ? theme.palette.success.main : 'black'
}))
function Target() {
  return (
    <Box pb={'30px'}>
      <Box
        width={'100%'}
        display={'flex'}
        alignItems={'center'}
        justifyContent={'space-between'}
        p={'16px 0'}
        borderBottom={'1px solid #E2E2E2'}
      >
        <Box display={'flex'} alignItems={'center'} gap={'5px'}>
          <Typography3>Collected Containers (%)</Typography3>
          <Box
            justifyContent={'space-between'}
            width={'100%'}
            display={'flex'}
            gap={'4px'}
            alignItems={'center'}
          >
            <IconButton
              onClick={() => { }}
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <Add />
            </IconButton>
            <IconButton
              onClick={() => { }}
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <Remove />
            </IconButton>
            <CustomSlider />
          </Box>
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
        <Box
          display={'flex'}
          width={'100%'}
          justifyContent={'space-between'}
          alignItems={'center'}
          gap={'5px'}
        >
          <Typography3>Collected Weight(Tn)</Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => { }}
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <Add />
            </IconButton>
            <IconButton
              onClick={() => { }}
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <Remove />
            </IconButton>
            <CustomSlider />
          </Box>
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
        <Box
          width={'100%'}
          display={'flex'}
          justifyContent={'space-between'}
          alignItems={'center'}
          gap={'5px'}
        >
          <Typography3>Working Hours (Hr)</Typography3>
          <Box display={'flex'} gap={'4px'} alignItems={'center'}>
            <IconButton
              onClick={() => { }}
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <Add />
            </IconButton>
            <IconButton
              onClick={() => { }}
              sx={{
                border: '1px solid #5E5E5E',
                width: '32px',
                height: '32px'
              }}
            >
              <Remove />
            </IconButton>
            <CustomSlider />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Target
