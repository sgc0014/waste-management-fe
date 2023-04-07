import { Box, Button, Card, IconButton, TextField, Typography } from '@mui/material'
import React from 'react'
import calSvg from '../../../../assets/images/cal.svg'
import CustomAccordion from './components/CustomAccordion'
import { useDispatch, useSelector } from 'react-redux'
import { isEmpty } from 'lodash'
import moment from 'moment'
import CustomSelect from './components/CustomSelect'
import { setWorkplanAllFilter } from '../../../../Redux/Action/workplanAction'
import CalendarComponent from './components/Calendar'
import { Close, Remove } from '@mui/icons-material'
import AddIcon from '@mui/icons-material/Add';
import FavoriteButton from './components/FavoriteButton'
import Assign from './components/Assign'

function Preview() {
  const { start_date } = useSelector(state => state.workplanReducer)

  return (
    <Box maxWidth={'1140px'} margin={'0 auto'}>
      <Box textAlign={'left'} p={'10px'}>
        <Box>
          <Typography fontSize={'large'}>Preview Workplan</Typography>

          <Typography><span><img src={calSvg} alt={'cal'} /></span>{moment(start_date).format('DD MMM, YYYY')}  </Typography>
          <Box pt={'20px'}>

            <CustomAccordion title={'Where'} >
              <Where />
            </CustomAccordion>

            <CustomAccordion title={'When'} >
              <When />
            </CustomAccordion>

            <CustomAccordion title={'What'} isLast={true} >
              <What />
            </CustomAccordion>


          </Box>

        </Box>
      </Box>
    </Box>
  )
}

export const Where = () => {
  const dispatch = useDispatch()
  const { selectedWorkplan, destinations, selectedCity, selectedZone, selectedLocation, zones, locations } = useSelector(state => state.workplanReducer)

  const handleClickCity = (selectedData, type = 'city') => {
    if (type === 'city') {
      dispatch(setWorkplanAllFilter({
        selectedCity: selectedData
      }))
    }
    else if (type === 'zone') {
      dispatch(setWorkplanAllFilter({
        selectedZone: selectedData
      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedLocation: selectedData
      }))
    }

  }
  const handleClickRemoveCity = (selectedData, type = 'city') => {
    if (type === 'city') {
      dispatch(setWorkplanAllFilter({
        selectedCity: selectedCity.filter(el => el !== selectedData)
      }))
    }
    else if (type === 'zone') {
      dispatch(setWorkplanAllFilter({
        selectedZone: selectedZone.filter(el => el !== selectedData)
      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedLocation: selectedZone.filter(el => el !== selectedLocation)
      }))
    }

  }
  return (
    <Box p={'20px'}>
      <Box mt={'10px'}>
        <Box display={'flex'} alignItems={'center'} gap={'14px'}>

          <Typography variant='subtitle2'>Cities</Typography>
          <CustomSelect selected={selectedCity} options={destinations} handleClickOption={(data) => handleClickCity(data, 'city')} />
        </Box>
        {!isEmpty(selectedCity) && selectedCity.map(name => (

          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}`, width: '100%' }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Box>
              {name}
            </Box>
            <Box>
              <Button onClick={
                () => handleClickRemoveCity(name, 'city')
              } variant='contained' color="secondary">Remove</Button>
            </Box>
          </Box>


        )

        )}
      </Box>
      <Box mt={'10px'}>

        <Box display={'flex'} alignItems={'center'} gap={'14px'}>

          <Typography variant='subtitle2'>Zones</Typography>
          <CustomSelect selected={selectedZone} options={zones} handleClickOption={(data) => handleClickCity(data, 'zone')} />
        </Box>
        {!isEmpty(selectedZone) && selectedZone.split(',').map(name => (
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            {name}
          </Box>
        )

        )}
      </Box>
      <Box mt={'10px'}>
        <Box display={'flex'} alignItems={'center'} gap={'14px'}>

          <Typography variant='subtitle2'>Location</Typography>
          <CustomSelect selected={selectedLocation} options={locations} handleClickOption={(data) => handleClickCity(data, 'location')} />
        </Box>
        {!isEmpty(selectedLocation) && selectedLocation.split(',').map(name => (
          <Box sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            {name}
          </Box>
        )

        )}
      </Box>

    </Box>
  )
}

export const When = () => {
  const { selectedWorkplan, selectedDate: { dateFrom, dateTo, name },
    isFlexible,
    start_date,
    start_time,
    repeat,
    period,
    day_week_month
  } = useSelector(state => state.workplanReducer)
  return (
    <Box p={'20px'}>
      <Box mt={'10px'}>
        <Typography variant='subtitle2'>Working Period</Typography>
        <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
          <Box>
            Every {period} {repeat === 'daily' ? 'Days' :
              repeat === 'weekly' ?
                'Weeks' : 'Months'
            }
          </Box>
          <Box>
            <CalendarComponent />
          </Box>

        </Box>
      </Box>
    </Box>
  )
}


export const What = () => {
  const dispatch = useDispatch()
  const { selectedWorkplan, selectedVechile, selectedContainers, vechiles, containers, containers_quote, bins_quote, bestRoute, lifts_quote } = useSelector(state => state.workplanReducer)

  const handleRemove = (data, type) => {
    if (type === 'container') {

      dispatch(setWorkplanAllFilter({
        selectedContainers: selectedContainers.filter(el => el !== data)
      }))
    } else {
      dispatch(setWorkplanAllFilter({
        selectedVechile: selectedVechile.filter(el => el !== data)
      }))
    }
  }

  const handleClickCity = (selectedData, type) => {
    if (type === 'container') {
      dispatch(setWorkplanAllFilter({
        selectedContainers: selectedData
      }))
    }
    else {
      dispatch(setWorkplanAllFilter({
        selectedVechile: selectedData
      }))
    }
  }



  return (
    <Box p={'20px'}>
      <Box>
        <Typography variant='subtitle2'>Source</Typography>
        {!isEmpty(selectedVechile) && <Box mt={'10px'}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Trucks({selectedVechile.length}):</span>
              <Box display={'flex'} alignItems={'center'} gap={'2px'} >

                {selectedVechile.map(truck => (
                  <Box>

                    <Typography component={'span'} fontWeight={'300'} fontSize={'15px'}>{' '}{truck}</Typography>
                    <IconButton onClick={() => handleRemove(truck, 'truck')}><Close fontSize='small' /></IconButton>
                  </Box>

                ))}
              </Box>
            </Typography>
            <CustomSelect title={'Add'} selected={selectedVechile} options={vechiles} handleClickOption={(data) => handleClickCity(data, 'truck')} />
          </Box>
        </Box>}
        {!isEmpty(selectedContainers) && <Box mt={'10px'}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography sx={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
              <span>Containers({selectedContainers.length}):</span>
              <Box display={'flex'} alignItems={'center'} gap={'2px'} >

                {selectedContainers.map(container => (
                  <Box>

                    <Typography component={'span'} fontWeight={'300'} fontSize={'15px'}>{' '}{container}</Typography>
                    <IconButton onClick={() => handleRemove(container, 'container')}><Close fontSize='small' /></IconButton>
                  </Box>

                ))}
              </Box>
            </Typography>
            <CustomSelect title={'Add'} selected={selectedContainers} options={containers} handleClickOption={(data) => handleClickCity(data, 'container')} />
          </Box>
        </Box>}
      </Box>
      <Box>
        <Typography variant='subtitle2'>Quantity</Typography>
        {!isEmpty(selectedVechile) && <Box mt={'10px'}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Lifts:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{selectedWorkplan?.lifts_quote}</Typography>
            </Typography>
            <Box display={"flex"} alignItems={'center'} gap={"8px"}>
              <Box display={"flex"} alignItems={'center'} gap={"4px"}>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      lifts_quote: Number(lifts_quote) + 1
                    }))
                  }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <AddIcon />
                </IconButton>
                {lifts_quote}
                <IconButton
                  onClick={() => {
                    if (lifts_quote > 0) {
                      dispatch(setWorkplanAllFilter({
                        lifts_quote: Number(lifts_quote) - 1
                      }))
                    }

                  }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <Remove />
                </IconButton>
              </Box>
              <Button variant='contained' color="secondary"
                onClick={() => {
                  dispatch(setWorkplanAllFilter({
                    lifts_quote: selectedWorkplan?.lifts_quote
                  }))

                }}
              >Reset</Button>

            </Box>
          </Box>
        </Box>}
        {!isEmpty(selectedVechile) && <Box mt={'10px'}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Bins:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{selectedWorkplan?.bins_quote}</Typography>
            </Typography>
            <Box display={"flex"} alignItems={'center'} gap={"8px"}>
              <Box display={"flex"} alignItems={'center'} gap={"4px"}>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      bins_quote: Number(bins_quote) + 1
                    }))
                  }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <AddIcon />
                </IconButton>
                {bins_quote}
                <IconButton
                  onClick={() => {
                    if (bins_quote > 0) {
                      dispatch(setWorkplanAllFilter({
                        bins_quote: Number(bins_quote) - 1
                      }))
                    }

                  }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <Remove />
                </IconButton>
              </Box>
              <Button variant='contained' color="secondary"
                onClick={() => {
                  dispatch(setWorkplanAllFilter({
                    bins_quote: selectedWorkplan?.bins_quote
                  }))

                }}
              >Reset</Button>

            </Box>
          </Box>
        </Box>}
        {!isEmpty(selectedContainers) && <Box mt={'10px'}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Container:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{containers_quote}</Typography>
            </Typography>
            <Box display={"flex"} alignItems={'center'} gap={"8px"}>
              <Box display={"flex"} alignItems={'center'} gap={"4px"}>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      containers_quote: Number(containers_quote) + 1
                    }))
                  }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <AddIcon />
                </IconButton>
                {containers_quote}
                <IconButton
                  onClick={() => {
                    if (containers_quote > 0) {
                      dispatch(setWorkplanAllFilter({
                        containers_quote: Number(containers_quote) - 1
                      }))
                    }

                  }}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <Remove />
                </IconButton>
              </Box>
              <Button variant='contained' color="secondary"
                onClick={() => {
                  dispatch(setWorkplanAllFilter({
                    containers_quote: selectedWorkplan?.containers_quote
                  }))

                }}
              >Reset</Button>

            </Box>
          </Box>
        </Box>}

      </Box>
      <Box>
        <Typography variant='subtitle2'>Logic</Typography>
        <Box mt={'10px'}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
            <Typography>
              <span>Best Route:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}</Typography>
            </Typography>
            <Box display={"flex"} alignItems={'center'} gap={"8px"}>
              <Box display={"flex"} alignItems={'center'} gap={"4px"}>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      bestRoute: true
                    }))
                  }}
                  disabled={bestRoute}
                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <AddIcon />
                </IconButton>
                <IconButton
                  onClick={() => {
                    dispatch(setWorkplanAllFilter({
                      bestRoute: false
                    }))
                  }}
                  disabled={!bestRoute}

                  sx={{
                    border: "1px solid #5E5E5E",
                    width: "32px",
                    height: "32px",
                  }}
                >
                  <Remove />
                </IconButton>
              </Box>
              <Button variant='contained' color="secondary"
                onClick={() => {
                  dispatch(setWorkplanAllFilter({
                    bestRoute: selectedWorkplan?.best_route
                  }))

                }}
              >Reset</Button>

            </Box>
          </Box>
        </Box>

      </Box>
      <Box display={'flex'} alignItems={'center'} justifyContent={'end'} >
        <Assign />
      </Box>
    </Box>
  )
}

export default Preview