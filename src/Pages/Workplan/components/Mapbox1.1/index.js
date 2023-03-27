import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from '../../../../axiosConfig';


import {
  Circle, GoogleMap, InfoWindow, Marker, Polygon, Polyline, useJsApiLoader
} from '@react-google-maps/api';


import axios1 from '../../../../axiosConfig1';


// import Test from '../../../../assets/images/Marker.png';
import { CircularProgress } from '@mui/material';
import { orderBy } from 'lodash';
import moment from 'moment';
import { fetchVssPlateDataSuccess } from '../../../../Redux/Action/mapAction';
import Header from './Header';
import { filterStart } from '../../../../Redux/Action/mapAction';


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
  fontWeight: 300,
  fontSize: '12px',
  lineHeight: '20px',
  color: '#7E8299'
}));
const Content = styled((props) => {
  const { ...other } = props;
  return <Typography {...other} />;
})(({ theme }) => ({
  fontSize: '12px',
  lineHeight: '20px',
  color: '#3F4254',
  fontWeight: 300,

}));

const CustomMarker = (props) => {

  const { lat, lng, num, isLast } = props;
  //const colors =[ '#FFC530','#41C76D','#EF0C1A']
  const svg = `
  <svg width="50" height="50" viewBox="0 0 60 81" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M30.0336 80.2488C29.0354 80.2488 28.124 79.8148 27.473 79.0336C21.0496 71.0043 0 43.7918 0 29.9902C0 13.4544 13.4544 0 29.9902 0C46.5261 0 59.9804 13.4544 59.9804 29.9902C59.9804 43.8352 38.9743 71.0477 32.5075 79.0336C31.9433 79.8148 31.0318 80.2488 30.0336 80.2488ZM30.0336 6.72718C17.2303 6.72718 6.81398 17.1435 6.81398 29.9468C6.81398 42.7502 17.2303 53.1664 30.0336 53.1664C42.837 53.1664 53.2533 42.7502 53.2533 29.9468C53.2533 17.1435 42.837 6.72718 30.0336 6.72718Z" fill="url(#paint0_linear_1097_10904)"/>
<path d="M30.0331 49.7811C19.096 49.7811 10.2422 40.8839 10.2422 29.9902C10.2422 19.0965 19.1394 10.1992 30.0331 10.1992C40.9702 10.1992 49.8241 19.0965 49.8241 29.9902C49.8241 40.8839 40.9268 49.7811 30.0331 49.7811Z" fill="url(#paint1_linear_1097_10904)"/>
<path d="M30.0319 0.477051C13.7565 0.477051 0.5625 13.671 0.5625 29.9465C0.5625 43.531 21.1347 70.2662 27.9052 78.686C28.9903 80.0314 31.0735 80.0314 32.1586 78.686C38.9291 70.2662 59.5013 43.5744 59.5013 29.9465C59.5013 13.671 46.3073 0.477051 30.0319 0.477051ZM30.0319 53.7303C16.9247 53.7303 6.29146 43.097 6.29146 29.9899C6.29146 16.8827 16.9247 6.24941 30.0319 6.24941C43.1391 6.24941 53.7724 16.8827 53.7724 29.9899C53.7724 43.097 43.1391 53.7303 30.0319 53.7303Z" fill="#41C76D"/>
<path d="M30.0318 49.2165C40.6744 49.2165 49.302 40.589 49.302 29.9464C49.302 19.3038 40.6744 10.6763 30.0318 10.6763C19.3892 10.6763 10.7617 19.3038 10.7617 29.9464C10.7617 40.589 19.3892 49.2165 30.0318 49.2165Z" fill="white"/>

<text x="17" y="32" fill="#181C32" font-size="19" font-weight="600" alignment-baseline="middle">${num}</text>

<defs>
<linearGradient id="paint0_linear_1097_10904" x1="14.139" y1="-7.81286" x2="51.6603" y2="79.4963" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#517536"/>
</linearGradient>
<linearGradient id="paint1_linear_1097_10904" x1="13.8377" y1="-7.68381" x2="51.359" y2="79.6254" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#517536"/>
</linearGradient>
</defs>
</svg>

  `
  const flagSVG = `
  <svg width="26" height="26" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.14845 3.11084C3.00325 3.11084 2.02558 3.51675 1.21524 4.32608C0.405344 5.13642 0 6.1142 0 7.25929C0 8.01538 0.188994 8.70688 0.567323 9.33323C0.945083 9.9598 1.44759 10.4566 2.07394 10.8241V51.8522C2.07394 52.1548 2.17099 52.4034 2.36566 52.5976C2.55999 52.7922 2.80824 52.8889 3.11108 52.8889H5.18502C5.48764 52.8889 5.73622 52.7921 5.93044 52.5976C6.12488 52.4034 6.22193 52.1548 6.22193 51.8522V10.8241C6.84851 10.4566 7.35079 9.9598 7.72878 9.33323C8.10699 8.70688 8.29587 8.01504 8.29587 7.25929C8.29587 6.11454 7.89098 5.13688 7.0812 4.32608C6.27097 3.51641 5.29319 3.11084 4.14845 3.11084Z" fill="black"/>
  <path d="M54.9969 7.55068C54.3268 7.16203 53.6575 7.14069 52.9866 7.48621C52.7929 7.59461 52.4576 7.77793 51.9825 8.03719C47.9209 10.4569 44.5725 11.6669 41.9364 11.6669C40.8344 11.6669 39.8725 11.4616 39.0518 11.0512C36.6326 9.86299 34.3745 8.9338 32.2788 8.26387C30.1831 7.59461 27.9254 7.25953 25.5058 7.25953C23.9287 7.25953 22.2541 7.46487 20.4827 7.87543C18.7111 8.28577 17.0634 8.82052 15.5403 9.4791C14.0173 10.1381 12.7854 10.6998 11.846 11.1644C10.9056 11.629 10.0576 12.0877 9.30178 12.5416C8.63196 12.9736 8.29688 13.5677 8.29688 14.324V38.3702C8.29688 39.1695 8.64263 39.7748 9.3339 40.185C9.67954 40.3582 10.0253 40.444 10.371 40.444C10.7597 40.444 11.1165 40.347 11.4402 40.1531C13.4926 38.9 15.9607 37.7976 18.845 36.847C21.7296 35.8965 24.2737 35.4211 26.4774 35.4211C27.73 35.4211 28.9621 35.5722 30.1718 35.8748C31.3814 36.1771 32.365 36.4909 33.1208 36.8144C33.8763 37.1387 34.9457 37.657 36.3291 38.3702L37.2365 38.8239C38.7483 39.5806 40.4551 39.9589 42.3559 39.9589C45.6188 39.9589 49.6047 38.7057 54.3146 36.1996C54.4661 36.1133 54.6494 36.0162 54.8655 35.9078C55.6214 35.519 56.0001 34.9036 56.0001 34.0608V9.33313C56.0007 8.57704 55.6657 7.98316 54.9969 7.55068ZM12.4445 15.5233C17.025 12.9737 21.1729 11.6127 24.8893 11.4399V17.824C21.2377 17.9755 17.0892 19.25 12.4445 21.6483V15.5233ZM24.8894 31.3704C21.0218 31.6727 16.8733 32.8613 12.4446 34.9356V28.9396C16.8304 26.758 20.9789 25.494 24.8894 25.1482V31.3704ZM51.852 32.8296C48.1143 34.8168 44.9492 35.8104 42.3568 35.8104C41.2987 35.8104 40.3152 35.6263 39.4078 35.2594V29.1673C42.6272 30.1395 46.775 29.3731 51.8521 26.8663V32.8296H51.852ZM51.852 18.9912C46.754 21.8428 42.6054 22.8149 39.4077 21.9081V29.1665C38.9757 29.0375 38.5545 28.8752 38.1436 28.6806C35.832 27.5355 33.6981 26.6495 31.7435 26.0229C29.7879 25.3966 27.7083 25.0831 25.5046 25.0831H24.889V17.8886C25.4505 17.8237 25.9799 17.7915 26.4767 17.7915C26.9517 17.7915 27.4275 17.8135 27.9026 17.8564C28.3781 17.8993 28.8052 17.9426 29.1828 17.9858C29.5603 18.029 29.9868 18.1097 30.4631 18.2288C30.9385 18.3473 31.3168 18.4391 31.5973 18.5039C31.8786 18.5692 32.2673 18.7041 32.7646 18.9093C33.2618 19.115 33.6122 19.2554 33.8176 19.331C34.0228 19.4066 34.3956 19.5739 34.9361 19.8332C35.4756 20.0927 35.8163 20.2548 35.9564 20.3194C36.0975 20.3842 36.4699 20.568 37.0748 20.8708C37.6797 21.173 38.0367 21.3568 38.1443 21.4217C38.5544 21.6163 38.9759 21.7785 39.4079 21.9079V15.5561C40.1211 15.7287 40.9637 15.8156 41.9356 15.8156C44.8955 15.8156 48.2013 14.8322 51.8527 12.8665V18.9913H51.852V18.9912Z" fill="black"/>
</svg>
  `

  return (
    <Marker
      position={{ lat, lng }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(isLast ? flagSVG : svg),
        fillColor: '#EB00FF',
      }
      }
    >
    </Marker>
  );
};

const CustomMarker1 = (props) => {

  const { lat, lng, } = props;



  return (
    <Marker
      position={{ lat, lng }}
    >

    </Marker>
  );
};

const CityMarker = (props) => {
  const { lat, lng, data, handleClick } = props;
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);



  const handleMouseOver = (e) => {
    setShowInfoWindow(data?.PLATE_ID);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };


  const svg = `
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 1.19922C29.5301 1.19922 34.0601 3.25853 37.3547 6.5531C40.6492 10.2595 42.7083 14.3776 42.7083 19.3195C42.7083 24.2613 40.6492 29.6149 37.3547 32.9095L25 45.6761L12.6454 32.9095C9.3508 29.6149 7.29175 24.6731 7.29175 19.3195C7.29175 14.3776 8.93898 10.2595 12.6454 6.5531C15.9399 3.25853 20.47 1.19922 25 1.19922Z" fill="#EF5411"/>
  <path d="M25 36.4584C33.9169 36.4584 41.1457 29.2297 41.1457 20.3127C41.1457 11.3957 33.9169 4.16699 25 4.16699C16.083 4.16699 8.85425 11.3957 8.85425 20.3127C8.85425 29.2297 16.083 36.4584 25 36.4584Z" fill="white"/>
  <text x="12" y="22" fill="red" font-size="12" alignment-baseline="middle">${data?.LIFT_COUNT}</text>
  </svg>`


  return (
    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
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
      {(showInfoWindow === data?.PLATE_ID) && (
        <InfoWindow
          visible={(showInfoWindow === data?.PLATE_ID)}

          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}

        >
          <table>
            <tr>
              <th>
                <StyledTypo>Truck No</StyledTypo>
              </th>
              <td>
                <Content>{data?.PLATE_ID}</Content>
              </td>
            </tr>
            <tr>
              <th>
                <StyledTypo>Lift Count</StyledTypo>
              </th>
              <td>
                <Content>{data?.LIFT_COUNT}</Content>
              </td>
            </tr>
          </table>
        </InfoWindow>
      )}

    </Marker>
  );
};


export default function Index() {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = React.useState(false);
  const [cityMode, setCityMode] = React.useState(true);
  const [searchMode, setSearchMode] = React.useState(true);
  const [mapSelectedCity, setMapSelectedCity] = React.useState(null);


  const [firstLoading, setFirstLoading] = React.useState(false);
  const [showPolygon, setShowPolygon] = React.useState(false);
  const [singleVehicleMode, setSingleVehicleMode] = React.useState(null);

  const [pickDate, setPickDate] = React.useState(moment().format('YYYY-MM-DD'));




  const [zoom, setZoom] = React.useState(6);
  const [center, setCenter] = React.useState({
    lat: 32.0879994,
    lng: 34.7622266
  });
  const [selectedMarker, setSelectedMarker] = React.useState(null);
  const [cityMarkers, setCityMarkers] = React.useState([]);

  const [vechilesList, setVechilesList] = React.useState([]);
  const [polygons, setPolygon] = React.useState([]);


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
    vss_plates,
    plate_event,
    selectedDate: {
      dateFrom
    },
    cityData,
    showWorkplanRoute
  } = useSelector((state) => state.workplanReducer);


  const [newVechiles, setNewVechiles] = React.useState([])

  const [lineCoord, setLineCoord] = React.useState([]);
  const [mapLoading, setMapLoading] = React.useState(false);
  const [route, setRoute] = React.useState([]);
  const [routePolygon, setRoutePolygon] = React.useState([]);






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


      setZoom(7);
      setCenter({
        lat: 32.0879994,
        lng: 34.7622266
      })
    }
  }, [isLoaded, map, stateCluster, loading]);

  const onUnmount = (map) => {
    setMap(null);
  };
  function handleZoomChanged(e) {
    setZoom(this.getZoom());
  }




  const authState = useSelector(state => state.authReducer)
  const filterState = useSelector(state => state.workplanReducer)

  // const location = {
  //   lat: Number(el?.lat),
  //   lng: Number(el?.lng),
  //   EVENT_START: el?.EVENT_START

  // }
  const polygonsList =
    [
      {
        location: {
          lat: 31.783839,
          lng: 34.636466
        }
      },
      {
        location:
        {
          lat: 31.783876,
          lng: 34.636606
        }
      },
      {
        location:
        {
          lat: 31.8073,
          lng: 34.650035
        }
      },

      {
        location:
        {
          lat: 31.777084,
          lng: 34.631703
        }
      },
      {
        location:
        {
          lat: 31.778189,
          lng: 34.63282
        }
      }]
  React.useEffect(() => {
    if (showWorkplanRoute) {

      setRoutePolygon(polygonsList)
      const lineCoord1 = getDirectionCoord(polygonsList)
      console.log('lineCoord1==>', lineCoord1)
    } else {
      setRoute([])
      setRoutePolygon([])


    }
  }, [showWorkplanRoute])

  const getDirectionCoord = (formattedMapRoute) => {
    var routeCoord = []

    //lineCoordinates
    for (var i = 0, parts = [], max = 20; i < formattedMapRoute.length; i = i + max)
      parts.push(formattedMapRoute.slice(i, i + max + 1));

    const directionsService = new window.google.maps.DirectionsService();

    for (var i = 0; i < parts.length; i++) {

      var lastIndex = parts[i].length - 1
      var start = parts[i][0].location
      var end = parts[i][lastIndex].location
      // Waypoints does not include first station (origin) and last station (destination)
      var waypoints = [];
      waypoints = parts[i]
      waypoints = orderBy(parts[i], 'EVENT_START')

      waypoints.splice(0, 1);
      waypoints.splice(waypoints.length - 1, 1);
      // for (var j = 1; j < parts[i].length - 1; j++) {
      //   waypoints.push({ location: { lat: parts[i][j]?.lat, lng: parts[i][j]?.lng } });
      // }
      // Service options

      // Send request
      directionsService.route({
        origin: start,
        destination: end,
        waypoints: waypoints,
        travelMode: window.google.maps.TravelMode.DRIVING,
        optimizeWaypoints: true

      },

        (result, status) => {

          setZoom(15);
          setCenter({
            lat: formattedMapRoute[0]?.location?.lat,
            lng: formattedMapRoute[0]?.location?.lng
          })

          if (status === window.google.maps.DirectionsStatus.OK) {
            const overViewCoords = result.routes[0].overview_path;
            console.log('overViewCoords', overViewCoords);
            setRoute(...route, overViewCoords)
          } else {
            console.warn(`error fetching directions ${status}`);
          }
        });
    }
    console.log('lineCoord', routeCoord)
    return routeCoord
  }



  console.log('mapSelectedCity', mapSelectedCity)
  return (
    <Card >
      <Header
        selectedCity={selectedCity}
        selectedDate={selectedDate}
        selectedMeasures={selectedMeasures}
        selectedVechile={selectedVechile}
        selectedZone={selectedZone}

        isLoaded={isLoaded}
      />

      {isLoaded ? (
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
            routePolygon.map((marker, i) => (
              <CustomMarker
                lat={
                  marker.location?.lat
                }
                lng={
                  marker.location?.lng
                }
                num={i}
                isLast={i + 1 === routePolygon.length}

              />
            ))
          }
          {console.log('route', route, showWorkplanRoute)}
          {route.length > 0 &&
            <Polyline
              path={route}
              geodesic={false}
              options={{
                strokeColor: '#7854C2',
                strokeOpacity: 1,
                strokeWeight: 7,
              }}
            />}


        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}


