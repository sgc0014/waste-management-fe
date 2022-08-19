import React, { Component } from "react";
import { render } from "react-dom";
import Map from "./Map";
// import "./style.css";

const GoogleCustomMap = (props) => {
  // const coords = props?.coords?.lat != "" ? props.coords : coordsData;
  const { coords } = props;
  console.log("Access The Cordinates Latitude : ", coords.lat);
  console.log("Access The Cordinates Longtitude : ", coords.lng);

  const data = [
    {
      id: 1,
      // name: "Park Slope",
      latitude: coords.lat,
      longitude: coords.lng,
    },
  ];

  data.circle = {
    radius: 3000,
    options: {
      strokeColor: "#ff0000",
    },
  };

  return (
    <Map
      center={{ lat: 40.64, lng: -73.96 }}
      zoom={12}
      places={data}
      googleMapURL="https://maps.googleapis.com/maps/api/js?key="
      loadingElement={<div style={{ height: `100%` }} />}
      containerElement={<div style={{ height: `300px` }} />}
      mapElement={<div style={{ height: `100%` }} />}
    />
  );
};

export default GoogleCustomMap;
