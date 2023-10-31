import ImageIcon from '@mui/icons-material/Image';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import moment from 'moment';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  Autocomplete,
  ClickAwayListener, Divider, FormControl, FormLabel, MenuItem, OutlinedInput, Select, TextField,
} from '@mui/material';
import {
  GoogleMap,
  InfoWindow,
  Marker,
  MarkerClusterer,
  Polygon,
  useJsApiLoader
} from '@react-google-maps/api';

import _, { isEmpty } from 'lodash';
import { fetchCity, fetchMarker, filterStart, setAllFilter, setFilter } from '../../../Redux/Action/filterAction';
import mapFilterSvg from '../../../assets/images/mapFilter.svg';
import axios1 from '../../../axiosConfig1';
import './custom.css';

// import Test from '../../../assets/images/Marker.png';
import { CircularProgress, IconButton, Popper } from '@mui/material';
import PlacesWithStandaloneSearchBox from './searchBox';
import { translate } from '../../../helpers/common';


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
  const { selectLiftStatusOptions, } = useSelector(state => state?.filterReducer)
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
        lat: data?.CONTAINER_LAT,
        lng: data?.CONTAINER_LNG,
        type: data?.CONTAINER_TYPE,
        angle: data?.ANGLE,
        height: data?.HEIGHT,
        alarm: data?.FULL_ALARM
          ? 'Full'
          : data?.FIRE_ALARM
            ? 'Fire'
            : 'Fall',
        capacity: data?.FULLNESS,

        collected: data?.COLLECTED
          ? translate('Collected')

          : translate('Not Collected'),
        actualWeight: data?.ACTUAL_WEIGHT
        ,
        actualVolume: data?.ACTUAL_VOLUME,
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(`/api/container/container_over_partition/${id}`, {
        params: { preview_bin_lift_status: liftStatus }
      });
      setLoading(false);
      if (!isEmpty(data)) {
        setFinalData(formatPopupData(data[0]));
      }
    } catch (error) {
      setLoading(false);

      console.log(error);
    }
  };
  const color =
    mark?.FULL_ALARM === 1
      ? "#EF0C1A"
      : mark?.ACTUAL_VOLUME <= mark?.EMPTY_ALARM_THRESHOLD
        ? "#41C76D"
        : "#FFC530";
  const svg = `
  <svg width="30" height="40" viewBox="0 0 59 80" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M29.4693 48.7395C40.1119 48.7395 48.7395 40.1119 48.7395 29.4693C48.7395 18.8267 40.1119 10.1992 29.4693 10.1992C18.8267 10.1992 10.1992 18.8267 10.1992 29.4693C10.1992 40.1119 18.8267 48.7395 29.4693 48.7395Z" fill="white"/>
  <path d="M29.4694 0C13.194 0 0 13.194 0 29.4694C0 43.054 20.5722 69.7891 27.3427 78.2089C28.4278 79.5544 30.511 79.5544 31.5961 78.2089C38.3666 69.7891 58.9388 43.0974 58.9388 29.4694C58.9388 13.194 45.7448 0 29.4694 0ZM29.4694 53.2533C16.3622 53.2533 5.72896 42.62 5.72896 29.5128C5.72896 16.4056 16.3622 5.77236 29.4694 5.77236C42.5766 5.77236 53.2099 16.4056 53.2099 29.5128C53.2099 42.62 42.5766 53.2533 29.4694 53.2533Z" fill="${color}"/>
  <mask id="mask0_1416_7681" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="20" y="20" width="19" height="19">
  <rect x="20.4355" y="20.5234" width="18" height="18.0806" fill="#181C32"/>
  <rect x="20.4355" y="20.5234" width="18" height="18.0806" fill="black" fill-opacity="0.2"/>
  </mask>
  <g mask="url(#mask0_1416_7681)">
  <path d="M25.6855 36.3436C25.273 36.3436 24.92 36.1962 24.6265 35.9014C24.3325 35.6061 24.1855 35.2513 24.1855 34.8369V25.0433H23.4355V23.5366H27.1855V22.7832H31.6855V23.5366H35.4355V25.0433H34.6855V34.8369C34.6855 35.2513 34.5388 35.6061 34.2453 35.9014C33.9513 36.1962 33.598 36.3436 33.1855 36.3436H25.6855ZM33.1855 25.0433H25.6855V34.8369H33.1855V25.0433ZM27.1855 33.3302H28.6855V26.55H27.1855V33.3302ZM30.1855 33.3302H31.6855V26.55H30.1855V33.3302Z" fill="#181C32"/>
  <path d="M25.6855 36.3436C25.273 36.3436 24.92 36.1962 24.6265 35.9014C24.3325 35.6061 24.1855 35.2513 24.1855 34.8369V25.0433H23.4355V23.5366H27.1855V22.7832H31.6855V23.5366H35.4355V25.0433H34.6855V34.8369C34.6855 35.2513 34.5388 35.6061 34.2453 35.9014C33.9513 36.1962 33.598 36.3436 33.1855 36.3436H25.6855ZM33.1855 25.0433H25.6855V34.8369H33.1855V25.0433ZM27.1855 33.3302H28.6855V26.55H27.1855V33.3302ZM30.1855 33.3302H31.6855V26.55H30.1855V33.3302Z" fill="black" fill-opacity="0.2"/>
  </g>
  </svg>
  

  `;

  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg),
        fillColor: "#EB00FF",
      }}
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
              {/* <Avatar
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
              </Avatar> */}
              <table>
                <tr>
                  <th>
                    <StyledTypo>Type</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.type}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Angle</StyledTypo>
                  </th>
                  <td>
                    <Content>
                      {finalData?.angle}
                    </Content>
                  </td>
                </tr>

                <tr>
                  <th>
                    <StyledTypo>Height</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.height}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Alarm</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.alarm}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Capacity</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.capacity ?? '-'}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>{translate("Collected")}</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.collected}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Actual Weight</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.actualWeight}</Content>
                  </td>
                </tr>
                <tr>
                  <th>
                    <StyledTypo>Actual Volume</StyledTypo>
                  </th>
                  <td>
                    <Content>{finalData?.actualVolume}</Content>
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


const PlateMarker = (props) => {
  const { selectLiftStatusOptions } = useSelector(state => state?.filterReducer)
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
        datetime: data?.EVENT_START,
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

        img_url: data?.PREVIEW_PIC_URL
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(`/api/preview_bin/${id}`, {
        params: { preview_bin_lift_status: liftStatus }
      });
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
const Input3Marker = (props) => {
  const { selectLiftStatusOptions } = useSelector(state => state?.filterReducer)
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
        datetime: data?.EVENT_START,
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

        img_url: data?.PREVIEW_PIC_URL
      };
    }
    return null;
  };

  const fetchMarkerData = async (id, hover) => {
    try {
      const liftStatus = !!selectLiftStatusOptions.length
        ? selectLiftStatusOptions.reduce((f, s) => `${f},${s}`)
        : 'BEGIN';
      const { data } = await axios1.get(`/api/input3/preview_input3/${id}`, {
        params: { preview_bin_lift_status: liftStatus }
      });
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
  <text x="12" y="22" fill="red" font-size="12" alignment-baseline="middle">${data?.TOTAL_LIFTS ?? data?.TOTAL_CONTAINERS}</text>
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
  const [showPolygon, setShowPolygon] = React.useState(false);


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
    selectedSite,
    selectedRegion,
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
    stateCluster,
    mapLoading,
    dashboardType,
    selectedContainerMeasures,
    containerMapResponse,
    zonePloygons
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
    !loading && (!!selectedCity.length || showPolygon)
      ?
      cityPolygon?.map((el) => {
        if (el?.geojson?.type === "MultiPolygon") {
          let coordinates = el?.geojson?.coordinates.flat()
          let coordArr = [];
          let collection = []
          collection = coordinates.map(polygon => (
            polygon.map(ring => ({
              lat: ring[1],
              lng: ring[0],
            }))
          ))
          return {
            type: 'multi',
            data: collection
          }

        }
        let coordinates = el?.geojson?.coordinates[0] ?? []
        let coordArr = [];
        if (el?.geojson) {
          if (!!coordinates.length) {
            coordinates.map((coordinate) =>
              coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
            );
          }
        } else {
          let coordinates = el?.geojson?.coordinates[0] ?? [];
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
        }
        return {
          type: 'single',
          data: coordArr
        };
      })
      : [];
  console.log(';zonePloygons', zonePloygons)
  const zonePolygonsList =
    !loading && (!!selectedZone.length || showPolygon)
      ?

      zonePloygons?.map((el) => {
        if (el?.geometry?.type === "MultiPolygon") {
          let coordinates = el?.geometry?.coordinates.flat()
          let coordArr = [];
          let collection = []
          collection = coordinates.map(polygon => (
            polygon.map(ring => ({
              lat: ring[1],
              lng: ring[0],
            }))
          ))
          return {
            type: 'multi',
            data: collection
          }

        }
        let coordinates = el?.geometry?.coordinates[0] ?? []
        let coordArr = [];
        if (el?.geometry) {
          if (!!coordinates.length) {
            coordinates.map((coordinate) =>
              coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
            );
          }
        } else {
          let coordinates = el?.geometry?.coordinates[0] ?? [];
          let coordArr = [];
          if (el?.geometry) {
            if (!!coordinates.length) {
              coordinates.map((coordinate) =>
                coordArr.push({ lat: coordinate[1], lng: coordinate[0] })
              );
            }
          } else {
            coordArr = el?.CITY_POLYGON;
          }
          return coordArr;
        }
        return {
          type: 'single',
          data: coordArr
        };
      })
      : [];
  console.log('polygons', polygons)
  const handleCityClick = (city) => {
    // setCenter({
    //   lat: Number(city?.lat),
    //   lng: Number(city?.lng)
    // });

    dispatch(
      fetchMarker(city, (data, city) => {
        console.log('data', data)
        setAllMarkers(data);
        setCityMode(false);
        const bounds = new window.google.maps.LatLngBounds();

        if (data.length) {

          if (city?.LABEL !== 'unknown') {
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
  const handleGetCity = (data) => {
    if (data) {

      var geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ 'address': data.description }, function (results, status) {

        if (status == window.google.maps.GeocoderStatus.OK) {
          setCenter({
            lat: results[0]?.geometry?.location.lat(),
            lng: results[0]?.geometry?.location.lng()
          })

          setZoom(13);
        } else {
          alert("Can't find address: " + status);
        }
      })
    }
    else {
      setCenter({
        lat: 32.0879994,
        lng: 34.7622266
      })
      setZoom(6)
    }

  }

  return (
    <Card >
      <Grid
        container
        spacing={2}
        sx={{
          padding: '1rem 0'
        }}
        justifyContent={'center'}
      >
        {/* Average */}
        <Grid item xs={6} md={1}>
          <Typography level="h2" fontSize="md" sx={{ mb: 0.5 }}>
            {translate("Showing")} :
          </Typography>
        </Grid>
        {/* Total Vehicle */}
        <Grid item xs={6} md={3}>
          <Typography variant="body2" color="text.secondary">
            {translate("City")} :
            {selectedCity?.join(', ')}
          </Typography>
        </Grid>
        {/* Vehicle Performance */}
        <Grid item xs={6} md={3}>
          <Typography variant="body2" color="text.secondary">
            {translate("Zones")} :
            {selectedZone?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="body2" color="text.secondary">
            {translate("Regions")} :
            {selectedRegion?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={2}>
          <Typography variant="body2" color="text.secondary">
            {translate("Sites")} :
            {selectedSite?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="body2" color="text.secondary">
            {translate("Vehicles")} :
            {selectedVechile?.join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          {selectedDate?.dateFrom && selectedDate?.dateTo && (
            <Typography variant="body2" color="text.secondary">
              {translate("Date")} :
              {moment(selectedDate?.dateFrom).format('D MMM YYYY')} -{' '}
              {moment(selectedDate?.dateTo).format('D MMM YYYY')}
            </Typography>
          )}
        </Grid>
        {console.log(translate("Measure"))}
        <Grid item xs={6} md={3}>
          <Typography variant="body2" color="text.secondary">
            {translate("Measure")}:
            {dashboardType === 'truck' ?

              selectedMeasures &&
              selectedMeasures
                .map((el) =>
                  el.includes('Position')
                    ? translate('Position')
                    : el.includes('Capacity')
                      ? translate('Capacity')
                      : el.includes('Color')
                        ? translate('Color')
                        : translate('Size')
                )
                .join(', ')
              :
              selectedContainerMeasures &&
              selectedContainerMeasures
                .map((el) =>
                  el.includes('Weight')
                    ? 'Weight'
                    : el.includes('Fullness')
                      ? 'fullness'
                      : el.includes('Capacity')
                        ? 'Capacity'
                        : el.includes('Type')
                          ? 'Type'
                          : 'Status'
                )
                .join(', ')}
          </Typography>
        </Grid>
        <Grid item xs={6} md={1}>
          {/* <MapFilter showPolygon={showPolygon} setShowPolygon={setShowPolygon} map={map} setZoom={setZoom} /> */}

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
          <Box bgcolor={'white'} display={'flex'} justifyContent={'start'} p={'10px'}>

            {/* <PlacesWithStandaloneSearchBox handleGetCity={handleGetCity} isLoaded={isLoaded} /> */}
          </Box>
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
            dashboardType !== 'weightDisposal' && cityMode ?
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

              dashboardType === 'truck'
                ?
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

                          <PlateMarker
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
                :
                dashboardType === 'input3'
                  ?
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

                            <Input3Marker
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
                  :
                  dashboardType === 'weightDisposal'
                    ?
                    <MarkerClusterer
                      minimumClusterSize={50}
                      gridSize={80}
                      maxZoom={30}
                      zoomOnClick={true}

                    >
                      {
                        (clusterer) =>

                          [] &&
                          []?.map((mark) => {
                            return (

                              <CustomMarker
                                clusterer={clusterer}
                                key={mark['EVENT_ID'] ?? mark['ID']}
                                lat={mark?.lat}
                                lng={mark?.lng}
                                onClick={onClickMarker}
                                id={mark['EVENT_ID'] ?? mark['ID']}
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
                                key={mark['EVENT_ID'] ?? mark['ID']}
                                lat={mark?.lat}
                                lng={mark?.lng}
                                onClick={onClickMarker}
                                id={mark['EVENT_ID'] ?? mark['ID']}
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
          {/* polygons is the collecteion of city polygons. city may have multipolygon which is nested multiple polygons */}
          {polygons && !!polygons.length && (
            polygons.map(polygon => (
              polygon?.type === 'multi'
                ? polygon?.data?.map(poly => (
                  <Polygon
                    paths={poly}
                    options={{
                      fillColor: '#E4E3E1',
                      strokeColor: '#228B22',
                      strokeWeight: 1
                    }}
                  />
                ))
                :
                <Polygon
                  paths={polygon?.data}
                  options={{
                    fillColor: '#E4E3E1',
                    strokeColor: '#228B22',
                    strokeWeight: 1
                  }}
                />

            ))
          )
          }
          {console.log("zonePolygonsList", zonePolygonsList)}
          {zonePolygonsList && !!zonePolygonsList.length && (
            zonePolygonsList.map(polygon => (
              polygon?.type === 'multi'
                ? polygon?.data?.map(poly => (
                  <Polygon
                    paths={poly}
                    options={{
                      fillColor: '#E4E3E1',
                      strokeColor: '#228B22',
                      strokeWeight: 1
                    }}
                  />
                ))
                :
                <Polygon
                  paths={polygon?.data}
                  options={{
                    fillColor: '#E4E3E1',
                    strokeColor: '#228B22',
                    strokeWeight: 1
                  }}
                />

            ))
          )
          }

        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}

export const MapFilter = ({ showPolygon, setShowPolygon, map, setZoom }) => {
  const dispatch = useDispatch()
  const { vechiles: options, destinations, cityData, selectedCity, } = useSelector((state) => state.filterReducer);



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
                <Divider />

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
