import { Box, Button, Card, Grid, IconButton, TextField, Typography, styled } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { isEmpty } from 'lodash'
import moment from 'moment'
import { executeWorkplanSave, resetWorkplanFilter, saveWorkplanSave, setWorkplanAllFilter } from '../../../../../../../../Redux/Action/workplanAction'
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
import Execute from '../../../../../../../../Components/Execute'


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

function EditWorkplan({ toggleExpand, setActiveTab }) {
  const { editWorkplan, start_date, name, workplanList } = useSelector(state => state.workplanReducer)



  const [checked, setChecked] = useState('where')

  const dispatch = useDispatch()

  const [active, setActive] = useState()


  useEffect(() => {
    if (editWorkplan && name !== editWorkplan?.name) {

      const finalDayWeekMonth = editWorkplan?.day_week_month && !!editWorkplan?.day_week_month.length ?
        JSON.parse(editWorkplan?.day_week_month).map(el => {
          // "'Sunday'" => 'Sunday'
          return el.replace(/^'|'$/g, "");

        }) : ['Sunday']
      dispatch(setWorkplanAllFilter({
        selectedCity: (editWorkplan?.city_list ? editWorkplan?.city_list.split(',') : []) ?? [],
        selectedZone: (editWorkplan?.zone_list
          ? editWorkplan?.zone_list
            .split(',') : []) ?? [],
        selectedLocation: (editWorkplan?.location_list ? editWorkplan?.location_list.split(',') : []) ?? [],
        selectedContainers: (editWorkplan?.container_id ? editWorkplan?.container_id.split(',') : []) ?? [],
        selectedVehicle: (editWorkplan?.selectedVehicle ? editWorkplan?.selectedVehicle.split(',') : []) ?? [],
        "start_date": editWorkplan?.start_date.split('T')[0] ?? moment().format('YYYY-MM-DD'),
        "start_time": {
          hours: editWorkplan.start_time?.split('T')[1]?.split(':')[0] ?? '12',
          minutes: editWorkplan.start_time?.split('T')[1]?.split(':')[1] ?? '00',
          type: editWorkplan.start_time_type ?? 'am',

        },
        "repeat": editWorkplan?.repeat ?? 'daily',
        "period": editWorkplan?.period ?? 3,
        "day_week_month": finalDayWeekMonth ?? ['Sunday'],
        "containers_quote": (editWorkplan?.containers_quote ? Number(editWorkplan?.containers_quote) : 0) ?? 0,
        "name": editWorkplan?.name ?? 'Workplan ' + workplanList.length,
        "type": editWorkplan?.type ?? "container",
        "lifts_quote": (editWorkplan?.lifts_quote ? Number(editWorkplan?.lifts_quote) : 0) ?? 0,
        "bins_quote": (editWorkplan?.bins_quote ? Number(editWorkplan?.bins_quote) : 0) ?? 0,
        "disposal_city": (editWorkplan?.disposal_city ? editWorkplan?.disposal_city.split(',') : []) ?? [],
        "disposal_vehicle": (editWorkplan?.disposal_vehicle ? editWorkplan?.disposal_vehicle.split(',') : []) ?? [],
        "disposal_zone": (editWorkplan?.disposal_zone
          ? editWorkplan?.disposal_zone
            .split(',') : []) ?? [],
        "driver": editWorkplan?.driver_id ?? null,
        "activeDriver": editWorkplan?.driver ?? null,
        "drivers": editWorkplan?.drivers ?? null,
        "vehicles": (editWorkplan?.vehicles && editWorkplan?.vehicles.map(el => el?.licence_plate)) ?? null,
        "assignedVechile": editWorkplan?.vehicles ?? null,
        driversData: editWorkplan?.drivers,
        custom_full_alarm: (editWorkplan?.custom_full_alarm && editWorkplan?.custom_full_alarm) ? Number(editWorkplan?.custom_full_alarm) : null,
        "container_alarm": (editWorkplan?.container_alarm ? editWorkplan?.container_alarm.split(',').map(el => {
          //" 'test' " ==> 'test'
          return el.replace(/^'|'$/g, "");
        }) : ['FULL_ALARM']) ?? "Offline"

      }))
    }
  }, [editWorkplan])

  const quitEditMode = () => {
    dispatch(resetWorkplanFilter())
    dispatch(setWorkplanAllFilter({
      editWorkplan: null
    }))
    setTimeout(() => {
      setActiveTab('where');
    }, 200);

  }

  const deselectWorkplan = () => {
    if (checked === 'where') {

      dispatch(setWorkplanAllFilter({
        selectedCity: (editWorkplan?.city_list ? editWorkplan?.city_list.split(',') : []) ?? [],
        selectedZone: (editWorkplan?.zone_list
          ? editWorkplan?.zone_list
            .split(',') : []) ?? [],
        selectedLocation: (editWorkplan?.location_list ? editWorkplan?.location_list.split(',') : []) ?? [],


      }))
    } else if (checked === 'when') {
      dispatch(setWorkplanAllFilter({
        containers_quote: editWorkplan?.containers_quote
      }))
      dispatch(setWorkplanAllFilter({
        "start_date": editWorkplan?.start_date ?? moment().format('YYYY-MM-DD'),
        "start_time": {
          hours: editWorkplan.start_time?.split(':')[0] ?? '12',
          minutes: editWorkplan.start_time?.split(':')[1] ?? '00',
          type: editWorkplan.start_time_type ?? 'am',

        },
        "repeat": editWorkplan?.repeat ?? 'daily',
        "period": editWorkplan?.period ?? 3,
        "day_week_month": editWorkplan?.day_week_month ?? 'sunday',

      }))
    }
    else {

      dispatch(setWorkplanAllFilter({
        selectedContainers: (editWorkplan?.container_id ? editWorkplan?.container_id.split(',') : []) ?? [],
        selectedVehicle: (editWorkplan?.selectedVehicle ? editWorkplan?.selectedVehicle.split(',') : []) ?? [],
        "containers_quote": (editWorkplan?.containers_quote ? Number(editWorkplan?.containers_quote) : 0) ?? 0,
        "type": editWorkplan?.type ?? "truck",
        "lifts_quote": (editWorkplan?.lifts_quote ? Number(editWorkplan?.lifts_quote) : 0) ?? 0,
        "bins_quote": (editWorkplan?.bins_quote ? Number(editWorkplan?.bins_quote) : 0) ?? 0,
      }))
    }
  }

  const handleSaveWorkplan = (type = 'workplan') => {
    dispatch(saveWorkplanSave(() => {
      toast.success(
        editWorkplan ? 'Workplan updated successfully.' : 'Workplan created successfully.'
      );
      setOpenFavModal(false)
    }))
  }
  const handleClickExecute = () => {
    dispatch(saveWorkplanSave(() => {

      dispatch(executeWorkplanSave(editWorkplan?.id, () => {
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
        <SaveWorkplanModal selectedWorkplan={editWorkplan} handleSaveWorkplan={handleSaveWorkplan} open={openFavModal} setOpen={setOpenFavModal} />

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
                  favoriteSelected={editWorkplan}
                  onClick={() => setOpenFavModal(true)
                  }
                  variant={'outlined'} color={'inherit'} startIcon={
                    editWorkplan ? (
                      <FavoriteOutlined fontSize="small" sx={{ fill: "#fff" }} />
                    ) : (
                      <FavoriteBorder fontSize="small" sx={{ fill: "#fff" }} />
                    )

                  }>
                  <Typography1 isFavorite={editWorkplan}>
                    Save to My List
                  </Typography1>
                </FavoriteButton>


                <Execute />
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
  const { selectedWorkplan, destinations, selectedCity, selectedZone, selectedLocation, zones, locations, containerAlarmsOptions, container_alarm, selectedDumpingStation, dumpingStations } = useSelector(state => state.workplanReducer)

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
    } else if (type === 'dumping_station') {
      dispatch(setWorkplanAllFilter({
        selectedDumpingStation: selectedData
      }))
    } else {
      {
        dispatch(setWorkplanAllFilter({
          selectedLocation: selectedData
        }))
      }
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
    } else if (type === 'dumping_station') {
      dispatch(setWorkplanAllFilter({
        selectedDumpingStation: selectedDumpingStation.filter(el => el !== selectedData)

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
      <Box mt={'10px'}>

        <Box display={'flex'} alignItems={'center'} gap={'14px'}>
          <CustomSelect limit={8} title={'Dumping Station'} selected={selectedDumpingStation} options={dumpingStations} handleClickRemove={(head) => handleClickRemoveCity(head, 'dumping_station')} handleClickOption={(data) => handleClickCity(data, 'dumping_station')} />


        </Box>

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
  const { editWorkplan, vechiles, selectedVechile, selectedContainers, containers, bins_quote, bestRoute, containers_quote, type, containerAlarmsOptions, container_alarm } = useSelector(state => state.workplanReducer)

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

      console.log('selectedData', selectedData)
      dispatch(
        setWorkplanAllFilter({
          container_alarm: container_alarm.filter((el) => el !== selectedData)
        })
      );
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
                      bins_quote: editWorkplan?.bins_quote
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
                      containers_quote: editWorkplan?.containers_quote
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

          <CustomSelect nestedOptions title={'Collection Cause'} selected={container_alarm} options={containerAlarmsOptions} handleClickRemove={(head) => handleClickRemoveCity(head, 'container_alarm')} handleClickOption={(data) => handleClickCity(data, 'container_alarm')} />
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
                    bestRoute: editWorkplan?.best_route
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