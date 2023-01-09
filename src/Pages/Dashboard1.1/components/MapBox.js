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
  Polygon,
  LoadScript
} from '@react-google-maps/api';

import './custom.css';
import { useMemo } from 'react';

const containerStyle = {
  width: '100%',
  height: '400px'
};

const center = {
  lat: 32.0879994,
  lng: 34.7622266
};

const StyledTypo = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontWeight: 600,
  fontSize: '12px',
  lineHeight: '19px'
}));
const Content = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '19px'
}));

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
          <Box>
            <Avatar
              alt={data.plate_id}
              src={data.img_url}
              sx={{
                width: '100%',
                height: 90,
                marginTop: '10px',
                marginBottom: '10px'
              }}
              variant="rounded"
            >
              <ImageIcon />
            </Avatar>
            <table>
              <tr>
                <th>
                  <StyledTypo>Truck No</StyledTypo>
                </th>
                <td>
                  <Content>{data.plate_id}</Content>
                </td>
              </tr>
              <tr>
                <th>
                  <StyledTypo>Date</StyledTypo>
                </th>
                <td>
                  <Content>
                    {moment(data.datetime).format('YYYY-MM-DD')}
                  </Content>
                </td>
              </tr>
              <tr>
                <th>
                  <StyledTypo>Time</StyledTypo>
                </th>
                <td>
                  <Content>{moment(data.datetime).format('hh:mm:ss')}</Content>
                </td>
              </tr>
              <tr>
                <th>
                  <StyledTypo>Color</StyledTypo>
                </th>
                <td>
                  <Content>{data.color}</Content>
                </td>
              </tr>
              <tr>
                <th>
                  <StyledTypo>Size</StyledTypo>
                </th>
                <td>
                  <Content>{data.size}</Content>
                </td>
              </tr>
              <tr>
                <th>
                  <StyledTypo>Capacity</StyledTypo>
                </th>
                <td>
                  <Content>{data.capcity ?? '-'}</Content>
                </td>
              </tr>
              <tr>
                <th>
                  <StyledTypo>Bin Count</StyledTypo>
                </th>
                <td>
                  <Content>{data.binCount}</Content>
                </td>
              </tr>
            </table>
          </Box>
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
  const { stateMarkers, loading,
    cityPolygon,
    zonePolygon,
  } = useSelector((state) => state.filterReducer);

  const markers = useMemo(() => {
    return stateMarkers
      .filter((el) => el?.GPSLAT !== 0)
      .map((el) => {
        return { ...el, lat: Number(el?.GPSLAT), lng: Number(el?.GPSLNG) };
      });
  }, [stateMarkers]);

  const {
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures
  } = useSelector((state) => state.filterReducer);
  const [map, setMap] = React.useState(null);

  const onLoad = (map) => {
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
  };

  React.useEffect(() => {
    if (isLoaded && map !== null) {
      const bounds = new window.google.maps.LatLngBounds();

      if (markers.length) {
        markers.forEach((pos) => {
          bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
        });
        map.fitBounds(bounds);
        // setZoom(7);
      }
    }
  }, [isLoaded, map, markers]);

  const onUnmount = (map) => {
    setMap(null);
  };

  function handleZoomChanged() {
    setZoom(this.getZoom());
  }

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
  const polygons = cityPolygon?.map(el => el?.CITY_POLYGON ?? [])
  console.log('polygons', cityPolygon)
  polygons && polygons.forEach(el => console.log(el))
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
          onZoomChanged={handleZoomChanged}
        >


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
          <Polygon
            paths={
              [
                {
                  "lng": 34.8665015,
                  "lat": 32.0639243
                },
                {
                  "lng": 34.866533,
                  "lat": 32.056567
                },
                {
                  "lng": 34.866763,
                  "lat": 32.0552837
                },
                {
                  "lng": 34.8795949,
                  "lat": 32.0560619
                },
                {
                  "lng": 34.879527,
                  "lat": 32.056941
                },
                {
                  "lng": 34.8828443,
                  "lat": 32.0573887
                },
                {
                  "lng": 34.8829864,
                  "lat": 32.0574094
                },
                {
                  "lng": 34.8827075,
                  "lat": 32.0589251
                },
                {
                  "lng": 34.8838586,
                  "lat": 32.0589923
                },
                {
                  "lng": 34.8837309,
                  "lat": 32.0604422
                },
                {
                  "lng": 34.8844151,
                  "lat": 32.0604862
                },
                {
                  "lng": 34.8837898,
                  "lat": 32.0639182
                },
                {
                  "lng": 34.8829843,
                  "lat": 32.063817
                },
                {
                  "lng": 34.8830526,
                  "lat": 32.0634491
                },
                {
                  "lng": 34.8818942,
                  "lat": 32.0632934
                },
                {
                  "lng": 34.8817332,
                  "lat": 32.0641858
                },
                {
                  "lng": 34.881608,
                  "lat": 32.0641684
                },
                {
                  "lng": 34.8812304,
                  "lat": 32.0649903
                },
                {
                  "lng": 34.8812063,
                  "lat": 32.0650427
                },
                {
                  "lng": 34.8808608,
                  "lat": 32.0657949
                },
                {
                  "lng": 34.8793235,
                  "lat": 32.0655883
                },
                {
                  "lng": 34.879109,
                  "lat": 32.0667489
                },
                {
                  "lng": 34.875462,
                  "lat": 32.0662626
                },
                {
                  "lng": 34.8748048,
                  "lat": 32.0699215
                },
                {
                  "lng": 34.8759002,
                  "lat": 32.0700643
                },
                {
                  "lng": 34.875871,
                  "lat": 32.0704259
                },
                {
                  "lng": 34.8758342,
                  "lat": 32.0708924
                },
                {
                  "lng": 34.8750083,
                  "lat": 32.0709568
                },
                {
                  "lng": 34.8704543,
                  "lat": 32.0711262
                },
                {
                  "lng": 34.8690776,
                  "lat": 32.0711627
                },
                {
                  "lng": 34.8684551,
                  "lat": 32.071161
                },
                {
                  "lng": 34.8679037,
                  "lat": 32.0711075
                },
                {
                  "lng": 34.8676515,
                  "lat": 32.0710646
                },
                {
                  "lng": 34.8675819,
                  "lat": 32.0705374
                },
                {
                  "lng": 34.8669106,
                  "lat": 32.0639332
                },
                {
                  "lng": 34.8665015,
                  "lat": 32.0639243
                }
              ]}
          />
          <Polygon
            paths={
              [
                {
                  "lng": 35.0348842,
                  "lat": 31.9393535
                },
                {
                  "lng": 35.0349109,
                  "lat": 31.9391336
                },
                {
                  "lng": 35.0351919,
                  "lat": 31.9387484
                },
                {
                  "lng": 35.0355721,
                  "lat": 31.9385351
                },
                {
                  "lng": 35.0357311,
                  "lat": 31.9378978
                },
                {
                  "lng": 35.0354027,
                  "lat": 31.9376621
                },
                {
                  "lng": 35.0357086,
                  "lat": 31.9373804
                },
                {
                  "lng": 35.0367648,
                  "lat": 31.9367202
                },
                {
                  "lng": 35.0361817,
                  "lat": 31.936505
                },
                {
                  "lng": 35.0352517,
                  "lat": 31.9365695
                },
                {
                  "lng": 35.035171,
                  "lat": 31.9361622
                },
                {
                  "lng": 35.0352792,
                  "lat": 31.9360211
                },
                {
                  "lng": 35.0356648,
                  "lat": 31.9357078
                },
                {
                  "lng": 35.0367209,
                  "lat": 31.9352735
                },
                {
                  "lng": 35.0371122,
                  "lat": 31.9350154
                },
                {
                  "lng": 35.0371486,
                  "lat": 31.934176
                },
                {
                  "lng": 35.0372632,
                  "lat": 31.9330849
                },
                {
                  "lng": 35.0374426,
                  "lat": 31.9310233
                },
                {
                  "lng": 35.0368195,
                  "lat": 31.9311327
                },
                {
                  "lng": 35.0368468,
                  "lat": 31.9306918
                },
                {
                  "lng": 35.0369604,
                  "lat": 31.9303999
                },
                {
                  "lng": 35.0374293,
                  "lat": 31.9298431
                },
                {
                  "lng": 35.0377665,
                  "lat": 31.9293998
                },
                {
                  "lng": 35.0378758,
                  "lat": 31.9291033
                },
                {
                  "lng": 35.0379359,
                  "lat": 31.928639
                },
                {
                  "lng": 35.0378395,
                  "lat": 31.928337
                },
                {
                  "lng": 35.0373684,
                  "lat": 31.927995
                },
                {
                  "lng": 35.0368655,
                  "lat": 31.9278133
                },
                {
                  "lng": 35.0367798,
                  "lat": 31.9276153
                },
                {
                  "lng": 35.036833,
                  "lat": 31.927428
                },
                {
                  "lng": 35.0381458,
                  "lat": 31.9266154
                },
                {
                  "lng": 35.0391113,
                  "lat": 31.9257714
                },
                {
                  "lng": 35.0395495,
                  "lat": 31.925216
                },
                {
                  "lng": 35.0406278,
                  "lat": 31.9243687
                },
                {
                  "lng": 35.0415518,
                  "lat": 31.9238394
                },
                {
                  "lng": 35.0428477,
                  "lat": 31.9231
                },
                {
                  "lng": 35.0434627,
                  "lat": 31.9229579
                },
                {
                  "lng": 35.0440051,
                  "lat": 31.9231135
                },
                {
                  "lng": 35.044768,
                  "lat": 31.9233904
                },
                {
                  "lng": 35.0453675,
                  "lat": 31.9244385
                },
                {
                  "lng": 35.0459332,
                  "lat": 31.9242023
                },
                {
                  "lng": 35.045424,
                  "lat": 31.9229288
                },
                {
                  "lng": 35.0527971,
                  "lat": 31.9213665
                },
                {
                  "lng": 35.0536322,
                  "lat": 31.921365
                },
                {
                  "lng": 35.054107,
                  "lat": 31.9215305
                },
                {
                  "lng": 35.0546988,
                  "lat": 31.9218347
                },
                {
                  "lng": 35.0552632,
                  "lat": 31.9222994
                },
                {
                  "lng": 35.0556372,
                  "lat": 31.9228957
                },
                {
                  "lng": 35.0555495,
                  "lat": 31.9234277
                },
                {
                  "lng": 35.0550286,
                  "lat": 31.9238751
                },
                {
                  "lng": 35.0545617,
                  "lat": 31.9241974
                },
                {
                  "lng": 35.0542523,
                  "lat": 31.924546
                },
                {
                  "lng": 35.053819,
                  "lat": 31.9251979
                },
                {
                  "lng": 35.0535583,
                  "lat": 31.9254437
                },
                {
                  "lng": 35.0531819,
                  "lat": 31.9255438
                },
                {
                  "lng": 35.0524593,
                  "lat": 31.9254951
                },
                {
                  "lng": 35.0514074,
                  "lat": 31.9253677
                },
                {
                  "lng": 35.0499652,
                  "lat": 31.9251899
                },
                {
                  "lng": 35.0478297,
                  "lat": 31.9253081
                },
                {
                  "lng": 35.0474249,
                  "lat": 31.9249522
                },
                {
                  "lng": 35.0464398,
                  "lat": 31.9251207
                },
                {
                  "lng": 35.0465906,
                  "lat": 31.9259592
                },
                {
                  "lng": 35.0470241,
                  "lat": 31.9260819
                },
                {
                  "lng": 35.0478566,
                  "lat": 31.9264281
                },
                {
                  "lng": 35.0482938,
                  "lat": 31.9264438
                },
                {
                  "lng": 35.0492357,
                  "lat": 31.9267073
                },
                {
                  "lng": 35.050185,
                  "lat": 31.9271677
                },
                {
                  "lng": 35.0507699,
                  "lat": 31.9278392
                },
                {
                  "lng": 35.0511442,
                  "lat": 31.9285942
                },
                {
                  "lng": 35.0512388,
                  "lat": 31.9289991
                },
                {
                  "lng": 35.0511937,
                  "lat": 31.9290767
                },
                {
                  "lng": 35.0510851,
                  "lat": 31.9291798
                },
                {
                  "lng": 35.0505093,
                  "lat": 31.9294061
                },
                {
                  "lng": 35.0506245,
                  "lat": 31.9296267
                },
                {
                  "lng": 35.0506603,
                  "lat": 31.9298096
                },
                {
                  "lng": 35.0505686,
                  "lat": 31.9304524
                },
                {
                  "lng": 35.0513285,
                  "lat": 31.9308148
                },
                {
                  "lng": 35.0536918,
                  "lat": 31.9318923
                },
                {
                  "lng": 35.0538347,
                  "lat": 31.9325027
                },
                {
                  "lng": 35.0533125,
                  "lat": 31.9330839
                },
                {
                  "lng": 35.0540755,
                  "lat": 31.9335041
                },
                {
                  "lng": 35.0534905,
                  "lat": 31.9342695
                },
                {
                  "lng": 35.0532774,
                  "lat": 31.9346579
                },
                {
                  "lng": 35.0538462,
                  "lat": 31.9348471
                },
                {
                  "lng": 35.0536254,
                  "lat": 31.9352046
                },
                {
                  "lng": 35.0529287,
                  "lat": 31.9358099
                },
                {
                  "lng": 35.0504298,
                  "lat": 31.9363399
                },
                {
                  "lng": 35.0500388,
                  "lat": 31.9365424
                },
                {
                  "lng": 35.0494783,
                  "lat": 31.9368071
                },
                {
                  "lng": 35.0477998,
                  "lat": 31.9377662
                },
                {
                  "lng": 35.0478154,
                  "lat": 31.9383665
                },
                {
                  "lng": 35.0476944,
                  "lat": 31.9392396
                },
                {
                  "lng": 35.0467122,
                  "lat": 31.940289
                },
                {
                  "lng": 35.0464332,
                  "lat": 31.940881
                },
                {
                  "lng": 35.0465216,
                  "lat": 31.9410702
                },
                {
                  "lng": 35.0463961,
                  "lat": 31.9414781
                },
                {
                  "lng": 35.046065,
                  "lat": 31.9422461
                },
                {
                  "lng": 35.0455583,
                  "lat": 31.9429163
                },
                {
                  "lng": 35.0450063,
                  "lat": 31.9428856
                },
                {
                  "lng": 35.0444696,
                  "lat": 31.9429355
                },
                {
                  "lng": 35.0442764,
                  "lat": 31.942736
                },
                {
                  "lng": 35.0440993,
                  "lat": 31.9422535
                },
                {
                  "lng": 35.0440698,
                  "lat": 31.9413795
                },
                {
                  "lng": 35.0425646,
                  "lat": 31.9415904
                },
                {
                  "lng": 35.042093,
                  "lat": 31.9413135
                },
                {
                  "lng": 35.0414144,
                  "lat": 31.9417095
                },
                {
                  "lng": 35.0396576,
                  "lat": 31.9411154
                },
                {
                  "lng": 35.0388636,
                  "lat": 31.9401663
                },
                {
                  "lng": 35.0385136,
                  "lat": 31.940411
                },
                {
                  "lng": 35.0387215,
                  "lat": 31.9405077
                },
                {
                  "lng": 35.0382025,
                  "lat": 31.9412122
                },
                {
                  "lng": 35.0380081,
                  "lat": 31.9411997
                },
                {
                  "lng": 35.0378343,
                  "lat": 31.941891
                },
                {
                  "lng": 35.0380066,
                  "lat": 31.9418926
                },
                {
                  "lng": 35.0379863,
                  "lat": 31.9420916
                },
                {
                  "lng": 35.0375863,
                  "lat": 31.9421255
                },
                {
                  "lng": 35.0374891,
                  "lat": 31.9420202
                },
                {
                  "lng": 35.0373804,
                  "lat": 31.9415957
                },
                {
                  "lng": 35.0373938,
                  "lat": 31.941211
                },
                {
                  "lng": 35.0371524,
                  "lat": 31.9412565
                },
                {
                  "lng": 35.0369083,
                  "lat": 31.9406921
                },
                {
                  "lng": 35.0369405,
                  "lat": 31.9400912
                },
                {
                  "lng": 35.0372007,
                  "lat": 31.9397634
                },
                {
                  "lng": 35.036348,
                  "lat": 31.9395044
                },
                {
                  "lng": 35.0355935,
                  "lat": 31.9395954
                },
                {
                  "lng": 35.0352004,
                  "lat": 31.939497
                },
                {
                  "lng": 35.0348842,
                  "lat": 31.9393535
                }
              ]
            }
          />
        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}
