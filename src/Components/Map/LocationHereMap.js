import React, { useEffect, useState } from "react";
import HPlatform, {
  HMap,
  HMapPolyLine,
  HMapLayer,
  HMapMarker,
  HMapCircle,
} from "react-here-map";

function LocationHereMap(props) {
  const [getLatitude, setLatitude] = useState("");
  const [getLongtitude, setLongtitude] = useState("");
  const [coordsData, setcoordsData] = useState({
    lat: 34.10085,
    lng: 74.79906,
  });
  // const points = [
  //   { lat: 21.03739, lng: 105.77504 },
  //   { lat: 21.04572, lng: 105.78116 },
  //   { lat: 21.04636, lng: 105.80536 },
  //   { lat: 21.047960909190476, lng: 105.80630377087259 },
  //   { lat: 21.045237345780784, lng: 105.81239774952348 },
  //   { lat: 21.04267394647741, lng: 105.81608846898814 },
  //   { lat: 21.03962985249739, lng: 105.82827642628997 },
  // ];

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition);
    } else {
      // x.innerHTML = "Geolocation is not supported by this browser.";
      alert("Geolocation is not supported by this browser.");
    }
  };

  const showPosition = (position) => {
    const coordsdata1 = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };
    setcoordsData((coordsData) => ({
      ...coordsData,
      ...coordsdata1,
    }));
    setLatitude(position.coords.latitude);
    setLongtitude(position.coords.longitude);
  };

  getLocation();
  const circleCoords = { lat: 52.5309825, lng: 13.3845921 };

  const circleOptions = {
    style: {
      strokeColor: "green", // Color of the perimeter
      lineWidth: 2,
      // fill: "grey",

      // opacity: "50%",
      fillColor: "green", // Color of the circle
    },
  };
  const coords = props?.coords?.lat != "" ? props.coords : coordsData;

  const icon =
    '<svg width="24" height="24" ' +
    'xmlns="http://www.w3.org/2000/svg">' +
    '<rect stroke="white" fill="#1b468d" fill-opacity: "25%", x="1" y="1" width="22" ' +
    'height="22" />' +
    '<text x="12" y="18" font-size="12pt" ' +
    'font-family="Arial" font-weight="bold" text-anchor="middle" ' +
    'fill="white">H</text></svg>';

  return (
    <HPlatform
      app_id="2Ts3vDUTLPW8kNUtyFRY"
      app_code="MDivMVFtNkpim-dWuetlWw"
      // app_id="qMxyWJt6cRhyjpDNeC7A"
      // app_code="Q390QS9ASUCs73oK0R_IwiOoAjQMk"
      useCIT
      useHTTPS
      includeUI
      includePlaces
      interactive
    >
      <HMap
        style={{
          flex: 1,
          height: "250px",
          width: "550px",
          borderRadius: 10,
        }}
        mapOptions={{
          center: { lat: 21.03868, lng: 105.8349 },
          zoom: 5,
          pixelRatio: window.devicePixelRatio || 1,
        }}
      >
        <HMapLayer mapLayerType="terrain.traffic" />
        {/* <HMapPolyLine points={points} /> */}
        {/* {console.log("get coords ==> ", props.coords, coordsData)} */}
        <HMapMarker
          coords={props?.coords?.lat != "" ? props.coords : coordsData}
          icon={icon}
        />
        {/* <HMapCircle
          coords={circleCoords}
          radius={200000}
          // options={circleOptions}
          icon={icon}
        /> */}
      </HMap>
    </HPlatform>
  );
}

export default LocationHereMap;
