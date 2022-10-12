import React, { Component, useState, useEffect } from "react";
import { render } from "react-dom";
import Map from "./Map";
// import "./style.css";

const GoogleCustomMap = (props) => {
  const { address, coords, geofenceRadius, type } = props;
  console.log("check coords ===> ", coords);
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
      latitude: coords?.lat,
      longitude: coords?.lng,
      circle: {
        radius: geofenceRadius,
        options: {
          strokeColor: "#ff0000",
        },
      },
    });
  }, [props]);

  return (
    <Map
      type={props.type}
      center={{ lat: data?.latitude, lng: data?.longitude }}
      zoom={12}
      place={data}
      googleMapURL="https://maps.googleapis.com/maps/api/js?key=AIzaSyCtlbx-qwXcC0WrPsF7tPuWUgv1OQABCc4"
      loadingElement={<div style={{ height: `100%` }} />}
      containerElement={<div style={{ height: `300px` }} />}
      mapElement={<div style={{ height: `100%` }} />}
      polygonCoordinates={props?.polygonCoordinates}
    />
  );
};

export default GoogleCustomMap;
