import React from "react";
import HPlatform, { HMap, HMapPolyLine, HMapLayer } from "react-here-map";

const LocationHereMap = () => {
  const points = [
    { lat: 21.03739, lng: 105.77504 },
    { lat: 21.04572, lng: 105.78116 },
    { lat: 21.04636, lng: 105.80536 },
    { lat: 21.047960909190476, lng: 105.80630377087259 },
    { lat: 21.045237345780784, lng: 105.81239774952348 },
    { lat: 21.04267394647741, lng: 105.81608846898814 },
    { lat: 21.03962985249739, lng: 105.82827642628997 },
  ];

  return (
    <HPlatform
      app_id="qMxyWJt6cRhyjpDNeC7A"
      app_code="Q390QS9ASUCs73oK0R_IwiOoAjQMk"
      useCIT
      useHTTPS
      includeUI
      includePlaces
      interactive
    >
      <HMap
        style={{
          height: "250px",
          width: "550px",
        }}
        mapOptions={{
          center: { lat: 21.03868, lng: 105.8349 },
          zoom: 5,
          pixelRatio: window.devicePixelRatio || 1,
        }}
      >
        <HMapLayer mapLayerType="terrain.traffic" />
        {/* <HMapPolyLine points={points} /> */}
      </HMap>
    </HPlatform>
  );
};

export default LocationHereMap;
