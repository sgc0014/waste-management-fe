import { Box, Checkbox, Divider, FormControlLabel, FormGroup, Grid, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import pin from '../../../../assets/images/pin.svg'
import route from '../../../../assets/images/route.svg'


function VehicleRoute({ }) {
  const [checked1, setchecked1] = useState(false)
  const [checked2, setchecked2] = useState(true)

  const { selectedVechile, vechiles } = useSelector((state) => state.filterReducer);


  return (
    <Box p={'20px'}>
      <Box>

        <Typography>Vehicle Route Visualization</Typography>
        <Box p={'10px 15px'} display={'flex'} alignItems={'center'}>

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
      <Box p={'10px 0'}>

        <Typography>Vehicle Route Duration</Typography>
        <Grid container>
          <Grid container item xs={6}></Grid>
          <Grid item xs={3}>
            <Typography fontSize={'small'} color={'grey.main'} >Total time
              Planned</Typography>

          </Grid>
          <Grid item xs={3}>
            <Typography fontSize={'small'} color={'grey.main'} >Total time
              worked</Typography>

          </Grid>
          <Box pt={'10px'} maxHeight={'450px'} overflow={'auto'}>
            <Grid container spacing={2}>
              {vechiles && vechiles?.map(data => (
                <>
                  <Grid item xs={6}>
                    <Box display={'flex'} flexDirection={'column'}>
                      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                        <Typography fontSize={'small'} >{data}</Typography>
                        <Typography color={'grey.main'} fontSize={'small'} >{data?.lng ? 'ON ROUTE' : 'OFFLINE'}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >08:56</Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >09:56</Typography>

                  </Grid>
                  <Grid container item xs={6}>
                    <Box display={'flex'} flexDirection={'column'}>
                      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                        <Typography fontSize={'small'} >Vehicle 2</Typography>
                        <Typography color={'grey.main'} fontSize={'small'} >PARKED</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >-</Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >-</Typography>

                  </Grid></>
              ))}

            </Grid>
          </Box>

        </Grid>
      </Box>
    </Box>
  )
}

export default VehicleRoute