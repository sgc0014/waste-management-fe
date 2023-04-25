import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { default as Close, default as CloseIcon } from '@mui/icons-material/Close';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import DoneIcon from '@mui/icons-material/Done';
import FmdGoodIcon from '@mui/icons-material/FmdGood';
import SearchIcon from '@mui/icons-material/Search';
import {
  Button,
  Grid,
  IconButton,
  InputAdornment,
  Typography as MuiTypography,
  TextField,
  styled
} from '@mui/material';
import { Box } from '@mui/system';
import { isEmpty } from 'lodash';
import moment from 'moment';
import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { favoriteDashboardDelete, onSelectFavorite, resetFilterAndFilter, setAllFilter, setFilterTabValue } from '../../../../../../../Redux/Action/filterAction';
import darkWork from '../../../../../../../assets/images/work.svg';
import successWork from '../../../../../../../assets/images/activeWork.svg';
import sucessBar from '../../../../../../../assets/images/sucessBar.svg';
import { onSelectWorkplan, resetWorkplanFilter, setWorkplanAllFilter, workplanDashboardDelete } from '../../../../../../../Redux/Action/workplanAction';
import Preview from './previewWorkplan';
import EditWorkplan from './editWorkplan';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};

const Typography = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open, expand }) => ({
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: '22.5px'
}));

const Typography3 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '36px'
}));
const Typography5 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '11px',
  fontWeight: 400,
  lineHeight: '21.45px',
  color: active ? theme.palette.success.main : '#B5B5C3'
}));

const Typography4 = styled(MuiTypography, {
  shouldForwardProp: (prop) => prop !== 'active'
})(({ theme, active }) => ({
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: '18.75px'
}));
function DestinationFilter({
  setSelectedCity,
  setSelectedZone,
  setSelectedVechile,
  setSelectedLocation,
  toggleExpand
}) {
  const dispatch = useDispatch()

  const [searchCity, setSearchCity] = useState('');
  const [searchZone, setSearchZone] = useState('');
  const [searchVechile, setSearchVechile] = useState('');

  const { destinations, zones, locations, workplanList, selectedCity, selectedZone, selectedLocation, selectedWorkplan, editWorkplan } = useSelector(
    (state) => state.workplanReducer
  );

  const handleSelectAll = (name, value) => {
    if (name.toLowerCase().includes('city')) {
      setSelectedCity(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchCity.toLowerCase())
        )
      );
    } else if (name.toLowerCase().includes('zone')) {
      setSelectedZone(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchZone.toLowerCase())
        )
      );
    } else {

      setSelectedLocation(
        value?.filter((el) =>
          el?.toLowerCase().includes(searchVechile.toLowerCase())
        )
      );
    }
  };

  const [favoriteMode, setFavoriteMode] = useState(false);

  useEffect(() => {
    if (!isEmpty(workplanList)) {
      setFavoriteMode(true)
    }
  }, [workplanList])

  return (
    <Grid container spacing={1}>
      {editWorkplan ?
        (
          <Fragment>
            <EditWorkplan />
          </Fragment>
        )

        : favoriteMode ? (
          <Fragment>
            <Grid
              item
              xs={6}
              sx={{
                borderRight: '1px solid #EBEBEB',
                paddingRight: '15px'
              }}
            >
              <FavoriteSection />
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
              {selectedWorkplan ?
                <Preview toggleExpand={toggleExpand} />
                :
                <>
                  <CitySection
                    selectedCity={selectedCity}
                    destinations={destinations}
                    searchCity={searchCity}
                    setSearchCity={setSearchCity}
                    handleSelectAll={handleSelectAll}
                    setSelectedCity={setSelectedCity}
                    dispatch={dispatch}
                  />
                  <Box pt={'22px'} textAlign={'end'}>
                    <Button
                      onClick={() => {
                        setFavoriteMode(!favoriteMode);
                      }}
                      endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}
                    >
                      <Typography5 sx={{ color: '#717171' }}>
                        Select City, Zone, Location
                      </Typography5>
                    </Button>
                  </Box>
                </>
              }
            </Grid>
          </Fragment>
        ) :

          (
            <Fragment>
              <Grid
                item
                xs={4}
                sx={{
                  borderRight: '1px solid #EBEBEB',
                  paddingRight: '15px'
                }}
              >
                <CitySection
                  selectedCity={selectedCity}
                  destinations={destinations}
                  searchCity={searchCity}
                  setSearchCity={setSearchCity}
                  handleSelectAll={handleSelectAll}
                  setSelectedCity={setSelectedCity}
                  dispatch={dispatch}
                />
              </Grid>
              <Grid
                item
                xs={4}
                sx={{
                  borderRight: '1px solid #EBEBEB',
                  paddingRight: '15px'
                }}
              >
                <ZoneSection
                  selectedZone={selectedZone}
                  zones={zones}
                  searchZone={searchZone}
                  setSelectedZone={setSelectedZone}
                  handleSelectAll={handleSelectAll}
                  setSearchZone={setSearchZone}
                  dispatch={dispatch}
                />
              </Grid>
              <Grid item xs={4} sx={{ paddingRight: '15px' }}>
                <VehicleSection
                  selectedLocation={selectedLocation}
                  locations={locations}
                  searchVechile={searchVechile}
                  setSelectedVechile={setSelectedLocation}
                  handleSelectAll={handleSelectAll}
                  setSearchVechile={setSearchVechile}
                  dispatch={dispatch}
                />
                <Box pt={'26px'} textAlign={'end'}>
                  <Button
                    onClick={() => {
                      setFavoriteMode(!favoriteMode);
                    }}
                    endIcon={<ArrowForwardIosIcon sx={{ fill: '#000' }} />}
                  >
                    <Typography5 sx={{ color: '#717171' }}>
                      Favorite list
                    </Typography5>
                  </Button>
                </Box>
              </Grid>
            </Fragment>
          )}
    </Grid>
  );
}
const FavoriteSection = () => {
  const dispatch = useDispatch()
  const router = useLocation()
  const [personName, setPersonName] = React.useState([]);
  const { workplanList, selectedWorkplan } = useSelector((state) => state.workplanReducer)

  const handleChange = (event) => {
    const {
      target: { value }
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value
    );
  };


  const filteredFavoriteList = workplanList


  const handleDelete = (favorite) => {
    dispatch(workplanDashboardDelete(favorite?._id))
  }
  const selectFavorite = (favorite) => {
    if (selectedWorkplan && selectedWorkplan?._id === favorite?._id) {

      dispatch(onSelectWorkplan(null))

      dispatch(setWorkplanAllFilter({
        showWorkplanRoute: false,
        editWorkplan: null

      }))
      dispatch(resetWorkplanFilter())
    } else {
      dispatch(setWorkplanAllFilter({
        showWorkplanRoute: true,
        editWorkplan: null

      }))
      dispatch(onSelectWorkplan(favorite?._id, router))

    }
  }
  const checkIfSelected = (favorite) => {
    return favorite?._id === selectedWorkplan?._id
  }

  useEffect(() => {
    if (selectedWorkplan) {
      dispatch(setWorkplanAllFilter({
        selectedCity: (selectedWorkplan?.city_list ? selectedWorkplan?.city_list.split(',') : []) ?? [],
        selectedZone: (selectedWorkplan?.zone_list
          ? selectedWorkplan?.zone_list
            .split(',') : []) ?? [],
        selectedLocation: (selectedWorkplan?.location_list ? selectedWorkplan?.location_list.split(',') : []) ?? [],
        selectedContainers: (selectedWorkplan?.container_id ? selectedWorkplan?.container_id.split(',') : []) ?? [],
        selectedVehicle: (selectedWorkplan?.selectedVehicle ? selectedWorkplan?.selectedVehicle.split(',') : []) ?? [],
        "start_date": selectedWorkplan?.start_date ?? moment().format('YYYY-MM-DD'),
        "start_time": {
          hours: selectedWorkplan.start_time?.split(':')[0] ?? '12',
          minutes: selectedWorkplan.start_time?.split(':')[1] ?? '00',
          type: selectedWorkplan.start_time_type ?? 'am',

        },
        "repeat": selectedWorkplan?.repeat ?? 'daily',
        "period": selectedWorkplan?.period ?? 3,
        "day_week_month": selectedWorkplan?.day_week_month ?? ['Sunday'],
        "containers_quote": (selectedWorkplan?.containers_quote ? Number(selectedWorkplan?.containers_quote) : 0) ?? 0,
        "name": selectedWorkplan?.name ?? 'Workplan ' + workplanList.length,
        "type": selectedWorkplan?.type ?? "container",
        "lifts_quote": (selectedWorkplan?.lifts_quote ? Number(selectedWorkplan?.lifts_quote) : 0) ?? 0,
        "bins_quote": (selectedWorkplan?.bins_quote ? Number(selectedWorkplan?.bins_quote) : 0) ?? 0,
        "disposal_city": (selectedWorkplan?.disposal_city ? selectedWorkplan?.disposal_city.split(',') : []) ?? [],
        "disposal_vehicle": (selectedWorkplan?.disposal_vehicle ? selectedWorkplan?.disposal_vehicle.split(',') : []) ?? [],
        "disposal_zone": (selectedWorkplan?.disposal_zone
          ? selectedWorkplan?.disposal_zone
            .split(',') : []) ?? [],
        "driver": selectedWorkplan?.driver ?? null,
        custom_full_alarm: (selectedWorkplan?.custom_full_alarm && selectedWorkplan?.custom_full_alarm) ? Number(selectedWorkplan?.custom_full_alarm) : null,
        "container_alarm": (selectedWorkplan?.container_alarm ? selectedWorkplan?.container_alarm.split(',').map(el => {
          //" 'test' " ==> 'test'
          return el.replace(/^'|'$/g, "");
        }) : ['FULL_ALARM']) ?? "Offline"

      }))
    }
  }, [selectedWorkplan])

  return (
    <Fragment>
      <FavoriteHeader workplanList={filteredFavoriteList} />
      <Box
        display="flex"
        flexDirection={'column'}
        gap={'24px'}
        sx={{
          height: '348px',
          overflow: 'auto'
        }}
      >
        {console.log('filteredFavoriteList', filteredFavoriteList)}
        {filteredFavoriteList && filteredFavoriteList.map(favorite => (
          <Box
            display="flex"
            alignItems={'center'}
            justifyContent={'space-between'}
            key={favorite?.id}
          >
            <Box display="flex" alignItems={'center'} gap={'12px'}>
              <Box
                display="flex"
                justifyContent={'center'}
                alignItems="center"
                width="48px"
                borderRadius={'12px'}
                height="48px"
                bgcolor="#F8F8F8"
                sx={{
                  border: '1px solid',
                  borderColor: checkIfSelected(favorite) ? 'success.main' : 'grey.main',
                  cursor: 'pointer'
                }}
                onClick={() => selectFavorite(favorite)}
              >

                <img
                  src={checkIfSelected(favorite) ? successWork : darkWork}
                  sx={{
                    color: checkIfSelected(favorite) ? 'success.main' : 'black',
                    width: '90px',
                    height: '40px'
                  }}
                  alt="favImg"
                />
              </Box>
              <Box display={'flex'} flexDirection={'column'}>
                <Box display={'flex'} alignItems={'center'} gap='4px'>
                  <Box
                    onClick={() => selectFavorite(favorite)}
                    sx={{ cursor: 'pointer' }}
                  >

                    <Typography4 color={checkIfSelected(favorite) ? 'success.main' : 'black'}>{favorite?.name ?? 'Workplan'} </Typography4>
                  </Box>
                  <IconButton disableRipple sx={{ padding: 0 }} onClick={() => handleDelete(favorite)}>
                    <Close fontSize='small' sx={{ fill: 'black', width: '14px', height: '14px', position: 'relative', bottom: '4px' }} />
                  </IconButton>
                </Box>
                <Typography4
                  sx={{ fontSize: '12px', fontWeight: '500' }}
                  color={'grey1.main'}
                >
                  Vehicle 134 . Last Update 45mins
                </Typography4>
              </Box>
            </Box>
            {/* <FormControl sx={{ m: 1, width: 300 }}>
                  <Select
                    labelId="demo-multiple-checkbox-label"
                    id="demo-multiple-checkbox"
                    multiple
                    value={personName}
                    onChange={handleChange}
                    input={<OutlinedInput label="Tag" />}
                    renderValue={(selected) => selected.join(', ')}
                    MenuProps={MenuProps}
                  >
                    {names.map((name) => (
                      <MenuItem key={name} value={name}>
                        <Checkbox checked={personName.indexOf(name) > -1} />
                        <ListItemText primary={name} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl> */}
          </Box>
        ))}

      </Box>
    </Fragment >
  );
};

const FavoriteHeader = ({ workplanList }) => {


  return (
    <Box
      display={'flex'}
      alignItems="center"
      width={'100%'}
      pb={'20px'}
      gap={'21px'}
    >
      <Typography3>My List {workplanList && !!workplanList.length ? `(${workplanList.length})` : ''}</Typography3>

    </Box>
  );
};
const CitySection = ({
  selectedCity,
  destinations,
  searchCity,
  setSearchCity,
  handleSelectAll,
  setSelectedCity,
  dispatch
}) => {
  return (
    <Fragment>
      <DestinationHeader
        selected={selectedCity}
        options={destinations}
        value={searchCity}
        setValue={setSearchCity}
        header={'Select city'}
        buttonText={'Select All'}
        handleSelectAll={handleSelectAll}
      />
      <Grid
        sx={{
          paddingTop: '20px',
          height: '286px',
          overflow: 'auto'
        }}
        container
        spacing={1}
      >
        {destinations
          ?.filter((el) => el?.toLowerCase().includes(searchCity.toLowerCase()))
          .map((item) => (
            <Grid key={item} item xs={4} sx={{ cursor: 'pointer' }}>
              <Box
                display="flex"
                justifyContent={'center'}
                alignItems="center"
                width="104px"
                borderRadius={'12px'}
                height="104px"
                bgcolor="#F8F8F8"
                position="relative"
                margin={'0 auto'}
                sx={{
                  border: selectedCity.includes(item) ? '1px solid ' : 'none',
                  borderColor: selectedCity.includes(item)
                    ? 'success.main'
                    : 'none'
                }}
                onClick={() => {
                  console.log('selectedCity', selectedCity, selectedCity.includes(item))
                  if (selectedCity.includes(item)) {
                    dispatch(setWorkplanAllFilter({
                      selectedCity: selectedCity.filter((name) => name !== item)

                    }))

                  } else {
                    dispatch(setWorkplanAllFilter({
                      selectedCity: [...selectedCity, item]

                    }))

                  }
                }}
              >
                <Typography3
                  color={
                    selectedCity?.includes(item) ? 'success.main' : 'black'
                  }
                  variant="body1"
                >
                  {item.slice(0, 2).toUpperCase()}
                </Typography3>
                {selectedCity?.includes(item) && (
                  <CheckCircleIcon
                    sx={{
                      color: 'success.main',
                      position: 'absolute',
                      bottom: '6px',
                      right: '4px'
                    }}
                  />
                )}
                {selectedCity?.includes(item) && (
                  <IconButton
                    sx={{
                      position: 'absolute',
                      top: '2px',
                      right: '2px',
                      bgcolor: '#E6E6E6'
                    }}
                  >
                    <CloseIcon
                      sx={{
                        color: 'text.primary',
                        fontSize: '12px'
                      }}
                    />
                  </IconButton>
                )}
              </Box>
              <Typography
                color={selectedCity?.includes(item) ? 'success.main' : 'black'}
                sx={{ fontSize: '12px', maxWidth: '97px', margin: '0 auto' }}
              >
                {item}
              </Typography>
            </Grid>
          ))}
      </Grid>

    </Fragment>
  );
};
const ZoneSection = ({
  selectedZone,
  zones,
  searchZone,
  setSelectedZone,
  handleSelectAll,
  setSearchZone,
  dispatch
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchZone}
        setValue={setSearchZone}
        flexDirection={'column'}
        header={'Select Zone'}
        buttonText={'Select All'}
        handleSelectAll={handleSelectAll}
        selected={selectedZone}
        options={zones}
      />
      <Box
        sx={{
          paddingTop: '12px',
          height: '348px',
          overflow: 'auto'
        }}
        display={'flex'}
        flexDirection={'column'}
        gap={'16px'}
      >
        {zones
          ?.filter((el) => el?.toLowerCase().includes(searchZone.toLowerCase()))
          .map((item) => (
            <Box
              sx={{ cursor: 'pointer' }}
              onClick={() => {

                if (selectedZone.includes(item)) {
                  dispatch(setWorkplanAllFilter({
                    selectedZone: selectedZone.filter((name) => name !== item)

                  }))

                } else {
                  dispatch(setWorkplanAllFilter({
                    selectedZone: [...selectedZone, item]

                  }))

                }
              }}

            >
              <Box display="flex" alignItems={'center'} gap={'12px'}>
                <Box
                  display="flex"
                  justifyContent={'center'}
                  alignItems="center"
                  width="48px"
                  borderRadius={'12px'}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedZone?.includes(item) ? '1px solid' : 'none',
                    borderColor: selectedZone?.includes(item)
                      ? 'success.main'
                      : 'none'
                  }}
                >
                  <FmdGoodIcon
                    sx={{
                      color: selectedZone?.includes(item)
                        ? 'success.main'
                        : 'black',
                      width: '12px',
                      height: '15px'
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedZone?.includes(item)
                      ? 'success.main'
                      : 'text.primary.main'
                  }
                >
                  {item}
                </Typography4>
                {selectedZone?.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: 'success.main' }} />
                  </IconButton>
                )}
                {selectedZone?.includes(item) && (
                  <IconButton sx={{ margin: '0 auto' }}>
                    <CloseIcon sx={{ width: '12px', height: '12px' }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box pt={'26px'}>
        <Typography5 sx={{ color: '#717171' }}>
          {selectedZone.length} Zone selected : {selectedZone?.join(',')}
        </Typography5>
      </Box>
    </Fragment>
  );
};

const VehicleSection = ({
  selectedLocation,
  locations,
  searchVechile,
  setSelectedVechile,
  handleSelectAll,
  setSearchVechile,
  dispatch
}) => {
  return (
    <Fragment>
      <DestinationHeader
        value={searchVechile}
        setValue={setSearchVechile}
        flexDirection={'column'}
        header={'Select Location'}
        buttonText={'Select All'}
        handleSelectAll={handleSelectAll}
        selected={selectedLocation}
        options={locations}
      />

      <Box
        sx={{
          paddingTop: '12px',
          height: '348px',
          overflow: 'auto'
        }}
        display={'flex'}
        flexDirection={'column'}
        gap={'16px'}
      >
        {locations
          ?.filter((el) =>
            el?.toLowerCase().includes(searchVechile.toLowerCase())
          )
          .map((item) => (
            <Box
              sx={{ cursor: 'pointer' }}
              onClick={() => {

                if (selectedLocation.includes(item)) {
                  dispatch(setWorkplanAllFilter({
                    selectedLocation: selectedLocation.filter((name) => name !== item)

                  }))

                } else {
                  dispatch(setWorkplanAllFilter({
                    selectedLocation: [...selectedLocation, item]

                  }))

                }
              }}
            >
              <Box display="flex" alignItems={'center'} gap={'12px'}>
                <Box
                  display="flex"
                  justifyContent={'center'}
                  alignItems="center"
                  width="48px"
                  borderRadius={'12px'}
                  height="48px"
                  bgcolor="#F8F8F8"
                  sx={{
                    border: selectedLocation.includes(item)
                      ? '1px solid'
                      : 'none',
                    borderColor: selectedLocation.includes(item)
                      ? 'success.main'
                      : 'none'
                  }}
                >
                  <FlagOutlinedIcon
                    sx={{
                      color: selectedLocation.includes(item)
                        ? 'success.main'
                        : 'black',
                      width: '12px',
                      height: '15px'
                    }}
                  />
                </Box>
                <Typography4
                  color={
                    selectedLocation.includes(item)
                      ? 'success.main'
                      : 'text.primary.main'
                  }
                >
                  {item}
                </Typography4>
                {selectedLocation.includes(item) && (
                  <IconButton>
                    <DoneIcon sx={{ color: 'success.main' }} />
                  </IconButton>
                )}
                {selectedLocation.includes(item) && (
                  <IconButton sx={{ margin: '0 auto' }}>
                    <CloseIcon sx={{ width: '12px', height: '12px' }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
      </Box>
      <Box pt={'26px'}>
        <Typography5 sx={{ color: '#717171' }}>
          {selectedLocation.length} Location selected :{' '}
          {selectedLocation?.join(',')}
        </Typography5>
      </Box>
    </Fragment>
  );
};
const DestinationHeader = ({
  buttonText,
  header,
  flexDirection,
  value,
  setValue,
  handleSelectAll,
  selected,
  options
}) => {
  return (
    <Box
      display={'flex'}
      alignItems="center"
      width={'100%'}
      justifyContent={'space-between'}
      pb={'20px'}
    >
      <Box
        display={'flex'}
        alignItems={'center'}
        flexWrap={'wrap'}
        flexDirection={flexDirection ?? 'row'}
        gap={'2px'}
      >
        <Typography3>{header}</Typography3>
        <Button
          sx={{ padding: 0, marginTop: flexDirection ? '-10px' : '0' }}
          variant="text"
          onClick={() =>
            handleSelectAll(
              header,
              selected.length === options.length ? [] : options
            )
          }
        >
          <Typography5 sx={{ padding: 0 }}>
            {selected.length === options.length ? 'Deselect All' : 'Select All'}
          </Typography5>
        </Button>
      </Box>

      <TextField
        sx={{ maxWidth: '160px' }}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          style: {
            height: '33px'
          }
        }}
        placeholder={header ?? 'Search'}
      />
    </Box>
  );
};

export default DestinationFilter;
