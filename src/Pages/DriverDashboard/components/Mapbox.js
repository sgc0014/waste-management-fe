import ImageIcon from '@mui/icons-material/Image';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import moment from 'moment';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Autocomplete,
  ClickAwayListener, Divider, FormControl, FormLabel, Grid, TextField
} from '@mui/material';
import {
  GoogleMap,
  InfoWindow,
  Marker, useJsApiLoader
} from '@react-google-maps/api';

import _, { isEmpty } from 'lodash';
import mapFilterSvg from '../../../assets/images/mapFilter.svg';
import axios1 from '../../../axiosConfig1';
import { fetchMarker, filterStart, setAllFilter } from '../../../Redux/Action/filterAction';
import CalendarSvg from '../../../assets/images/cal.svg'
import BellSvg from '../../../assets/images/bell.svg'
import MessageSvg from '../../../assets/images/message.svg'

// import Test from '../../../assets/images/Marker.png';
import { IconButton, Popper } from '@mui/material';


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
const containerStyle = {
  width: '100%',
  height: 'calc(95vh - 95px)'
};

const StyledTypo1 = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  color: '#3F4254',
  fontSize: '13px',
  lineHeight: '20.96px'

}));
const StyledDivider = styled((props) => {
  const { ...other } = props;
  return <Divider {...other} />;
})(({ theme }) => ({
  width: '100%',
  borderColor: '#c6c8cb'
}));
const StyledBox = styled((props) => {
  const { ...other } = props;
  return <Box {...other} />;
})(({ theme }) => ({
  width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
}));


export default function MapBox() {
  const dispatch = useDispatch();


  const [zoom, setZoom] = React.useState(6);
  const [center, setCenter] = React.useState({
    lat: 32.0879994,
    lng: 34.7622266
  });
  const [allMarkers, setAllMarkers] = React.useState([]);
  const [selectedMarker, setSelectedMarker] = React.useState(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyD41J5aqoRdhjqHy40gGuf_Yi6c2ducdyU'
  });

  const [map, setMap] = React.useState(null);

  const onLoad = (map) => {


    setMap(map);
  };

  React.useEffect(() => {
    if (isLoaded && map !== null) {


    }
  }, [isLoaded, map,]);

  const onUnmount = (map) => {
    setMap(null);
  };
  function handleZoomChanged(e) {
    setZoom(this.getZoom());
  }

  return (
    <Box>


      <Grid
        container
        spacing={2}
        sx={{
          padding: '1rem 0'
        }}
      >
        {/* Average */}
        <Grid container item xs={4} >
          <Grid item xs={12}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>

              <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
                Showing:
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Haifa    |     Zone 1      |    Vehicle 1
              </Typography>
            </Box>
          </Grid>

        </Grid>
        <Grid container item spacing={2} xs={8} >
          <Grid item xs={4}>
            <Box display={'flex'} alignItems={'center'} gap={'10px'}>

              <Box display={'flex'} alignItems={'center'} gap={'10px'}>

                <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
                  Status:
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  On Break
                </Typography>

              </Box>
              <Button variant={'contained'} color={'info'}>Resume</Button>
            </Box>
          </Grid>
          <Grid item xs={8}>
            <Box display={'flex'} gap={'20px'} alignItems={'center'}>

              <Box p={'5px 9px'} borderRadius={'6px'} sx={{ background: '#fff' }} display={'inline-flex'} gap={'15px'} alignItems={'center'}>
                <img src={CalendarSvg} alt={'calendar'} />
                <Typography variant="body2" color="text.secondary">
                  Sunday 15 Aug 2022 - 09:56 p.m
                </Typography>


              </Box>
              <Box p={'5px 9px'} borderRadius={'6px'} sx={{ background: '#fff' }} alignItems={'center'}>
                <img src={MessageSvg} alt={'message'} />
              </Box>
              <Box p={'5px 9px'} borderRadius={'6px'} sx={{ background: '#fff' }} alignItems={'center'}>
                <img src={BellSvg} alt={'bell'} />

              </Box>
            </Box>

          </Grid>
        </Grid>


      </Grid>
      <Card>
        <Grid
          container
          spacing={2}
          sx={{
            padding: '1rem 0'
          }}
        >
          {/* Average */}
          <Grid item xs={2} md={2}>
            <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
              Map
            </Typography>
          </Grid>
          {/* Total Vehicle */}
          <Grid item xs={2} md={2}>
            <Typography variant="body2" color="text.secondary">
              Collected:
            </Typography>
          </Grid>
          {/* Vehicle Performance */}
          <Grid item xs={2} md={2}>
            <Typography variant="body2" color="text.secondary">

            </Typography>
          </Grid>
          <Grid item xs={2} md={2}>
            <Typography variant="body2" color="text.secondary">
              On Route:

            </Typography>
          </Grid>
          <Grid item xs={2} md={2}>

            <Typography variant="body2" color="text.secondary">

            </Typography>
          </Grid>
          <Grid item xs={2} md={1}>
            <Typography variant="body2" color="text.secondary">
              Missed:
            </Typography>
          </Grid>
          <Grid item xs={2} md={1}>
            {/* <MapFilter showPolygon={showPolygon} setShowPolygon={setShowPolygon} map={map} setZoom={setZoom} /> */}

          </Grid>
        </Grid>

        {isLoaded ? (
          <Box position={'relative'} >

            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={zoom}
              onLoad={onLoad}
              onUnmount={onUnmount}
              onZoomChanged={handleZoomChanged}
            >
              <Box width={'172px'} position={'absolute'} right={6} top={8}>
                <Card>

                  <Box p={'11px'} alignItems={'flex-start'} display={'flex'} flexDirection={'column'}>
                    <Box width={'100%'} pb={'10px'}>

                      <Typography textAlign={'start'}>Workplan A</Typography>
                      <StyledDivider />

                    </Box>

                    <StyledBox >
                      <StyledTypo1><StyledTypo1 component={'span'} fontWeight={700} >0</StyledTypo1> /5</StyledTypo1>
                      <Typography fontSize={'small'} color="grey">Completed</Typography>

                      <StyledDivider />
                    </StyledBox>

                    <StyledBox >
                      <StyledTypo1 fontWeight={700} >0</StyledTypo1>
                      <Typography fontSize={'small'} color="grey">Missed</Typography>

                      <StyledDivider />
                    </StyledBox>

                    <StyledBox >
                      <StyledTypo1 fontWeight={700} >0</StyledTypo1>
                      <Typography fontSize={'small'} color="grey">Running Late</Typography>

                      <StyledDivider />
                    </StyledBox>

                    <StyledBox >
                      <StyledTypo1 fontWeight={700} >0h</StyledTypo1>
                      <Typography fontSize={'small'} color="grey">Time Worked</Typography>

                      <StyledDivider />
                    </StyledBox>

                    <StyledBox >
                      <StyledTypo1 fontWeight={700} >0km</StyledTypo1>
                      <Typography fontSize={'small'} color="grey">Total Distance</Typography>

                    </StyledBox>
                  </Box>
                </Card >
              </Box>

            </GoogleMap>
          </Box>

        ) : (
          <Box sx={{ height: 400 }}></Box>
        )}
      </Card>
    </Box >

  );
}

export const MapFilter = ({ showPolygon, setShowPolygon, map, setZoom }) => {
  const dispatch = useDispatch()
  const { vechiles: options, destinations, cityData, selectedCity } = useSelector((state) => state.filterReducer);



  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedStateCity, setStateSelectedCity] = React.useState([]);
  const [selectedStateVechile, setSelectedStateVechile] = React.useState([]);
  const [personName, setPersonName] = React.useState([]);

  React.useEffect(() => {
    if (selectedCity) {
      setStateSelectedCity(selectedCity)
    } else {
      setStateSelectedCity(selectedStateCity)

    }
  }, [selectedCity])


  const handleClick = (event) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : undefined;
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

  const handleCloseFilter = (event,) => {
    if (event.target.localName === 'body') {
      return;
    }
    setAnchorEl(null)
  }

  const handleResetFilter = () => {
    setStateSelectedCity([])
    setSelectedStateVechile([])
    setAnchorEl(null)
    dispatch(setAllFilter({
      selectedCity: []
    }));
    dispatch(filterStart())
  };
  const handleSave = () => {
    // filterState?.destinations
    if (!!selectedStateCity.length) {
      const filteredCity =
        !!selectedStateCity.length && cityData.length
          ? _.filter(cityData, (el) =>
            selectedStateCity.includes(el?.name)
          )
          : [];
      const cityPolygon = !!filteredCity.length
        ? filteredCity.map((data) => data?.city_coordinates)
        : [];

      // const cityLatLng = !!filteredCity.length
      //   ? filteredCity.map((data) => { return { lat: data?.lat, lng: data?.lng } })
      //   : [];

      dispatch(setAllFilter({
        selectedCity: selectedStateCity
      }));
      dispatch(filterStart())

    } else {
      setShowPolygon(false)
      dispatch(setAllFilter({
        selectedCity: []
      }));
      dispatch(filterStart())

    }
    setAnchorEl(null)

  };
  return (
    <ClickAwayListener onClickAway={handleCloseFilter}>

      <Box margin={'0 8px 0px auto'} width={'34px'} id={id} height={'34px'} borderRadius={'6.14px'} bgcolor={'grey2.main'}>
        <IconButton disableRipple onClick={handleClick}>
          <img src={mapFilterSvg} alt={'map'} />
        </IconButton>
        <Popper id={id} open={open} anchorEl={anchorEl}>
          <Card>
            <CardContent>

              <Box >
                <Typography sx={{ p: 2 }}>Filter Options</Typography>
                <Divider sx={{ width: '100%' }} />

                <FormControl sx={{ m: 1, width: 300, mt: 3 }}>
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

                </FormControl>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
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
              </Box>
            </CardContent>

          </Card>

        </Popper>
      </Box>
    </ClickAwayListener>
  )
}
