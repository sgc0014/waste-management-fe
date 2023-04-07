import { Box, Button, Checkbox, Divider, FormControlLabel, FormGroup, Grid, MenuItem, Select, TextField, Typography } from '@mui/material'
import { DatePicker, LocalizationProvider, } from '@mui/x-date-pickers'
import moment from 'moment'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import pin from '../../../../assets/images/pin.svg'
import route from '../../../../assets/images/route.svg'
import { AdapterMoment } from '../../../../Components/DatePickers/AdapterMoment';
import { filterStart, setAllFilter } from '../../../../Redux/Action/mapAction'
import { FilterAlt } from '@mui/icons-material'



function VehicleRoute({ newVechiles, setPickDate,
  pickDate,
  setVechilesList,
  vechilesList,
  singleVehicleMode,
  handleVehicleClick,
  containersList,
  setContainersList,
}) {
  const dispatch = useDispatch()
  const [checked1, setchecked1] = useState(false)
  const [checked2, setchecked2] = useState(true)

  const { selectedVechile, vechiles, selectedDate: {
    dateFrom
  } } = useSelector((state) => state.mapReducer);


  return (
    <Box p={'20px'}>
      <Box>

        <Typography>Container Route Visualization</Typography>
        <Box display={'flex'} p={'10px 15px'} alignItems={'center'}>
          {/* <Box width={'100%'} sx={{ border: theme => `1px solid ${theme.palette.grey.main}` }} padding={'5px'} borderRadius={'7px'} display={'flex'} alignItems={'center'}>
            <FilterAlt fontSize='small' sx={{ opacity: '0.4' }} />
            <Typography sx={{ opacity: '0.4' }} fontSize={'small'}>Filter by</Typography>
            <Select
              value={10}
              onChange={() => {

              }}
              disableUnderline
              variant='standard'
              sx={{ border: 'none', boxShadow: 'none', '.MuiOutlinedInput-notchedOutline': { border: 0 }, paddingLeft: '10px', paddingTop: '4px' }}
            >
              <MenuItem value={10}> <Typography fontSize={'small'}>Country</Typography></MenuItem>
              <MenuItem value={20}> <Typography fontSize={'small'}>Zone</Typography></MenuItem>
              <MenuItem value={30}> <Typography fontSize={'small'}>Neighbourhood</Typography></MenuItem>
            </Select>
            <Typography fontSize={'small'}>: Israel</Typography>


          </Box> */}
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label="Select date"
              value={dateFrom}
              onChange={(newValue) => {
                dispatch(
                  setAllFilter({
                    selectedDate: {
                      name: '2023',
                      dateFrom: moment(newValue).format('YYYY-MM-DD'),
                      dateTo: moment(newValue).format('YYYY-MM-DD')
                    }
                  })
                )
                dispatch(
                  filterStart()
                )
              }}
              renderInput={(params) => <TextField {...params} />}
              disableFuture
            />
          </LocalizationProvider>
          {/* <FormGroup>
            <FormControlLabel sx={{ flexDirection: 'row-reverse' }} control={<Checkbox color={'success'} checked={checked2}
              onChange={() => setchecked2(!checked2)}

            />} label={
              <Box display={'flex'} alignItems={'center'} gap={'7px'}>
                <img src={route} alt={'route'} />
                <Typography sx={{ color: 'grey4.main', opacity: !checked2 ? 0.4 : 1 }} fontSize={'13px'}>Route</Typography>

              </Box>

            } />
          </FormGroup> */}
        </Box>

        <Divider />

      </Box>
      <Divider />
      <Box p={'10px 0'}>
        <Typography>Container Route Duration</Typography>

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
              {containersList && containersList?.map(data => (
                <>
                  <Grid item xs={6}>
                    <Box display={'flex'} flexDirection={'column'}>
                      <Box display={'flex'} alignItems={'center'} gap={'10px'}>
                        <FormGroup>
                          <FormControlLabel control={<Checkbox color="success" checked={data?.name} onChange={() => handleVehicleClick(data?.name ? null : data?.name)} />} />
                        </FormGroup>
                        <Typography fontSize={'small'} >{data?.name}</Typography>
                        <Typography color={'grey.main'} fontSize={'small'} >{((data?.latitude) ? 'ONLINE' : 'OFFLINE') ?? 'OFFLINE'}</Typography>

                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >08:56</Typography>
                  </Grid>
                  <Grid item xs={3}>
                    <Typography fontSize={'small'} >09:56</Typography>
                  </Grid>
                </>
              ))}

            </Grid>
          </Box>

        </Grid>
      </Box>
    </Box>
  )
}

export default VehicleRoute