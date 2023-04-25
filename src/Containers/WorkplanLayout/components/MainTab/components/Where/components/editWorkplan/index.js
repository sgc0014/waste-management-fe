import { Box, Button, Card, Grid, IconButton, TextField, Typography, styled } from '@mui/material'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { isEmpty } from 'lodash'
import moment from 'moment'
import { executeWorkplanSave, saveWorkplanSave, setWorkplanAllFilter } from '../../../../../../../../Redux/Action/workplanAction'
import CustomAccordion from './components/CustomAccordion'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import calSvg from '../../../../../../../../assets/images/cal.svg'
import StarSvg from '../../../../../../../../assets/images/star.svg'

import CustomSelect from '../../../../../../../../Components/CustomSelect'
import { Add, Close, Edit, FavoriteBorder, FavoriteOutlined, Remove } from '@mui/icons-material'
import CalendarComponent from '../../../../../../../../Components/Calendar'
import Assign from '../../../../../../../../Components/Assign'
import FavoriteButton from '../../../../../../../../Components/FavoriteButton'
import { toast } from 'react-toastify'
import SaveWorkplanModal from '../../../../../../../../Components/SaveWorkplan';


const Typography1 = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme, isFavorite }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '24px',
  textTransform: 'capitalize',
  color: isFavorite ? 'white' : 'black',
  '&:hover': {
    color: isFavorite ? 'white' : 'black',

  }
}));

function EditWorkplan({ toggleExpand }) {
  const { selectedWorkplan, start_date, name } = useSelector(state => state.workplanReducer)


  const [checked, setChecked] = useState('where')

  const dispatch = useDispatch()

  const [active, setActive] = useState()

  const quitEditMode = () => {
    dispatch(setWorkplanAllFilter({
      editWorkplan: null
    }))
  }

  const deselectWorkplan = () => {
    if (checked === 'where') {

      dispatch(setWorkplanAllFilter({
        selectedCity: (selectedWorkplan?.city_list ? selectedWorkplan?.city_list.split(',') : []) ?? [],
        selectedZone: (selectedWorkplan?.zone_list
          ? selectedWorkplan?.zone_list
            .split(',') : []) ?? [],
        selectedLocation: (selectedWorkplan?.location_list ? selectedWorkplan?.location_list.split(',') : []) ?? [],


      }))
    } else if (checked === 'when') {
      dispatch(setWorkplanAllFilter({
        containers_quote: selectedWorkplan?.containers_quote
      }))
      dispatch(setWorkplanAllFilter({
        "start_date": selectedWorkplan?.start_date ?? moment().format('YYYY-MM-DD'),
        "start_time": {
          hours: selectedWorkplan.start_time?.split(':')[0] ?? '12',
          minutes: selectedWorkplan.start_time?.split(':')[1] ?? '00',
          type: selectedWorkplan.start_time_type ?? 'am',

        },
        "repeat": selectedWorkplan?.repeat ?? 'daily',
        "period": selectedWorkplan?.period ?? 3,
        "day_week_month": selectedWorkplan?.day_week_month ?? 'sunday',

      }))
    }
    else {

      dispatch(setWorkplanAllFilter({
        selectedContainers: (selectedWorkplan?.container_id ? selectedWorkplan?.container_id.split(',') : []) ?? [],
        selectedVehicle: (selectedWorkplan?.selectedVehicle ? selectedWorkplan?.selectedVehicle.split(',') : []) ?? [],
        "containers_quote": (selectedWorkplan?.containers_quote ? Number(selectedWorkplan?.containers_quote) : 0) ?? 0,
        "type": selectedWorkplan?.type ?? "truck",
        "lifts_quote": (selectedWorkplan?.lifts_quote ? Number(selectedWorkplan?.lifts_quote) : 0) ?? 0,
        "bins_quote": (selectedWorkplan?.bins_quote ? Number(selectedWorkplan?.bins_quote) : 0) ?? 0,
      }))
    }
  }

  const handleSaveWorkplan = (type = 'workplan') => {
    dispatch(saveWorkplanSave(() => {
      toast.success(
        selectedWorkplan ? 'Workplan updated successfully.' : 'Workplan created successfully.'
      );
      setOpenFavModal(false)
    }))
  }
  const handleClickExecute = () => {
    dispatch(saveWorkplanSave(() => {

      dispatch(executeWorkplanSave(selectedWorkplan?._id, () => {
        toast.success(
          'Workplan executed successfully'
        )


      }))

    }))

  }

  const [editName, setEditName] = useState(false)
  const [openFavModal, setOpenFavModal] = React.useState(false);


  return (
    <>
      <Grid
        item
        xs={6}
        sx={{
          borderRight: '1px solid #EBEBEB',
          paddingRight: '15px'
        }}
      >
        <SaveWorkplanModal handleSaveWorkplan={handleSaveWorkplan} open={openFavModal} setOpen={setOpenFavModal} />

        <Box maxWidth={'1140px'} margin={'0 auto'}>
          <Box mt={'48px'} display={'flex'} alignItems={'center'} justifyContent={'space-between'} >
            <Box cursor={'pointer'} display={'flex'} alignItems={'center'}  >
              <IconButton disableRipple onClick={quitEditMode}>

                <ArrowBackIosNewIcon sx={{ width: '16px' }} fontSize='small' />
              </IconButton>
              <>
                {editName ?
                  <TextField value={name} autoFocus onChange={(e) => {
                    dispatch(setWorkplanAllFilter({
                      name: e.target.value
                    }))
                  }}
                    onBlur={() => {
                      setEditName(false)
                    }}
                  />
                  :
                  <Typography >
                    {name ?? 'Workplan'}
                  </Typography>}

                <IconButton disableRipple onClick={() => setEditName(prev => !prev)}>

                  <Edit sx={{ width: '16px', fill: '#000', marginLeft: '5px' }} fontSize='small' />
                </IconButton>

              </>


              <Typography color="secondary">
                Edit Mode
              </Typography>

            </Box>
            <Assign customPopper={{ zIndex: 1300 }} />
          </Box>


          <Typography fontSize={'small'}>Last Execute: <span><img src={calSvg} alt={'cal'} /></span>{moment(start_date).format('DD MMM, YYYY')}  </Typography>

          <Box textAlign={'left'} p={'10px'}>
            <Box>

              <Box maxHeight={'300px'} overflow={'auto'} pt={'20px'}>

                <CustomAccordion value={'where'} checked={checked} setChecked={setChecked} title={'Where'} >
                </CustomAccordion>

                <CustomAccordion value={'when'} checked={checked} setChecked={setChecked} title={'When'} >
                </CustomAccordion>

                <CustomAccordion value={'what'} checked={checked} setChecked={setChecked} title={'What'} isLast={true} >
                </CustomAccordion>

              </Box>
              <Box mt={'48px'} display={'flex'} gap={'11px'} alignItems={'center'}>
                <FavoriteButton
                  sx={{}}
                  favoriteSelected={selectedWorkplan}
                  onClick={() => setOpenFavModal(true)
                  }
                  variant={'outlined'} color={'inherit'} startIcon={
                    selectedWorkplan ? (
                      <FavoriteOutlined fontSize="small" sx={{ fill: "#fff" }} />
                    ) : (
                      <FavoriteBorder fontSize="small" sx={{ fill: "#fff" }} />
                    )

                  }>
                  <Typography1 isFavorite={selectedWorkplan}>
                    Save to My List
                  </Typography1>
                </FavoriteButton>

                <Button sx={{ borderRadius: '20px' }} startIcon={<img src={StarSvg} />} color='primary' variant='contained' onClick={handleClickExecute} >Save and Execute Now</Button>


              </Box>

            </Box>
          </Box>
        </Box>
      </Grid>
      <Grid
        item
        xs={6}
        sx={{
          borderRight: '1px solid #EBEBEB',
          paddingRight: '15px',
          maxHeight: '400px',
          overflow: 'auto'
        }}
      >
        <Box textAlign={'right'}>
          <Button onClick={deselectWorkplan}  >
            <Typography fontSize={'small'} sx={{ color: theme => theme.palette.grey1.main }}>Cancel</Typography>
          </Button>
        </Box>
        <Box>
          {checked === 'where' ?
            <Where />
            :
            checked === 'when' ?
              <When />
              :
              <What />
          }
        </Box>
      </Grid>
    </>

  )
}

export const Where = () => {
  const dispatch = useDispatch()
  const { selectedWorkplan, destinations, selectedCity, selectedZone, selectedLocation, zones, locations, containerAlarmsOptions, container_alarm } = useSelector(state => state.workplanReducer)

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
    }
    else {
      dispatch(setWorkplanAllFilter({
        selectedLocation: selectedZone.filter(el => el !== selectedLocation)
      }))
    }

  }
  return (
    <Box p={'20px'}>

      <Box mt={'10px'}>

        <CustomSelect title={'Cities'} selected={selectedCity} options={destinations} handleClickRemove={(head) => handleClickRemoveCity(head, 'city')} handleClickOption={(data) => handleClickCity(data, 'city')} />

      </Box>
      <Box mt={'10px'}>
        <CustomSelect title={'Zones'} selected={selectedZone} options={zones} handleClickRemove={(head) => handleClickRemoveCity(head, 'zone')} handleClickOption={(data) => handleClickCity(data, 'zone')} />


      </Box>
      <Box mt={'10px'}>
        <CustomSelect title={'Location'} selected={selectedLocation} options={locations} handleClickRemove={(head) => handleClickRemoveCity(head, 'location')} handleClickOption={(data) => handleClickCity(data, 'location')} />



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
            {start_time?.hours}:
            {start_time?.minutes}:
            {start_time?.type}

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
  const { selectedWorkplan, vechiles, selectedVechile, selectedContainers, containers, bins_quote, bestRoute, containers_quote, type, containerAlarmsOptions, container_alarm } = useSelector(state => state.workplanReducer)

  const handleClickCity = (selectedData, type = 'city') => {
    if (type === 'selectedVechile') {
      dispatch(setWorkplanAllFilter({
        selectedVechile: selectedData,
        bins_quote: selectedData.length

      }))
    } else if (type === 'selectedContainers') {
      dispatch(setWorkplanAllFilter({
        selectedContainers: selectedData,
        containers_quote: selectedData.length

      }))
    } else if (type === 'container_alarm') {
      dispatch(setWorkplanAllFilter({
        container_alarm: selectedData,
      }))
    }


  }
  const handleClickRemoveCity = (selectedData, type = 'city') => {
    if (type === 'selectedVechile') {
      dispatch(setWorkplanAllFilter({
        selectedVechile: selectedVechile.filter(el => el !== selectedData),
        bins_quote: selectedVechile.filter(el => el !== selectedData).length
      }))
    } else if (type === 'selectedContainers') {
      dispatch(setWorkplanAllFilter({
        selectedContainers: selectedContainers.filter(el => el !== selectedData),
        containers_quote: selectedContainers.filter(el => el !== selectedData).length

      }))

    } else if (type === 'container_alarm') {

      if (container_alarm.length !== 1) {
        console.log('selectedData', selectedData)
        dispatch(
          setWorkplanAllFilter({
            container_alarm: container_alarm.filter((el) => el !== selectedData)
          })
        );
      }
    }


  }
  return (
    <Box p={'20px'}>

      <Typography variant='subtitle2'>Source</Typography>
      {type !== 'container' ?
        <Box mt={'10px'}>

          <CustomSelect title={'Trucks'} selected={selectedVechile} options={vechiles} handleClickRemove={(head) => handleClickRemoveCity(head, 'selectedVechile')} handleClickOption={(data) => handleClickCity(data, 'selectedVechile')} />

        </Box>
        :
        <Box mt={'10px'}>

          <CustomSelect title={'Containers'} selected={selectedContainers} options={containers} handleClickRemove={(head) => handleClickRemoveCity(head, 'selectedContainers')} handleClickOption={(data) => handleClickCity(data, 'selectedContainers')} />

        </Box>
      }

      <Box>
        <Typography variant='subtitle2'>Target</Typography>
        {type !== 'container' ?
          <Box mt={'10px'}>
            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
              <Typography>
                <span>Bins:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{bins_quote}</Typography>
              </Typography>
              <Box display={"flex"} alignItems={'center'} gap={"8px"}>
                <Box display={"flex"} alignItems={'center'} gap={"4px"}>
                  <IconButton
                    disabled={bins_quote === vechiles.length}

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
                    <Add />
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
          </Box>
          :
          <Box mt={'10px'}>
            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'} sx={{ border: theme => `1px solid ${theme.palette.grey9.main}` }} p={1} mb={'10px'} borderRadius={'7px'} >
              <Typography>
                <span>Container:</span><Typography component={'span'} variant='subtitle2' fontWeight={'300'}>{' '}{containers_quote}</Typography>
              </Typography>
              <Box display={"flex"} alignItems={'center'} gap={"8px"}>
                <Box display={"flex"} alignItems={'center'} gap={"4px"}>
                  <IconButton
                    disabled={containers_quote === containers.length || selectedContainers.length === containers_quote}
                    onClick={() => {
                      dispatch(setWorkplanAllFilter({
                        containers_quote: Number(containers_quote) + 1,

                      }))
                    }}
                    sx={{
                      border: "1px solid #5E5E5E",
                      width: "32px",
                      height: "32px",
                    }}
                  >
                    <Add />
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
        <Box>
          <Typography variant='subtitle2'>Threshold</Typography>

          <CustomSelect nestedOptions title={'Container alarm'} selected={container_alarm} options={containerAlarmsOptions} handleClickRemove={(head) => handleClickRemoveCity(head, 'container_alarm')} handleClickOption={(data) => handleClickCity(data, 'container_alarm')} />
        </Box>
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
                  <Add />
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
    </Box>
  )
}

export default EditWorkplan