import { Box, Checkbox, Divider, FormControlLabel, FormGroup, Typography } from '@mui/material'
import React, { useState } from 'react'
import pin from '../../../../assets/images/pin.svg'
import route from '../../../../assets/images/route.svg'


function VehicleRoute() {
  const [checked1, setchecked1] = useState(false)
  const [checked2, setchecked2] = useState(true)

  return (
    <Box>
      <Box>

        <Typography>Vehicle Route Visualization</Typography>
        <Box display={'flex'} alignItems={'center'}>

          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'}
              onChange={() => setchecked1(!checked1)}
              checked={checked1} />} label={
                <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                  <img src={pin} alt={'pin'} />
                  <Typography sx={{ color: 'grey4.main', opacity: !checked1 ? 0.4 : 1 }} fontSize={'13px'}>Pins</Typography>

                </Box>

              } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} checked={checked2}
              onChange={() => setchecked2(!checked2)}

            />} label={
              <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                <img src={route} alt={'route'} />
                <Typography sx={{ color: 'grey4.main', opacity: !checked2 ? 0.4 : 1 }} fontSize={'13px'}>Route</Typography>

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