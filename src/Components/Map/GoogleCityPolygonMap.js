import React, { Component, useState, useEffect } from "react";
import { render } from "react-dom";
// import Map from "./Map";

let map;
let bounds = new window.google.maps.LatLngBounds();
let sub_area;
let coordinates = [];
let color = [
  "#FF0000",
  "#4286f4",
  "#ffff00",
  "#ff00b2",
  "#bb00ff",
  "#00ffff",
  "#26ff00",
  "#00ff87",
];

const GoogleCityPolygonMap = (props) => {
  const { address, coords, geofenceRadius, type } = props;
  const [selectedOptions, setselectedOptions] = useState([]);
  const [options, setoptions] = useState([]);
  const [data, setData] = useState({});

  useEffect(() => {
    initMap();
  }, []);

  useEffect(() => {
    initMap();
    renderToMaps(props.option);
  }, [props.option]);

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
    });
  }, [props]);

  const initMap = () => {
    // var point = new window.google.maps.LatLng(
		// 	parseFloat(lat),
		// 	parseFloat(lon)
		//     );
    map = new window.google.maps.Map(
      document.getElementById("cityPolygonmap"),
      {
        // name: address,
        center: { lat: (coords?.lat ? coords?.lat : -6.226996), lng: (coords?.lng ? coords?.lng : 106.819894) },
        zoom: 10,
        zoomControl: true,
        zoomControlOptions: {
          position: window.google.maps.ControlPosition.RIGHT_CENTER,
        },
        scrollwheel: false,
        streetViewControl: false,
        mapTypeControl: false,
        mapTypeId: "roadmap",
        // circle: {
        //   radius: geofenceRadius,
        //   options: {
        //     strokeColor: "#ff0000",
        //   },
        // },
      }
    );

    const marker = new window.google.maps.Marker({
      position: { lat: (coords?.lat ? coords?.lat : -6.226996), lng: (coords?.lng ? coords?.lng : 106.819894) },
      map: map,
    });
  };

  const renderCoordinate = (paths) => {
    coordinates = [];
    let position = 0;
    paths.map((location) => {
      console.log("check location value ==> ", location);
      if(location.length > 0)
      {
        if (position % 10 === 0) {
          coordinates.push({ lat: location[1], lng: location[0] });
          bounds.extend({ lat: location[1], lng: location[0] });
        }
        position++;
      }  
      return true;
    });
  };

  const renderToMaps = (option) => {
    // selectedOptions.forEach((option) => {
    if (option?.geojson) {
      console.log("check render map value ==> ");
      if (option.geojson.type === "MultiPolygon") {
        renderCoordinate(option.geojson.coordinates[0][0]);
      } else if (option.geojson.type === "Polygon") {
        renderCoordinate(option.geojson.coordinates[0]);
      } else {
        alert("option.geojson.type: MultiPolygon & Polygon");
      }

      if (coordinates.length > 1) {
        props.handleCordinateVal(coordinates);
        sub_area = new window.google.maps.Polygon({
          paths: coordinates,
          strokeColor: color[1],
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: color[1],
          fillOpacity: 0.35,
          editable: false,
        });

        sub_area.setMap(map);
        // var marker = new window.google.maps.Marker({
        //   position: point,
        //   map: ItemMap.map
        //     });
            
        //     var circle = new window.google.maps.Circle({
        //   radius: 70*1000, 
        //   center: point,
        //   map: ItemMap.map,
        //   fillColor: '#FF0000',
        //   fillOpacity: 0.2,
        //   strokeColor: '#FF0000',
        //   strokeOpacity: 0.6
        //     }); 
        map.setOptions({ maxZoom: 10 });
        map.fitBounds(bounds);

        coordinates = [];
      }
    }
    // });
  };

  const handleChange = (option) => {
    initMap();
    renderToMaps(option);
  };

  return (
    <>
      <div
        className="maps"
        id="cityPolygonmap"
        style={{ height: "100%" }}
      ></div>
    </>
  );
};

export default GoogleCityPolygonMap;
