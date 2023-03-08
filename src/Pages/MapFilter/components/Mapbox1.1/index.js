import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from '../../../../axiosConfig';

import { polyData } from './data'

import {
  DirectionsService,
  GoogleMap, InfoWindow, Marker, MarkerClusterer, Polygon, Polyline, useJsApiLoader
} from '@react-google-maps/api';


import '../custom.css';
import axios1 from '../../../../axiosConfig1';


// import Test from '../../../../assets/images/Marker.png';
import Header from './Header';
import { isEmpty, orderBy } from 'lodash';
import { Avatar, CircularProgress, Tooltip } from '@mui/material';
import moment from 'moment';
import { Image } from '@mui/icons-material';
import { fetchMarker, fetchVssPlateDataStart, fetchVssPlateDataSuccess } from '../../../../Redux/Action/mapAction';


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

  const { lat, lng, num } = props;
  const svg = `
  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M25 1.19922C29.5301 1.19922 34.0601 3.25853 37.3547 6.5531C40.6492 10.2595 42.7083 14.3776 42.7083 19.3195C42.7083 24.2613 40.6492 29.6149 37.3547 32.9095L25 45.6761L12.6454 32.9095C9.3508 29.6149 7.29175 24.6731 7.29175 19.3195C7.29175 14.3776 8.93898 10.2595 12.6454 6.5531C15.9399 3.25853 20.47 1.19922 25 1.19922Z" fill= "#41C76D"/>
  <path d="M25 36.4584C33.9169 36.4584 41.1457 29.2297 41.1457 20.3127C41.1457 11.3957 33.9169 4.16699 25 4.16699C16.083 4.16699 8.85425 11.3957 8.85425 20.3127C8.85425 29.2297 16.083 36.4584 25 36.4584Z" fill="white"/>
  <text x="12" y="22" fill="#41C76D" font-size="12" alignment-baseline="middle">${num}</text>
  </svg>`

  return (
    <Marker
      position={{ lat, lng }}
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

const CustomMarker1 = (props) => {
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
                <Image />
              </Avatar>
              <table>
                <tr>
                  <th>
                    <StyledTypo>Licence Plate :</StyledTypo>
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

const VechileMarker = (props) => {
  const { lat, lng, data: { name }, handleClick } = props;
  const [showInfoWindow, setShowInfoWindow] = React.useState(false);



  const handleMouseOver = (e) => {
    setShowInfoWindow(name);
  };
  const handleMouseExit = (e) => {
    setShowInfoWindow(null);
  };


  const svg = `
  <svg width="24" height="24" viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg"><path d="M416 32C451.3 32 480 60.65 480 96V144H528.8C545.6 144 561.5 151.5 572.2 164.5L630.1 236.4C636.8 243.5 640 252.5 640 261.7V352C640 369.7 625.7 384 608 384H606.4C607.4 389.2 608 394.5 608 400C608 444.2 572.2 480 528 480C483.8 480 448 444.2 448 400C448 394.5 448.6 389.2 449.6 384H286.4C287.4 389.2 288 394.5 288 400C288 444.2 252.2 480 208 480C181.8 480 158.6 467.4 144 448C129.4 467.4 106.2 480 80 480C35.82 480 0 444.2 0 400V96C0 60.65 28.65 32 64 32H416zM535 194.9C533.5 193.1 531.2 192 528.8 192H480V256H584.1L535 194.9zM528 432C545.7 432 560 417.7 560 400C560 382.3 545.7 368 528 368C510.3 368 496 382.3 496 400C496 417.7 510.3 432 528 432zM208 368C190.3 368 176 382.3 176 400C176 417.7 190.3 432 208 432C225.7 432 240 417.7 240 400C240 382.3 225.7 368 208 368zM80 432C97.67 432 112 417.7 112 400C112 382.3 97.67 368 80 368C62.33 368 48 382.3 48 400C48 417.7 62.33 432 80 432z" fill="#1F9978"/></svg>`


  return (


    <Marker
      position={{ lat, lng }}
      onMouseOver={handleMouseOver}
      onMouseOut={handleMouseExit}
      onClick={() => {
        handleClick(name)
      }}
      icon={{
        // path: google.maps.SymbolPath.CIRCLE,
        url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
        fillColor: '#EB00FF',
      }
      }
    >

      {(showInfoWindow === name) && (
        <InfoWindow
          visible={(showInfoWindow === name)}

          options={{ minWidth: 150, maxWidth: 250, minHeight: 226 }}

        >
          <table>
            <tr>
              <th>
                <StyledTypo>Truck No</StyledTypo>
              </th>
              <td>
                <Content>{name}</Content>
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

  const [firstLoading, setFirstLoading] = React.useState(false);
  const [showPolygon, setShowPolygon] = React.useState(false);
  const [singleVehicleMode, setSingleVehicleMode] = React.useState(null);
  const [pickDate, setPickDate] = React.useState(moment().format('YYYY-MM-DD'));




  const [zoom, setZoom] = React.useState(6);
  const [center, setCenter] = React.useState({
    lat: 32.0879994,
    lng: 34.7622266
  });
  const [allMarkers, setAllMarkers] = React.useState([]);
  const [selectedMarker, setSelectedMarker] = React.useState(null);
  const [cityMarkers, setCityMarkers] = React.useState([]);

  const [vechilesList, setVechilesList] = React.useState([]);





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
    }
  } = useSelector((state) => state.mapReducer);


  const [newVechiles, setNewVechiles] = React.useState([])

  React.useEffect(() => {
    if (plate_event) {
      setVechilesList(plate_event?.map(el => {
        return {
          ...el,
          name: el?.PLATE_ID,
          show: plate_event.length === 0 || plate_event.find(data => data === el) ? true : false,

        }
      }))
    }
  }, [plate_event])

  React.useEffect(() => {
    let interval;
    if (!!vss_plates.length) {
      if (newVechiles.length === 0) {
        dispatch(fetchVssPlateDataStart())
      }
      interval = setInterval(async () => {
        let responses = []

        vss_plates.map((v) => {
          const response = axios.get(`/fleet/getLiveDeviceData/${v}/`)
          responses.push(response)

        })

        let final = await Promise.all(responses);
        const finalVechile = final.map(el => el?.data)
        if (newVechiles.length === 0) {
          dispatch(fetchVssPlateDataSuccess())

        }
        setNewVechiles(prev => {
          return vss_plates.map((el, i) => {
            const data = finalVechile[i];
            return {
              name: el,
              ...data,
              show:
                !!prev.length ? prev?.find(d => d?.name === el)?.show :
                  true,
            }
          })
        }
        )
      }, 5000);
    }

    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, [vss_plates, newVechiles])
  React.useEffect(() => {
    if (zoom < 10) {
      setCityMode(true);
      setSelectedMarker(null);
      setSingleVehicleMode(null);
      setLineCoord([]);


    }
  }, [zoom]);

  const [lineCoord, setLineCoord] = React.useState([]);
  const [mapLoading, setMapLoading] = React.useState(false);




  // console.log('lineCoord', lineCoord.length)
  // console.log('lineCoord', lineCoord)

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

  const polygons =
    !loading && (!!selectedCity.length || showPolygon)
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


  const handleGetCity = (cityList) => {
    if (cityList) {
      const bounds = new window.google.maps.LatLngBounds();
      cityList.map(city => (
        bounds.extend(new window.google.maps.LatLng(Number(city.lat), Number(city.lng)))
      ))

      map.fitBounds(bounds);

      setCityMarkers(cityList)
      setZoom(10);

    } else {
      setZoom(6);
      setCenter({
        lat: 32.0879994,
        lng: 34.7622266
      })
      setCityMarkers([])

    }
  }

  const onClickMarker = (e) => {

  };
  const authState = useSelector(state => state.authReducer)

  const handleVehicleClick = async (vehicle) => {
    setMapLoading(true)
    try {
      setSingleVehicleMode(vehicle)
      const { data: mapRoute } = await axios1.get(`/api/event_route`, {
        params: {

          cid: authState?.AuthData?.user_id ?? undefined,
          occurence_from: dateFrom,
          occurence_to: dateFrom,
          plate_id_list: `'${vehicle}'`

        }
      })

      const newMap = mapRoute?.map(el => ({
        lat: Number(el?.LAT),
        lng: Number(el?.LNG),
        EVENT_START: new Date(el?.EVENT_START).getTime()
      }))
      console.log('newMap', newMap)
      const formattedMapMarkers = orderBy(newMap, 'EVENT_START')
      const formattedMapRoute = orderBy(newMap, 'EVENT_START').map(el => {
        return {
          location: {
            lat: Number(el?.lat),
            lng: Number(el?.lng),
            EVENT_START: el?.EVENT_START

          }
        }
      })
      // const { data } = await axios.get(`https://roads.googleapis.com/v1/snapToRoads?path=${formattedMapRoute.slice(0, 99).map(el => `${el?.lat},${el?.lng}`).join('|')}.&key=YOUR_API_KEY`)

      // setLineCoord(formattedMapRoute)

      setAllMarkers(formattedMapMarkers)

      for (var i = 0, parts = [], max = 20; i < formattedMapRoute.length; i = i + max)
        parts.push(formattedMapRoute.slice(i, i + max + 1));

      const directionsService = new window.google.maps.DirectionsService();

      for (var i = 0; i < parts.length; i++) {

        var lastIndex = parts[i].length - 1
        var start = parts[i][0].location
        var end = parts[i][lastIndex].location
        console.log('test', lastIndex, start, end)
        // Waypoints does not include first station (origin) and last station (destination)
        var waypoints = [];
        waypoints = parts[i]
        waypoints = orderBy(parts[i], 'EVENT_START')
        console.log('waypoints', waypoints)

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
        },
          (result, status) => {
            setZoom(15);
            setCenter({
              lat: formattedMapRoute[0]?.location?.lat,
              lng: formattedMapRoute[0]?.location?.lng
            })

            if (status === window.google.maps.DirectionsStatus.OK) {
              const overViewCoords = result.routes[0].overview_path;
              setLineCoord(prev => {
                return [...prev, ...overViewCoords]
              })
            } else {
              console.warn(`error fetching directions ${status}`);
            }
          });
      }
      setMapLoading(false)

    } catch {
      setMapLoading(false)

    }


  }

  // React.useEffect(() => {
  //   if (searchMode) {
  //     setSingleVehicleMode(false)
  //   }
  //   if (singleVehicleMode) {
  //     setSearchMode(false)
  //   }
  // }, [searchMode, singleVehicleMode])


  const handleSelectCity = async (city) => {
    setMapLoading(true)
    try {
      const finalVechile = !!vechilesList.length
        ? vechilesList.map(el => el?.name).reduce((f, s) => `${f}','${s}`)
        : undefined;
      if (city?.geofence_radius) {
        const { data: mapEvents } = await axios1.get(`/radius_event_data_by_lat_lng`, {
          params: {
            cid: authState?.AuthData?.user_id ?? undefined,
            occurence_from: dateFrom,
            occurence_to: dateFrom,
            lat: city?.lat ?? '',
            lng: city?.lng ?? '',
            distance: 10000,
            plate_id_list: `'${finalVechile}'` ?? ''
          }
        })
      } else {
        const { data } = await axios1.get(`/map_list`, {
          params: {
            cid: authState?.AuthData?.user_id ?? undefined,
            city_list: city?.name,
            occurence_from: dateFrom,
            occurence_to: dateFrom,
            plate_id_list: finalVechile ?? ''

          }
        })

      }


      setMapLoading(false)
      setSearchMode(true)

    } catch {
      setMapLoading(false)


    }
  }


  return (
    <Card >
      <Header
        selectedCity={selectedCity}
        selectedDate={selectedDate}
        selectedMeasures={selectedMeasures}
        selectedVechile={selectedVechile}
        selectedZone={selectedZone}
        handleGetCity={handleGetCity}
        newVechiles={newVechiles}
        setNewVechiles={setNewVechiles}
        setPickDate={setPickDate}
        pickDate={pickDate}
        setVechilesList={setVechilesList}
        vechilesList={vechilesList}
        handleSelectCity={handleSelectCity}
        singleVehicleMode={singleVehicleMode}
        handleVehicleClick={(data) => {
          if (data) {
            handleVehicleClick(data)

          } else {
            setSingleVehicleMode(null)
            setZoom(10);
            setCenter({
              lat: 32.0879994,
              lng: 34.7622266
            })

          }
        }}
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
            singleVehicleMode ?
              <>
                {
                  lineCoord.length && <Polyline
                    path={lineCoord}
                    geodesic={false}
                    options={{
                      strokeColor: '#38B44F',
                      strokeOpacity: 1,
                      strokeWeight: 7,
                    }}
                  />
                }
                {allMarkers && allMarkers.map(
                  (mark, i) => (
                    <CustomMarker
                      key={mark['EVENT_ID']}
                      lat={mark?.lat}
                      lng={mark?.lng}
                      onClick={onClickMarker}
                      id={mark['EVENT_ID']}
                      num={i + 1}
                      selectedMarker={selectedMarker}
                      setSelectedMarker={setSelectedMarker}
                      mark={mark}
                    />
                  )
                )

                }
                {
                  newVechiles &&
                  newVechiles?.filter(el => el?.device_gps_data && el?.show).map((mark) => {
                    return (
                      <VechileMarker
                        lat={mark?.device_gps_data[0].latitude}
                        lng={mark?.device_gps_data[0].longitude}
                        data={mark}
                        handleClick={(name) => {
                          handleVehicleClick(name)
                        }}
                        singleVehicleMode={singleVehicleMode}
                        setSingleVehicleMode={setSingleVehicleMode}
                      />
                    );
                  })
                }

              </>
              :
              <>

                {
                  vechilesList && vechilesList?.filter(el => el?.show).map(mark => (
                    <CityMarker
                      lat={Number(mark?.lat)}
                      lng={Number(mark?.lng)}
                      data={mark}
                      handleClick={(data) => handleVehicleClick(data?.PLATE_ID)}
                    />
                  ))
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

                {
                  newVechiles &&
                  newVechiles?.filter(el => el?.device_gps_data && el?.show).map((mark) => {
                    return (
                      <VechileMarker
                        lat={mark?.device_gps_data[0].latitude}
                        lng={mark?.device_gps_data[0].longitude}
                        data={mark}
                        handleClick={(name) => {
                          handleVehicleClick(name)
                        }}
                        singleVehicleMode={singleVehicleMode}
                        setSingleVehicleMode={setSingleVehicleMode}
                      />
                    );
                  })
                }
              </>

          }



        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}


