import { Box, Button } from '@mui/material'
import React from 'react'
import { translate } from '../../../../../helpers/common'

function ResetButton({ handleReset, buttonProps }) {
  return (
    <Box display={'flex'} justifyContent={'end'} width={'100%'} pt={'10px'}>
      <Button sx={{ '&:hover': { 'background': 'none' }, justifyContent: 'start', padding: 0, color: '#7E8299', margin: 0, ...buttonProps }} onClick={handleReset} >
        {translate("Reset")}
      </Button>
    </Box>
  )
}

export default ResetButton