import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import ImageIcon from '@mui/icons-material/Image';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import moment from 'moment';

import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  Polygon,
  LoadScript,
  MarkerClusterer,
  Data
} from '@react-google-maps/api';

import './custom.css';
import { useMemo } from 'react';
import axios1 from '../../../axiosConfig1';
import { find, isEmpty, truncate } from 'lodash';
import { fetchMarker } from '../../../Redux/Action/filterAction';
// import Test from '../../../assets/images/Marker.png';
import { CircularProgress } from '@mui/material';



const containerStyle = {
  width: '100%',
  height: '400px'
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
  const [finalData, setFinalData] = React.useState(null);

  const { lat, lng, id, selectedMarker, setSelectedMarker, clusterer, mark } = props;

  const [loading, setLoading] = React.useState(false);

  const handleMouseOver = (e) => {
    setShowInfoWindow(id);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };

  React.useEffect(() => {
    if (!finalData && (showInfoWindow || selectedMarker === id)) {
      setLoading(true);
      fetchMarkerData(id);
    }
  }, [showInfoWindow, selectedMarker]);

  const formatPopupData = (data) => {
    if (data) {
      return {
        lat: data?.lat,
        lng: data?.lng,
        plate_id: data?.PLATE_ID,
        datetime: data?.OCCURENCE_TIME,
        position: data?.POSITION_OPEN
          ? 'Open'
          : data?.POSITION_CLOSE
            ? 'Close'
            : '',
        size: data?.SIZE_240_360
          ? '240/360'
          : data?.SIZE_770_1100
            ? '770/1100'
            : '',
        color: data?.COLOR_BLUE
          ? 'BLUE'
          : data?.COLOR_GREEN
            ? 'GREEN'
            : data?.COLOR_ORANGE
              ? 'ORANGE'
              : data?.COLOR_UNKNOWN
                ? 'UNKNOWN'
                : '',
        capacity: data?.CAPACITY_0
          ? '0%'
          : data?.CAPACITY_50
            ? '50%'
            : data?.CAPACITY_100
              ? '100%'
              : '',
        binCount: data?.BIN_UNIQUE,

        img_url: data?.PIC_URL
      };
    }
    return null;
  };
  const fetchMarkerData = async (id, hover) => {
    try {
      const { data } = await axios1.get(`/api/preview_bin/${id}`);
      setLoading(false);
      if (!isEmpty(data)) {
        setFinalData(formatPopupData(data[0]));
      }
    } catch (error) {
      setLoading(false);

      console.log(error);
    }
  };

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      onClick={() => {
        setShowInfoWindow(null);
        setSelectedMarker(id);
      }}
      clusterer={clusterer}
    >
      {(showInfoWindow === id || selectedMarker === id) && (
        <InfoWindow
          visible={mark && (showInfoWindow === id || selectedMarker === id)}
          onCloseClick={() => {
            handleMouseExit();
            setShowInfoWindow(null);
            setSelectedMarker(null);
          }}
          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}
          position={mark ? { lat, lng } : undefined}

        >
          {!finalData ? (
            <Box>
              <StyledTypo>Loading</StyledTypo>
            </Box>
          ) : (
            <Box>
              <Avatar
                alt={finalData?.plate_id}
                src={finalData?.img_url}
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
                    <Content>{finalData?.plate_id}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Date</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('YYYY-MM-DD')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Time</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {moment(finalData?.datetime).format('hh:mm:ss')}
                    </Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Color</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.color}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Size</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.size}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Capacity</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.capcity ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Bin Count</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.binCount}</Content>
                  </td>
                </tr>
              </table>
            </Box>
          )}
        </InfoWindow>
      )}
    </Marker>
  );
};

const CityMarker = (props) => {
  const { lat, lng, data, handleClick } = props;
  const svg = `
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 1.19922C29.5301 1.19922 34.0601 3.25853 37.3547 6.5531C40.6492 10.2595 42.7083 14.3776 42.7083 19.3195C42.7083 24.2613 40.6492 29.6149 37.3547 32.9095L25 45.6761L12.6454 32.9095C9.3508 29.6149 7.29175 24.6731 7.29175 19.3195C7.29175 14.3776 8.93898 10.2595 12.6454 6.5531C15.9399 3.25853 20.47 1.19922 25 1.19922Z" fill="#EF5411"/>
  <path d="M25 36.4584C33.9169 36.4584 41.1457 29.2297 41.1457 20.3127C41.1457 11.3957 33.9169 4.16699 25 4.16699C16.083 4.16699 8.85425 11.3957 8.85425 20.3127C8.85425 29.2297 16.083 36.4584 25 36.4584Z" fill="white"/>
  <text x="12" y="22" fill="red" font-size="12" alignment-baseline="middle">${data?.TOTAL_LIFTS}</text>
  </svg>`
  return (
    <Marker
      position={{ lat, lng }}
      onClick={() => {
        handleClick(data)
      }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
        fillColor: '#EB00FF',
      }
      }
    >
    </Marker>
  );
};
export default function MapBox() {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = React.useState(false);
  const [cityMode, setCityMode] = React.useState(true);
  const [firstLoading, setFirstLoading] = React.useState(false);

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
  const {
    stateMarkers,
    loading,
    cityPolygon,
    selectedCity,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
    stateCluster,
    mapLoading
  } = useSelector((state) => state.filterReducer);

  React.useEffect(() => {
    if (zoom < 10) {
      setAllMarkers(stateCluster);
      setCityMode(true);
      setSelectedMarker(null);
    }
  }, [zoom]);
  React.useEffect(() => {
    setAllMarkers(stateCluster);
    setCityMode(true);

  }, [stateCluster]);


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
    if (isLoaded && map !== null && !loading) {
      const bounds = new window.google.maps.LatLngBounds();

      if (stateCluster.length) {
        //only use bound for first time loading to avoid too much zoom in one marker
        if (firstLoading) {
          setZoom(7);
          setCenter({
            lat: 32.0879994,
            lng: 34.7622266
          })

        } else {
          stateCluster.forEach((pos) => {
            bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
          });
          map.fitBounds(bounds);
          setFirstLoading(true)
        }

      }
    }
  }, [isLoaded, map, stateCluster, loading]);

  const onUnmount = (map) => {
    setMap(null);
  };
  console.log(zoom)
  function handleZoomChanged(e) {
    setZoom(this.getZoom());
  }

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  const onClickMarker = (e) => {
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
  const polygons =
    !loading && !!selectedCity.length
      ? cityPolygon?.map((el) => {
        let coordinates = el?.geojson?.type === "MultiPolygon" ? el?.geojson?.coordinates[0][0] : el?.geojson?.coordinates[0] ?? [];
        let coordArr = [];
        if (el?.geojson) {
          if (!!coordinates.length) {
            coordinates.map((coordinate) =>
              coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
            );
          }
        } else {
          coordArr = el?.CITY_POLYGON;
        }
        return coordArr;
      })
      : [];

  const handleCityClick = (city) => {
    // setCenter({
    //   lat: Number(city?.lat),
    //   lng: Number(city?.lng)
    // });

    dispatch(
      fetchMarker(city, (data, city) => {
        setAllMarkers(data);
        setCityMode(false);
        const bounds = new window.google.maps.LatLngBounds();

        if (data.length) {

          if (city?.CITY !== 'unknown') {
            data.slice(0, 1000).forEach((pos) => {
              bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
            });
            map.fitBounds(bounds);
            setZoom(10);
          } else {

            data.slice(0, 1).forEach((pos) => {
              bounds.extend(new window.google.maps.LatLng(pos.lat, pos.lng));
            });
            map.fitBounds(bounds);
            setZoom(10);
          }

        }
      })
    );
  };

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
          {mapLoading && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: '#fff',
                zIndex: 999,
                background: 'rgba(0, 0, 0, 0.5)',
                display: 'flex'
                , justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <CircularProgress />
            </Box>
          )}
          {
            cityMode ?
              allMarkers &&
              allMarkers?.map((mark) => {
                return (
                  <CityMarker
                    key={mark['EVENT_ID']}
                    lat={mark?.lat}
                    lng={mark?.lng}
                    data={mark}
                    handleClick={handleCityClick}
                  />
                );
              })

              :
              <MarkerClusterer
                minimumClusterSize={50}
                gridSize={80}
                maxZoom={30}
                zoomOnClick={true}

              >

                {/* Child components, such as markers, info windows, etc. */}
                {
                  (clusterer) =>

                    allMarkers &&
                    allMarkers?.map((mark) => {
                      return (

                        <CustomMarker
                          clusterer={clusterer}
                          key={mark['EVENT_ID']}
                          lat={mark?.lat}
                          lng={mark?.lng}
                          onClick={onClickMarker}
                          id={mark['EVENT_ID']}
                          // data={
                          //   formatPopupData(markerDetails.find(el => el['EVENT_ID'] === mark['EVENT_ID'])
                          //   )

                          // }
                          selectedMarker={selectedMarker}
                          setSelectedMarker={setSelectedMarker}
                          mark={mark}
                        />
                      );
                    })
                }
              </MarkerClusterer>

          }



          {polygons?.map((path) => (
            <Polygon
              paths={path}
              options={{
                fillColor: '#E4E3E1',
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
