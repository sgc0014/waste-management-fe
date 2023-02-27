import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from '../../../../axiosConfig';

import {
  GoogleMap, Marker, useJsApiLoader
} from '@react-google-maps/api';

import { fetchMarker } from '../../../../Redux/Action/filterAction';

import '../custom.css';

// import Test from '../../../../assets/images/Marker.png';
import Header from './Header';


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
export default function Index() {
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
    selectedZone,
    selectedVechile,
    selectedDate,
    selectedMeasures,
    stateCluster,
    mapLoading,
    vechiles
  } = useSelector((state) => state.filterReducer);
  const [newVechiles, setNewVechiles] = React.useState([])
  React.useEffect(() => {
    let interval;
    if (!!vechiles.length) {
      // interval = setInterval(() => {
        // Promise.all(

        // )
        // let newList = vechiles.map(async (v) => {
        //   console.log('running')
        //   const { data } = await axios.get(`/fleet/getLiveDeviceData/${v}/`)
        //   console.log("data", data)

        //   if (data?.device_gps_data && data?.device_gps_data[0]) {
        //     return {
        //       name: v,
        //       lat: data?.device_gps_data[0]?.latitude ?? null,
        //       lng: data?.device_gps_data[0]?.longitude ?? null,

        //     }
        //   }
        //   return {
        //     name: v,
        //     lat: null,
        //     lng: null,

        //   }
        // }
        // )
        // setNewVechiles(newList)



      // }, 100000);
    }

    return () => clearInterval(interval); // This represents the unmount function, in which you need to clear your interval to prevent memory leaks.
  }, [vechiles])
  console.log('newVechiles', newVechiles)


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
  const handleGetCity = (cityList) => {
    if (cityList) {
      const bounds = new window.google.maps.LatLngBounds();
      cityList.map(city => (
        bounds.extend(new window.google.maps.LatLng(city.lat, city.lng))
      ))

      map.fitBounds(bounds);
      setAllMarkers(cityList)
    } else {
      setZoom(6);
      setCenter({
        lat: 32.0879994,
        lng: 34.7622266
      })
      setAllMarkers([])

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
          {
            allMarkers &&
            allMarkers?.map((mark) => {
              return (
                <CustomMarker
                  lat={mark?.lat}
                  lng={mark?.lng}
                  data={mark}
                />
              );
            })
          }
        </GoogleMap>
      ) : (
        <Box sx={{ height: 400 }}></Box>
      )}
    </Card>
  );
}


