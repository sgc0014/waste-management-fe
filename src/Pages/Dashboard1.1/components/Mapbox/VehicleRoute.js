import { Box, Checkbox, Divider, FormControlLabel, FormGroup, Typography } from '@mui/material'
import React from 'react'
import pin from '../../../../assets/images/pin.svg'
import route from '../../../../assets/images/route.svg'


function VehicleRoute() {
  return (
    <Box>
      <Box>

        <Typography>Vehicle Route Visualization</Typography>
        <Box display={'flex'} alignItems={'center'}>

          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
              <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                <img src={pin} alt={'pin'} />
                <Typography>Pins</Typography>

              </Box>

            } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} defaultChecked />} label={
              <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                <img src={route} alt={'route'} />
                <Typography>Route</Typography>

              </Box>

            } />
          </FormGroup>
        </Box>

        <Divider />

      </Box>
      <Divider />
      <Typography>Vehicle Route Duration</Typography>
    </Box>
  )
}

export default VehicleRoute