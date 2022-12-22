import * as React from 'react';
import { useSelector } from 'react-redux';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import ImageIcon from '@mui/icons-material/Image';

import moment from 'moment';

import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  Polygon
} from '@react-google-maps/api';

import './custom.css';

const containerStyle = {
  width: '100%',
  height: '400px'
};

const center = {
  lat: 32.0879994,
  lng: 34.7622266
};

const CustomMarker = (props) => {
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);

  const { data, lat, lng, id, selectedMarker, setSelectedMarker } = props;

  const handleMouseOver = (e) => {
    setShowInfoWindow(true);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(false);
  };

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      onClick={() => {
        setSelectedMarker(id);
      }}
    >
      {(showInfoWindow || selectedMarker === id) && (
        <InfoWindow
          visible={showInfoWindow}
          onCloseClick={() => {
            handleMouseExit();
            setSelectedMarker(null);
          }}
          options={{ minWidth: 150, maxWidth: 250 }}
        >
          <table>
            <tr>
              <th>Truck No</th>
              <td>{data.plate_id}</td>
            </tr>
            <tr>
              <th>Date</th>
              <td>{moment(data.datetime).format('YYYY-MM-DD')}</td>
            </tr>
            <tr>
              <th>Time</th>
              <td>{moment(data.datetime).format('hh:mm:ss')}</td>
            </tr>
            <tr>
              <th>Color</th>
              <td>{data.color}</td>
            </tr>
            <tr>
              <th>Size</th>
              <td>{data.size}</td>
            </tr>
            <tr>
              <th>Capacity</th>
              <td>{data.capcity}</td>
            </tr>
            <tr>
              <th>Bin Count</th>
              <td>{data.binCount}</td>
            </tr>
            <tr>
              <th>Image</th>
              <td>
                <Avatar
                  alt={data.plate_id}
                  src={data.img_url}
                  sx={{ width: 78, height: 78, marginTop: '10px' }}
                  variant="rounded"
                >
                  <ImageIcon />
                </Avatar>
              </td>
            </tr>
          </table>
        </InfoWindow>
      )}
    </Marker>
  );
};

export default function MapBox() {
  const [expanded, setExpanded] = React.useState(false);
  const [zoom, setZoom] = React.useState(6);
  const [selectedMarker, setSelectedMarker] = React.useState(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyD41J5aqoRdhjqHy40gGuf_Yi6c2ducdyU'
  });
  const { stateMarkers, loading } = useSelector((state) => state.filterReducer);

  const markers = stateMarkers
    .filter((el) => el?.GPSLAT !== 0)
    .map((el) => {
      return { ...el, lat: Number(el?.GPSLAT), lng: Number(el?.GPSLNG) };
    });
  const {
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures
  } = useSelector((state) => state.filterReducer);
  const [map, setMap] = React.useState(null);

  const onLoad = React.useCallback(function callback(map) {
    // This is just an example of getting and using the map instance!!! don't just blindly copy!
    // const bounds = new window.google.maps.LatLngBounds();

    // markers.forEach((pos) => {
    //   bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng))
    // })

    // map.fitBounds(bounds);
    // setMap(map);

    // const bounds = new window.google.maps.LatLngBounds(center);
    // map.fitBounds(bounds);

    setMap(map);
  }, []);

  React.useEffect(() => {
    if (map) {
      const bounds = new window.google.maps.LatLngBounds();

      if (markers.length) {
        markers.forEach((pos) => {
          bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
        });
        map.fitBounds(bounds);
        setZoom(7);
      }
    }
  }, [map, markers]);

  const onUnmount = React.useCallback(function callback(map) {
    setMap(null);
  }, []);

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const onClickMarker = (e) => {
    console.log('e', e);
  };

  /* polygon */
  // const paths = [
  //   { lat: 25.774, lng: -80.19 },
  //   { lat: 18.466, lng: -66.118 },
  //   { lat: 32.321, lng: -64.757 },
  //   { lat: 25.774, lng: -80.19 }
  // ]

  // const options = {
  //   fillColor: "lightblue",
  //   fillOpacity: 1,
  //   strokeColor: "red",
  //   strokeOpacity: 1,
  //   strokeWeight: 2,
  //   clickable: false,
  //   draggable: false,
  //   editable: false,
  //   geodesic: false,
  //   zIndex: 1
  // }
  return (
    <Card>
      <Grid
        container
        spacing={2}
        sx={{
          padding: '1rem 0'
        }}
      >
        {/* Average */}
        <Grid item xs={6} md={2}>
          <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
            Showing:
          </Typography>
        </Grid>
        {/* Total Vehicle */}
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            City: {selectedCity?.join(', ')}
          </Typography>
        </Grid>
        {/* Vehicle Performance */}
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            Zones: {selectedZone?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            Vehicles: {selectedVechile?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={2}>
          {selectedDate?.dateFrom && selectedDate?.dateTo && (
            <Typography variant="body2" color="text.secondary">
              Date: {moment(selectedDate?.dateFrom).format('D MMM YYYY')} -{' '}
              {moment(selectedDate?.dateTo).format('D MMM YYYY')}
            </Typography>
          )}
        </Grid>
        <Grid item xs={6} md={2}>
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
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          onUnmount={onUnmount}
        >
          {/* <Polygon
            paths={paths}
            options={options}
          /> */}
          {/* Child components, such as markers, info windows, etc. */}
          {markers &&
            markers?.map((mark) => {
              return (
                <CustomMarker
                  key={mark['EVENT_ID']}
                  lat={mark?.lat}
                  lng={mark?.lng}
                  onClick={onClickMarker}
                  id={mark['EVENT_ID']}
                  data={{
                    lat: mark?.lat,
                    lng: mark?.lng,
                    plate_id: mark['PLATE_ID'],
                    datetime: mark['OCCURENCE_TIME'],
                    position: mark['POSITION_OPEN']
                      ? 'Open'
                      : mark['POSITION_CLOSE']
                      ? 'Close'
                      : '',
                    size: mark['SIZE_240_360']
                      ? '240/360'
                      : mark['SIZE_770_1100']
                      ? '770/1100'
                      : '',
                    color: mark['COLOR_BLUE']
                      ? 'BLUE'
                      : mark['COLOR_GREEN']
                      ? 'GREEN'
                      : mark['COLOR_ORANGE']
                      ? 'ORANGE'
                      : mark['COLOR_UNKNOWN']
                      ? 'UNKNOWN'
                      : '',
                    capacity: mark['CAPACITY_0']
                      ? '0%'
                      : mark['CAPACITY_50']
                      ? '50%'
                      : mark['CAPACITY_100']
                      ? '100%'
                      : '',
                    binCount: mark['BIN_UNIQUE'],

                    img_url: mark['PIC_URL']
                  }}
                  selectedMarker={selectedMarker}
                  setSelectedMarker={setSelectedMarker}
                />
              );
            })}
        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}
