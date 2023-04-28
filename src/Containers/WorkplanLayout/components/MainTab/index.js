import { FavoriteBorder, FavoriteOutlined } from '@mui/icons-material';
import { Autocomplete, Button, Card, CardContent, ClickAwayListener, Fade, FormControl, InputLabel, Popper, styled, Tab, Tabs, TextField, Typography } from '@mui/material';
import { Box } from '@mui/system';
import { isEmpty } from 'lodash';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { ReactComponent as WorkplanBtn } from '../../../../assets/images/workplanBtn.svg';
import { saveWorkplanSave, setWorkplanAllFilter } from '../../../../Redux/Action/workplanAction';
import SaveWorkplanModal from '../../../../Components/SaveWorkplan';
import FavoriteButton from './components/FavoriteButton';
import Filter from './components/workplan';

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

function MainTab({ toggleExpand, expand,
  activeTab, setActiveTab,
  stateSelectedCity, setSelectedCity,
  stateSelectedZone, setSelectedZone,
  stateSelectedVechile, setSelectedVechile,
  stateSelectedMeasure, setSelectedMeasure,
  stateSelectedDate, setStateSelectedDate,
  stateSelectedRange, setStateSelectedRange,
  stateIsFlexible, setStateIsFlexible,
  stateIsDynamicDate, setStateIsDynamicDate,
  stateGroupBy, setStateGroupBy,
  stateSelectedLocation, setSelectedLocation,
  handleFilter
}) {

  const [openFavModal, setOpenFavModal] = React.useState(false);

  const dispatch = useDispatch()
  const router = useLocation()
  const { selectedWorkplan, destinations, driver, vechiles, disposal_city, type, driverList, disposal_vehicle } = useSelector(state => state.workplanReducer)


  const handleFavorite = () => {
    setOpenFavModal(true)
    toggleExpand()
  }


  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [tabValue, setTabValue] = React.useState(0);


  const handleClickAssign = (event) => {
    if (expand) {
      toggleExpand()
    }
    setAnchorEl(event.currentTarget);
    setOpen((previousOpen) => !previousOpen);
  };

  const canBeOpen = open && Boolean(anchorEl);
  const id = canBeOpen ? 'transition-popper' : undefined;

  const handleSaveWorkplan = (type = 'workplan') => {
    dispatch(saveWorkplanSave(() => {
      toast.success(type === 'workplan' ?
        selectedWorkplan ? 'Workplan updated successfully.' : 'Workplan created successfully.'
        :
        'Workplan assigned successfully.'
      )
      setOpenFavModal(false)

      if (type === 'assign') {
        setOpen(false)
      }

    }))
  }
  const clickAwayHandler = (e) => {
    if (e && ((e?.target && e?.target?.parentElement && e?.target?.parentElement?.id && e?.target?.parentElement?.id === 'assign') || (e && e?.target && e?.target?.id && e.target.id === 'assign'))) {
      console.log(e, e?.target?.parentElement.id)

      return
    }
    setOpen(false)
  };

  let isCompareMode = tabValue === 1
  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      gridGap={'26px'}

    >
      <Box

        display={'flex'} justifyContent={'center'} gridGap={'32px'}>
        <Tabs value={tabValue} onChange={(e, value) => {
          setTabValue(value)
        }} >
          <Tab label={'Workplan'} color='black' />
          <Tab label={'Compare'} color='black' />


        </Tabs>
      </Box>
      <ToastContainer />
      <SaveWorkplanModal handleSaveWorkplan={handleSaveWorkplan} open={openFavModal} setOpen={setOpenFavModal} />

      <div role="tabpanel" >
        <Box display={'flex'} justifyContent={'center'} alignItems={'center'} mt={'33px'} gap={'25px'}>
          {isCompareMode ?

            <Filter
              activeTab={activeTab} setActiveTab={setActiveTab}
              handleFilter={handleFilter}
              expand={expand} toggleExpand={toggleExpand}
              stateSelectedCity={stateSelectedCity} setSelectedCity={setSelectedCity}
              stateSelectedZone={stateSelectedZone} setSelectedZone={setSelectedZone}
              stateSelectedVechile={stateSelectedVechile} setSelectedVechile={setSelectedVechile}
              stateSelectedMeasure={stateSelectedMeasure} setSelectedMeasure={setSelectedMeasure}
              stateSelectedDate={stateSelectedDate} setStateSelectedDate={setStateSelectedDate}
              stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
              stateIsFlexible={stateIsFlexible} setStateIsFlexible={setStateIsFlexible}
              setStateIsDynamicDate={setStateIsDynamicDate} stateIsDynamicDate={stateIsDynamicDate}
              stateGroupBy={stateGroupBy} setStateGroupBy={setStateGroupBy}
              stateSelectedLocation={stateSelectedLocation} setSelectedLocation={setSelectedLocation}


            />
            :
            <Filter
              activeTab={activeTab} setActiveTab={setActiveTab}
              handleFilter={handleFilter}
              expand={expand} toggleExpand={toggleExpand}
              stateSelectedCity={stateSelectedCity} setSelectedCity={setSelectedCity}
              stateSelectedZone={stateSelectedZone} setSelectedZone={setSelectedZone}
              stateSelectedVechile={stateSelectedVechile} setSelectedVechile={setSelectedVechile}
              stateSelectedMeasure={stateSelectedMeasure} setSelectedMeasure={setSelectedMeasure}
              stateSelectedDate={stateSelectedDate} setStateSelectedDate={setStateSelectedDate}
              stateSelectedRange={stateSelectedRange} setStateSelectedRange={setStateSelectedRange}
              stateIsFlexible={stateIsFlexible} setStateIsFlexible={setStateIsFlexible}
              setStateIsDynamicDate={setStateIsDynamicDate} stateIsDynamicDate={stateIsDynamicDate}
              stateGroupBy={stateGroupBy} setStateGroupBy={setStateGroupBy}
              stateSelectedLocation={stateSelectedLocation} setSelectedLocation={setSelectedLocation}


            />

          }
          {/* {selectedWorkplan && <FavoriteButton
            sx={{}}
            id={'assign'}
            onClick={handleClickAssign}
            variant={'outlined'} color={'inherit'} startIcon={<WorkplanBtn id="assign" fontSize="small" />
            }>
            <Typography1>
              {type === 'truck' ?
                (!isEmpty(disposal_city) || !isEmpty(disposal_vehicle)) ? 'Assigned to Vehicle / City' : 'Assign to Vehicle / City'
                :
                type === 'container' ?
                  driver ? 'Assigned to Driver' : 'Assign to Driver'
                  :
                  'Assign to Driver'}
            </Typography1>
          </FavoriteButton>}
          <ClickAwayListener onClickAway={clickAwayHandler}>
            <Popper

              modifiers={[
                {
                  name: "offset",
                  options: {
                    offset: [0, 27],
                  },
                },
              ]}
              id={id} open={open} anchorEl={anchorEl} transition>
              {({ TransitionProps }) => (
                <Fade {...TransitionProps} timeout={350}>
                  <Card>

                    <CardContent>
                      <Box sx={{ borderBottom: (theme) => `1px solid ${theme.palette.grey6.main}` }}>
                        <Typography fontWeight={500}>
                          Assign to Vehicle/Drivers
                        </Typography>
                      </Box>
                      {console.log("type", type)}
                      {type === 'truck' ?
                        <Box pt={'20px'}>
                          <Box>

                            <InputLabel sx={{ paddingBottom: '10px' }}>
                              <Typography fontSize={'14px'} color={'black'} > Assign Cities</Typography>
                            </InputLabel>
                            <FormControl >

                              <Autocomplete
                                id="google-map-demo"
                                sx={{ width: 300 }}
                                getOptionLabel={(option) =>
                                  typeof option === 'string' ? option : option.description
                                }
                                options={destinations}
                                autoComplete
                                includeInputInList
                                filterSelectedOptions
                                value={disposal_city}
                                noOptionsText="No City"

                                onChange={(event, newValue) => {
                                  console.log('newValue', newValue)
                                  dispatch(setWorkplanAllFilter({
                                    disposal_city: newValue
                                  }))


                                }}
                                multiple
                                renderInput={(params) => {
                                  params.InputLabelProps['disableUnderline'] = true
                                  params.InputLabelProps['padding'] = '13px 4px 4px 4px'

                                  return (
                                    <TextField {...params}
                                      style={{ padding: '7px 9px', borderBottom: 'none' }}
                                      variant={'standard'}
                                      placeholder={'City'}


                                      sx={{ background: (theme) => theme.palette.grey2.main }} fullWidth />

                                  )
                                }}

                              />
                            </FormControl>
                          </Box>
                          <Box pt={'15px'}>

                            <InputLabel sx={{ paddingBottom: '10px' }} >
                              <Typography fontSize={'14px'} color={'black'} > Assign Vehicle (S)</Typography>
                            </InputLabel>
                            <FormControl >
                              <Autocomplete
                                id="google-map-demo"
                                sx={{ width: 300 }}
                                getOptionLabel={(option) =>
                                  typeof option === 'string' ? option : option.description
                                }
                                options={vechiles}
                                autoComplete
                                includeInputInList
                                filterSelectedOptions
                                value={disposal_vehicle}
                                noOptionsText="No Vehicle"

                                multiple
                                onChange={(event, newValue) => {
                                  dispatch(setWorkplanAllFilter({
                                    disposal_vehicle: newValue
                                  }))


                                }}

                                renderInput={(params) => {
                                  params.InputLabelProps['disableUnderline'] = true
                                  params.InputLabelProps['padding'] = '13px 4px 4px 4px'

                                  return (
                                    <TextField {...params}
                                      style={{ padding: '7px 9px', borderBottom: 'none' }}
                                      variant={'standard'}
                                      placeholder={'Vehicle'}


                                      sx={{ background: (theme) => theme.palette.grey2.main }} fullWidth />

                                  )
                                }}

                              />
                            </FormControl>
                          </Box>

                        </Box>
                        :
                        <Box pt={'20px'}>
                          <Box>

                            <InputLabel sx={{ paddingBottom: '10px' }}>
                              <Typography fontSize={'14px'} color={'black'} >Assign Driver</Typography>
                            </InputLabel>
                            <FormControl >

                              <Autocomplete
                                id="google-map-demo"
                                sx={{ width: 300 }}
                                getOptionLabel={(option) =>
                                  typeof option === 'string' ? option : option.first_name + " " + option.last_name
                                }
                                options={driverList}
                                autoComplete
                                includeInputInList
                                filterSelectedOptions
                                value={(driver ? driverList.find(el => el?.id === Number(driver)) : null) ?? null}
                                noOptionsText="No driver"
                                onClose={(e, reason) => {
                                }}
                                onChange={(event, newValue) => {
                                  dispatch(setWorkplanAllFilter({
                                    driver: newValue ? newValue.id : null
                                  }))


                                }}

                                renderInput={(params) => {
                                  params.InputLabelProps['disableUnderline'] = true
                                  params.InputLabelProps['padding'] = '13px 4px 4px 4px'

                                  return (
                                    <TextField {...params}
                                      style={{ padding: '7px 9px', borderBottom: 'none' }}
                                      variant={'standard'}
                                      placeholder={'Driver'}


                                      sx={{ background: (theme) => theme.palette.grey2.main }} fullWidth />

                                  )
                                }}

                              />
                            </FormControl>
                          </Box>


                        </Box>
                      }
                      <Box pt={'10px'}>

                        <Button
                          onClick={() => handleSaveWorkplan('assign')}
                          color={'info'} variant={'contained'} ><Typography fontSize={'small'} textTransform={'capitalize'}>Assign</Typography> </Button>
                      </Box>
                    </CardContent>

                  </Card>
                </Fade>
              )}
            </Popper>
          </ClickAwayListener> */}
          {/* {selectedWorkplan && <FavoriteButton
            sx={{}}
            favoriteSelected={selectedWorkplan}
            onClick={() => setOpenFavModal(true)}
            variant={'outlined'} color={'inherit'} startIcon={
              selectedWorkplan ? (
                <FavoriteOutlined fontSize="small" />
              ) : (
                <FavoriteBorder fontSize="small" sx={{ fill: "#000" }} />
              )

            }>
            <Typography1 isFavorite={selectedWorkplan}>
              Save to My List
            </Typography1>
          </FavoriteButton>} */}

        </Box>
      </div>


    </Box>
  )
}

export default MainTab