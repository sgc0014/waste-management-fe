import { Box, Divider, Typography } from '@mui/material'
import React, { useState } from 'react'
import Source from '../../SourceRule'

function Rule({
  handleReset,
  stateSelectedMeasure,
  setSelectedMeasure,
  selectedVechile,
  setSelectedVechile,
}) {

  const [mode, setMode] = useState('')
  return (
    <div>
      <Box mt={'24px'}>
        <Typography fontSize={'15px'}>Select Rule</Typography>
      </Box>
      <Box>
        <Box display={'inline-flex'} gap={'7px'} alignItems={'center'}>
          {mode === 'add' && <Box m={'10px 0'} width={'86px'} sx={{ cursor: 'pointer' }} padding={'8px 17px 8px 20px'} bgcolor={'#fff'} border={'1px solid #181C32'} borderRadius={'40px'}>
            <Typography >Rule 1 </Typography>
          </Box>}
          <Box disabled={mode === 'add'} opacity={mode === 'add' ? 0.4 : 1} onClick={() => setMode('add')} m={'10px 0'} width={'128px'} sx={{ cursor: 'pointer' }} padding={'8px 16px 8px 22px'} bgcolor={'#fff'} border={'1px solid #7239EA'} borderRadius={'40px'}>
            <Typography sx={{ color: '#7239EA' }}>{'+'} New Rule </Typography>
          </Box>
        </Box>
      </Box>
      <Divider />
      <Box>
        {(mode === 'view' || mode === 'add') && <Source handleReset={handleReset}
          stateSelectedMeasure={stateSelectedMeasure}
          setSelectedMeasure={setSelectedMeasure}
          selectedVechile={selectedVechile}
          setSelectedVechile={setSelectedVechile} />}
      </Box>
    </div>
  )
}

export default Rule