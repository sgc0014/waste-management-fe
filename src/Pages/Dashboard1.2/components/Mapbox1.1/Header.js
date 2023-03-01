import { Box, Collapse, Drawer, Fade, Grid, InputAdornment, SwipeableDrawer, Tab, Tabs, Tooltip, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import RoomIcon from '@mui/icons-material/Room';
import {
  Autocomplete,
  ClickAwayListener, Divider, FormControl, FormLabel, TextField
} from '@mui/material';

import _, { groupBy } from 'lodash';
import mapFilterSvg from '../../../../assets/images/mapFilter.svg';
import { filterStart, setAllFilter } from '../../../../Redux/Action/filterAction';

import '../custom.css';

// import Test from '../../../../assets/images/Marker.png';
import { IconButton, Popper } from '@mui/material';
import { useState } from 'react';
import { useEffect } from 'react';
import { Check, Close, KeyboardArrowRight, Search, Settings } from '@mui/icons-material';
import { styled } from '@mui/system';
import VehicleList from './VehicleList';
import VehicleRoute from './VehicleRoute';
import ContainerRoute from './ContainerRoute';


function Header({ selectedCity, selectedZone, selectedVechile, selectedDate, selectedMeasures, handleGetCity, newVechiles, setNewVechiles }) {
  return (
    <Grid
      container
      spacing={2}
      sx={{
        padding: '1rem 0'
      }}
    >
      <Grid item xs={3}>
        <Box display={'flex'} ml={'30px'} flexDirection={'column'} justifyContent={'start'} alignItems={'start'}>
          <Typography level="h2" fontSize="lg" sx={{ mb: 0.5, }}>
            Map
          </Typography>
          <MapFilter handleGetCity={handleGetCity} newVechiles={newVechiles} setNewVechiles={setNewVechiles} />
        </Box>
      </Grid>
      <Grid container spacing={3} item xs={9}>
        {/* Average */}
        <Grid container spacing={2} item xs={4}>
          <Grid item xs={3}>

            <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
              Showing:
            </Typography>
          </Grid>
          <Grid item xs={3}>
            <Tooltip title={selectedCity.join(',')}>
              <Typography variant="body2" color="grey.main">
                City:<Typography color={'grey3.main'} component={'span'}>{' '}{selectedCity?.length}{' '}{'|'}</Typography>
              </Typography>
            </Tooltip>

          </Grid>
          <Grid item xs={3}>
            <Tooltip title={selectedZone.join(',')}>

              <Typography variant="body2" color="grey.main">
                Zones:<Typography color={'grey3.main'} component={'span'}>{' '}{selectedZone?.length}{' '}{'|'}</Typography>
              </Typography>
            </Tooltip>
          </Grid>
          <Grid item xs={3}>
            <Tooltip title={selectedVechile.join(',')}>

              <Typography variant="body2" color="grey.main">
                Vehicles:<Typography color={'grey3.main'} component={'span'}>{' '}{selectedVechile?.length}{' '}{'|'}</Typography>
              </Typography>
            </Tooltip>
          </Grid>
        </Grid>
        <Grid item xs={4}>
          {selectedDate?.dateFrom && selectedDate?.dateTo && (
            <Typography variant="body2" color="text.secondary">
              Date: {moment(selectedDate?.dateFrom).format('D MMM YYYY')} -{' '}
              {moment(selectedDate?.dateTo).format('D MMM YYYY')}
            </Typography>
          )}
        </Grid>
        <Grid item xs={4}>
          <Typography variant="body2" color="text.secondary">
            Measure:{' '}
            {selectedMeasures &&
              selectedMeasures
                .map((el) =>
                  el.includes('Position')
                    ? 'Position'
                    : el.includes('Capacity')
                      ? 'Capacity'
                      : el.includes('Color')
                        ? 'Color'
                        : 'Size'
                )
                .join(', ')}
          </Typography>
        </Grid>


      </Grid>



    </Grid>
  )
}

export default Header
const StyledTab = styled(Tab, {
  shouldForwardProp: (prop) => prop !== 'isFavorite'
})(({ theme, }) => ({
  color: '#181c3270',
  padding: '12px 8px',
  "&.Mui-selected": {
    color: theme.palette.text.primary
  }
}));

export const MapFilter = ({ showPolygon, setShowPolygon, map, setZoom, handleGetCity, newVechiles, setNewVechiles }) => {
  const dispatch = useDispatch()
  const { cityData, selectedCity, zones, locations, locationsData, zonesData, vechiles } = useSelector((state) => state.filterReducer);



  const [open, setOpen] = useState(null);
  const [selectedStateCity, setStateSelectedCity] = useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = useState([]);
  const [personName, setPersonName] = useState([]);
  const [mapSearch, setMapSearch] = useState('')

  useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity)
    } else {
      setStateSelectedCity(selectedStateCity)

    }
  }, [selectedCity])


  const handleClick = (event) => {
    setOpen(true);
  };

  const handleChange = (value, city = false) => {

    if (!city) {
      setSelectedStateVechile(
        value
      );
    } else {
      setStateSelectedCity(
        value
      )
    }

  }

  const handleCloseFilter = () => {
    setOpen(null)
  }



  const [value, setValue] = useState(1);

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };

  const [anchorEl, setAnchorEl] = useState(null);
  const [mapSearchType, setMapSearchType] = useState('All');


  const handleClickSetting = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };

  const openSetting = Boolean(anchorEl);
  const id = openSetting ? 'simple-popper' : undefined;

  const searchSetting = [{ name: 'All', selected: true }, { name: 'City', selected: false }, { name: 'Address', selected: false }, { name: 'Zone', selected: false }, { name: 'Location', selected: false }, { name: 'Vehicle', selected: false }, { name: 'Container', selected: false }]

  const [checked, setChecked] = useState(false);

  const handleChangeCollapse = () => {
    setChecked((prev) => !prev);
  }

  const [allList, setAllList] = useState([])

  useEffect(() => {
    setAllList([
      ...cityData?.map(el => {
        return {
          name: el?.name, type: 'city',
          lat: el?.city_coordinates?.lat,
          lng: el?.city_coordinates?.lon
        }
      }),
      ...vechiles?.map(el => { return { ...el, type: 'vehicle' } })
      ,
      ...zonesData?.map(el => {
        return {
          name: el?.name, type: 'zones',
          lat: el?.city_coordinates?.lat,
          lng: el?.city_coordinates?.lon
        }
      }), ...locationsData?.map(el => {
        return {
          name: el?.address, type: 'location',
          lat: el?.latitude,
          lng: el?.longitude
        }
      })])
  }, [cityData, vechiles, zonesData, locationsData])



  const [filteredList, setFilteredList] = useState([])
  const [groubByData, setGroubByData] = useState([])


  useEffect(() => {
    if (mapSearch && allList) {
      const data = allList?.filter(el =>
        mapSearchType === 'All' ? el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
          : mapSearchType.toLowerCase() === el?.type?.toLowerCase() && el?.name?.toLowerCase().includes(mapSearch?.toLowerCase())
      )
      setFilteredList(data)
      setGroubByData(groupBy(filteredList, 'type'))

    }
  }, [mapSearch, allList])


  const handlelistClick = (data) => {
    if (data?.type === 'city' || data?.type === 'location') {
      handleGetCity(data)
    }
    if (data?.type === 'vehicle') {
      dispatch(setAllFilter({
        selectedVechile: [data?.name]
      }))
      dispatch(filterStart())
    }
  }

  useEffect(() => {
    console.log("filteredList", filteredList)
    if (!!filteredList.length) {
      const latLngValue = filteredList.filter(el => el?.lat && el?.lng) ?? []
      console.log("latLngValue", latLngValue)

      handleGetCity(latLngValue)
    } else {
      handleGetCity()
    }
  }, [filteredList])

  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>
      <Box width={'34px'} height={'34px'} borderRadius={'6.14px'} bgcolor={'grey2.main'}>
        <Box display={'flex'} gap={'5px'} alignItems={'center'}>
          <IconButton disableRipple onClick={handleClick}>
            <img src={mapFilterSvg} alt={'map'} />

          </IconButton>
          <Typography onClick={handleClick} whiteSpace={'pre'} variant="body2" color="grey.main">
            Filter Map
          </Typography>

        </Box>
        <Drawer
          anchor={'right'}
          open={open}
          onClose={() => handleCloseFilter()}
          onOpen={() => handleClick()}

          ModalProps={{
            slots: { backdrop: "div" },
            slotProps: {
              root: { //override the fixed position + the size of backdrop
                style: {
                  position: "absolute",
                  top: "unset",
                  bottom: "unset",
                  left: "unset",
                  right: "unset",
                },
              },
            },
          }}

        >
          <Box width={'464px'} p={2}>
            <Box display={'flex'} alignItems={'center'} justifyContent={'space-between'}>

              <Typography >Filter map</Typography>
              <IconButton onClick={handleCloseFilter}>
                <Close fontSize='small' sx={{ fill: '#000' }} />
              </IconButton>
            </Box>
            <Divider />
            <Box>

              {<Collapse in={value !== 0}>

                <Tabs
                  indicatorColor='white'
                  value={value} onChange={handleChangeTab} aria-label="basic tabs example">
                  <StyledTab disableRipple label={<Box display={'flex'} gap={'2px'} alignItem={'center'}>
                    <Search fontSize='small' sx={{ fill: '#000' }} />

                    <Typography textTransform={'capitalize'} fontSize={'13px'}>Search Map</Typography>
                  </Box>} />
                  <StyledTab label={
                    <Typography textTransform={'capitalize'} fontSize={'13px'}>Map Elements</Typography>

                  } />
                  <StyledTab label={
                    <Typography textTransform={'capitalize'} fontSize={'13px'}>Vehicle Route </Typography>

                  } />
                  <StyledTab label={
                    <Typography textTransform={'capitalize'} fontSize={'13px'}>Container Route </Typography>

                  } />
                </Tabs>
              </Collapse>
              }
              <Divider />
              {value === 0 &&
                <Box>
                  <Box display={'flex'} alignItems={'center'}>
                    <TextField
                      id="input-with-icon-textfield"
                      label=""
                      value={mapSearch}
                      onChange={(e) => setMapSearch(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search fontSize='small' sx={{ fill: '#000' }} />
                          </InputAdornment>
                        ),
                        disableUnderline: true
                      }}
                      fullWidth
                      variant="standard"
                    />
                    <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
                      <IconButton onClick={handleClickSetting}>
                        <Settings fontSize='small' sx={{ fill: '#000' }} />
                        <Popper style={{ zIndex: 9999 }} id={id} open={openSetting} anchorEl={anchorEl}>
                          <Card >
                            <CardContent>
                              <Box display={'flex'} gap={'20px'} flexDirection={'column'} >
                                {searchSetting?.map(option => (
                                  <Box display={'flex'} gap={'30px'} sx={{ cursor: 'pointer' }} justifyContent={'space-between'}
                                    onClick={() => {
                                      setMapSearchType(option?.name)
                                    }}
                                  >
                                    <Typography color={mapSearchType?.toLowerCase() === option?.name?.toLowerCase() ? 'success.main' : 'grey4.main'}>{option?.name}</Typography>
                                    {mapSearchType?.toLowerCase() === option?.name?.toLowerCase() && <Check color={'success'} />}
                                  </Box>
                                ))}


                              </Box>
                            </CardContent>
                          </Card>
                        </Popper>
                      </IconButton>
                    </ClickAwayListener>

                    <IconButton onClick={() => handleChangeTab(null, 1)}>
                      <Close fontSize='small' sx={{ fill: '#000' }} />
                    </IconButton>

                  </Box>
                  <Divider />
                  <Box display={'flex'} gap={'5px'} alignItems={'center'}>
                    <Typography sx={{ fontSize: '13px' }} color={'grey5.main'}>
                      {filteredList?.length}  Results
                    </Typography>
                    <Box width={'4px'} borderRadius={'50%'} height={'4px'} bgcolor={'grey5.main'}></Box>

                    {groubByData && Object.keys(groubByData)?.filter(el => {
                      if (mapSearchType?.toLowerCase() === 'all') {
                        return el
                      }
                      return mapSearchType?.toLowerCase() === el.toLowerCase()
                    })?.map(key => (
                      <Typography sx={{ fontSize: '13px' }} textTransform="capitalize" color={'grey5.main'}>
                        {key} &gt; {groubByData[key]?.length} item .
                      </Typography>
                    ))}

                  </Box>
                  <Box maxHeight={'82vh'} sx={{ overflowX: 'auto' }} >
                    {filteredList && filteredList.map(data => (
                      <Box sx={{ cursor: 'pointer' }} onClick={() => handlelistClick(data)} p={'10px'} display={'flex'} alignItems={'center'} gap={'20px'}>

                        <Box display={'flex'} gap={'14px'} alignItems={'center'}>
                          <RoomIcon sx={{ color: 'grey1.main' }} />
                          <Typography>{data?.name}</Typography>
                        </Box>
                        <KeyboardArrowRight />
                      </Box>
                    ))}


                  </Box>
                </Box>
              }

              <TabPanel value={value} index={1}>
                <VehicleList newVechiles={newVechiles} setNewVechiles={setNewVechiles} />
              </TabPanel>
              <TabPanel value={value} index={2}>
                <VehicleRoute newVechiles={newVechiles} />
              </TabPanel>
              <TabPanel value={value} index={3}>
                <ContainerRoute />
              </TabPanel>
              {/* <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
                <FormLabel>
                  <Typography paddingBottom={'6px'} fontSize={'14px'}>
                    {'Select Cities Polygons'}
                  </Typography>
                </FormLabel>
                <Autocomplete
                  multiple
                  fullWidth
                  options={destinations}
                  autoHighlight
                  getOptionLabel={(option) => option}
                  value={selectedStateCity}
                  onChange={(e, value) => {
                    handleChange(value, true)
                  }}
                  sx={{ background: '#F5F8FA', boxShadow: 'none', '.MuiOutlinedInput-notchedOutline': { border: 0 } }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      inputProps={{
                        ...params.inputProps,
                        placeholder: "Cities Polygons"

                      }}
                    />
                  )}
                />

              </FormControl> */}
            </Box>


          </Box>
          {/* <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
            <Box sx={{ flexGrow: 1 }} />
            <Button
              variant="text"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: 'auto' }}
              onClick={handleResetFilter}
            >
              Reset
            </Button>
            <Button
              variant="contained"
              size="sm"
              color="primary"
              aria-label="Explore Bahamas Islands"
              sx={{ ml: 'auto', fontWeight: 600 }}
              onClick={handleSave}
            >
              Apply
            </Button>
          </Box> */}

        </Drawer>
      </Box >
    </ClickAwayListener >
  )
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: '4px' }}>
          {children}
        </Box>
      )}
    </div>
  );
}