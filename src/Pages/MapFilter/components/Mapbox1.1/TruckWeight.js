import { Box, Checkbox, Divider, FormControlLabel, FormGroup, Grid, TextField, Typography } from '@mui/material'
import { DatePicker, LocalizationProvider, } from '@mui/x-date-pickers'
import moment from 'moment'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import pin from '../../../../assets/images/pin.svg'
import route from '../../../../assets/images/route.svg'
import pinDrop from '../../../../assets/images/pin.svg'
import { AdapterMoment } from '../../../../Components/DatePickers/AdapterMoment';
import { filterStart, setAllFilter } from '../../../../Redux/Action/mapAction'
import FilterHeader from './FilterHeader'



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
  const [selectAll, setSelectAll] = useState(true)




  const { selectedVechile, vechiles, selectedDate: {
    dateFrom
  } } = useSelector((state) => state.mapReducer);


  return (
    <Box >
      <Box p={'15px'}>

        <Typography fontSize={'13px'}>Truck Weight</Typography>
        <Box display={'flex'} alignItems={'center'}>

        </Box>
        <FilterHeader />

        <Box p={'18px 0'} display={'flex'} alignItems={'center'} justifyContent={'flex-start'}>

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


      </Box>
      <Divider />


    </Box>
  )
}

export default VehicleRoute