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
  LoadScript,
  MarkerClusterer
} from '@react-google-maps/api';


import './custom.css';
import { useMemo } from 'react';
import axios1 from '../../../axiosConfig1';
import { isEmpty } from 'lodash';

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

  const { data, lat, lng, id, selectedMarker, setSelectedMarker, clusterer, setMarkerDetails, markerDetails, selectedMarkerDetail, setSelectedMarkerDetail } = props;

  const [loading, setLoading] = React.useState(false)

  const handleMouseOver = (e) => {
    setSelectedMarker(id);

  };
  const handleMouseExit = (e) => {
    setLoading(false)
    setSelectedMarker(null);

  };

  React.useEffect(() => {
    if (selectedMarker === id) {
      setLoading(true)
      const selectedMarkerDetails = markerDetails.find(el => el?.EVENT_ID === selectedMarker)
      if (!selectedMarkerDetails) {
        fetchMarkerData()
      } else {
        setSelectedMarkerDetail(selectedMarkerDetails)
        setLoading(false)

      }
    }
  }, [selectedMarker])
  const fetchMarkerData = async () => {
    try {
      const { data } = await axios1.get(`/api/preview_bin/${selectedMarker}`)
      setLoading(false)
      console.log(data)
      if (!isEmpty(data)) {
        setMarkerDetails([...markerDetails, data[0]])
        setSelectedMarkerDetail(data[0])

      }
    } catch (error) {
      setLoading(false)

      console.log(error)
    }

  }


  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      onClick={() => {
        setLoading(true)

        setSelectedMarker(id);
      }}
      clusterer={clusterer}
    >
      {(selectedMarker === id) && (
        <InfoWindow
          visible={selectedMarker === id}
          onCloseClick={() => {
            handleMouseExit();
            setSelectedMarker(null);
          }}
          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}
        >
          {loading || !data ?
            <Box>
              <StyledTypo>Loading</StyledTypo>

            </Box> :

            <Box>
              <Avatar
                alt={data?.plate_id}
                src={data?.img_url}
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
                    <Content>{data?.plate_id}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Date</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(data?.datetime).format('YYYY-MM-DD')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Time</StyledTypo>
                  </th>
                  <td>
                    <Content>{moment(data?.datetime).format('hh:mm:ss')}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Color</StyledTypo>
                  </th>
                  <td>
                    <Content>{data?.color}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Size</StyledTypo>
                  </th>
                  <td>
                    <Content>{data?.size}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Capacity</StyledTypo>
                  </th>
                  <td>
                    <Content>{data?.capcity ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Bin Count</StyledTypo>
                  </th>
                  <td>
                    <Content>{data?.binCount}</Content>
                  </td>
                </tr>
              </table>
            </Box>}
        </InfoWindow>
      )}
    </Marker>
  );
};

export default function MapBox() {
  const [expanded, setExpanded] = React.useState(false);
  const [zoom, setZoom] = React.useState(6);
  const [selectedMarker, setSelectedMarker] = React.useState(null);
  const [markerDetails, setMarkerDetails] = React.useState([]);
  const [selectedMarkerDetail, setSelectedMarkerDetail] = React.useState(null);



  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyD41J5aqoRdhjqHy40gGuf_Yi6c2ducdyU'
  });
  const { stateMarkers, loading,
    cityPolygon,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
  } = useSelector((state) => state.filterReducer);

  const markers = useMemo(() => {
    return stateMarkers
      .filter((el) => el?.GPSLAT !== 0)
      .map((el) => {
        return { ...el, lat: Number(el?.GPSLAT), lng: Number(el?.GPSLNG) };
      });
  }, [stateMarkers]);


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
  const polygons = !loading && !!selectedCity.length ? cityPolygon?.map(el => {
    let coordinates = el?.geojson?.coordinates[0] ?? [];
    let coordArr = []
    if (el?.geojson) {

      if (!!coordinates.length) {
        coordinates.map(coordinate => coordArr.push({ lat: coordinate[1], lng: coordinate[0] }))

      }
    }
    else {
      coordArr = el?.CITY_POLYGON
    }
    return coordArr
  }) : []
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
      {isLoaded && !loading ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={zoom}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onZoomChanged={handleZoomChanged}
        >
          <MarkerClusterer
            minimumClusterSize={500}
          >

            {/* Child components, such as markers, info windows, etc. */}
            {
              (clusterer) =>
                markers &&
                markers?.map((mark) => {
                  return (
                    <CustomMarker
                      key={mark['EVENT_ID']}
                      lat={mark?.lat}
                      lng={mark?.lng}
                      clusterer={clusterer}
                      onClick={onClickMarker}
                      id={mark['EVENT_ID']}
                      data={{
                        lat: selectedMarkerDetail?.lat,
                        lng: selectedMarkerDetail?.lng,
                        plate_id: selectedMarkerDetail?.PLATE_ID,
                        datetime: selectedMarkerDetail?.OCCURENCE_TIME,
                        position: selectedMarkerDetail?.POSITION_OPEN
                          ? 'Open'
                          : selectedMarkerDetail?.POSITION_CLOSE
                            ? 'Close'
                            : '',
                        size: selectedMarkerDetail?.SIZE_240_360
                          ? '240/360'
                          : selectedMarkerDetail?.SIZE_770_1100
                            ? '770/1100'
                            : '',
                        color: selectedMarkerDetail?.COLOR_BLUE
                          ? 'BLUE'
                          : selectedMarkerDetail?.COLOR_GREEN
                            ? 'GREEN'
                            : selectedMarkerDetail?.COLOR_ORANGE
                              ? 'ORANGE'
                              : selectedMarkerDetail?.COLOR_UNKNOWN
                                ? 'UNKNOWN'
                                : '',
                        capacity: selectedMarkerDetail?.CAPACITY_0
                          ? '0%'
                          : selectedMarkerDetail?.CAPACITY_50
                            ? '50%'
                            : selectedMarkerDetail?.CAPACITY_100
                              ? '100%'
                              : '',
                        binCount: selectedMarkerDetail?.BIN_UNIQUE,

                        img_url: selectedMarkerDetail?.PIC_URL
                      }}
                      selectedMarker={selectedMarker}
                      setSelectedMarker={setSelectedMarker}
                      setMarkerDetails={setMarkerDetails}
                      markerDetails={markerDetails}
                      setSelectedMarkerDetail={setSelectedMarkerDetail}
                      selectedMarkerDetail={selectedMarkerDetail}
                    />
                  );
                })}
          </MarkerClusterer>



          {polygons?.map(path => (
            <Polygon
              paths={
                path}
              options={{
                fillColor: '#004953',
                strokeColor: '#228B22',
                strokeWeight: 1
              }}
            />
          ))}

        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}
