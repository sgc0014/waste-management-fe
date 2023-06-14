import { Box, Checkbox, Divider, FormControlLabel, FormGroup, Grid, Typography } from '@mui/material'
import React, { useState } from 'react'
import pin from '../../../../assets/images/pin.svg'
import route from '../../../../assets/images/route.svg'
import { translate } from '@/helpers/common'


function ContainerRoute() {
  const [checked1, setchecked1] = useState(false)
  const [checked2, setchecked2] = useState(true)

  return (
    <Box p={'20px'}>
      <Box>

        <Typography>{translate('Container Route Visualization')}</Typography>
        <Box p={'10px 15px'} display={'flex'} alignItems={'center'}>

          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'}
              onChange={() => setchecked1(!checked1)}
              checked={checked1} />} label={
                <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                  <img src={pin} alt={'pin'} />
                  <Typography sx={{ color: 'grey4.main', opacity: !checked1 ? 0.4 : 1 }} fontSize={'13px'}>{translate('Pins')}</Typography>

                </Box>

              } />
          </FormGroup>
          <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} checked={checked2}
              onChange={() => setchecked2(!checked2)}

            />} label={
              <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                <img src={route} alt={'route'} />
                <Typography sx={{ color: 'grey4.main', opacity: !checked2 ? 0.4 : 1 }} fontSize={'13px'}>{translate('Route')}</Typography>

              </Box>

            } />
          </FormGroup>
        </Box>

        <Divider />

      </Box>
      <Divider />
      <Box p={'10px 0'}>

        <Typography>{translate("Container Route Duration")}</Typography>
        <Grid container>
          <Grid container item xs={6}></Grid>
          <Grid item xs={3}>
            <Typography fontSize={'small'} color={'grey.main'} >{translate("Total time Planned")}</Typography>

          </Grid>
          <Grid item xs={3}>
            <Typography fontSize={'small'} color={'grey.main'} >{translate('Total time worked')}</Typography>

          </Grid>
          <Box pt={'10px'}>
            <Grid container spacing={2}>

              <Grid item xs={6}>
                <Box display={'flex'} flexDirection={'column'}>
                  <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                    <Typography fontSize={'small'} >{translate('Vehicle')} 1</Typography>
                    <Typography color={'grey.main'} fontSize={'small'} >{translate('ON ROUTE')}</Typography>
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
                    <Typography fontSize={'small'} >{translate('Vehicle')} 2</Typography>
                    <Typography color={'grey.main'} fontSize={'small'} >{translate('PARKED')}</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={3}>
                <Typography fontSize={'small'} >-</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography fontSize={'small'} >-</Typography>

              </Grid>
            </Grid>
          </Box>

        </Grid>
      </Box>
    </Box>
  )
}

export default ContainerRoute