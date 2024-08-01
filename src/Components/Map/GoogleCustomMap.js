import React, { useState, useEffect } from "react";
import Map from "./Map";
// import "./style.css";

const GoogleCustomMap = (props) => {
  const { address, coords, geofenceRadius, containerMarker = false } = props;
  const [data, setData] = useState({
    id: 1,
    name: "",
    latitude: 34.10085,
    longitude: 74.79906,
    circle: {
      radius: 500,
      options: {
        strokeColor: "#ff0000",
      },
    },
  });

  useEffect(() => {
    setData({
      id: 1,
      name: address,
      latitude: coords?.lat ? coords?.lat : -34,
      longitude: coords?.lng ? coords?.lng : 151,
      circle: {
        radius: geofenceRadius,
        options: {
          strokeColor: "#ff0000",
        },
      },
    }); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props]);

  return (
    <Map
      type={props.type}
      center={{ lat: data?.latitude, lng: data?.longitude }}
      zoom={12}
      place={data}
      googleMapURL="https://maps.googleapis.com/maps/api/js?key=AIzaSyCV5mF-zT8IYNoloaQLUEUpIYJd908SCgU"
      loadingElement={<div style={{ height: `100%` }} />}
      containerElement={<div style={{ height: `300px` }} />}
      mapElement={<div style={{ height: `100%` }} />}
      polygonCoordinates={props?.polygonCoordinates}
      containerMarker={containerMarker}
    />
  );
};

export default GoogleCustomMap;
