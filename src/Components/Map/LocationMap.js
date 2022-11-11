import { useMemo } from "react";
import {
  GoogleMap,
  useLoadScript,
  Marker,
  Polygon,
  LoadScript,
} from "@react-google-maps/api";
import React, { useEffect, useRef, ReactElement } from "react";

const LocationMap = (props) => {
  const { show, handleClose, handleShow } = props;
  const demo = {
    gmap2:
      '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d65364585.55409236!2d83.7740099433532!3d-0.6795618449940207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660046979989!5m2!1sen!2sin" width="900" height="340" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',

    gmap: '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d125155.04303516205!2d77.63299624541332!3d11.400639083320366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1660045610978!5m2!1sen!2sin" width="900" height="340" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>',
  };
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyB8Srbyo1bcu5i2PWHXdECuFhZwml5YD7U",
  });

  if (!isLoaded) return <div>Loading...</div>;
  function Iframe(props) {
    return (
      <div
        dangerouslySetInnerHTML={{ __html: props.iframe ? props.iframe : "" }}
      />
    );
  }

  return (
    <>
      {/* <input
        id="pac-input2"
        className="controls"
        type="text"
        placeholder="Second Search"
      />

      <div id="map"></div> */}
      <Iframe iframe={demo["gmap2"]} allow="autoplay" />
      {/* <div id="googleMap" style="width:50;height:50;"></div> */}
      <Mapfunc />
    </>
  );
};

function Mapfunc() {
   // eslint-disable-next-line react-hooks/exhaustive-deps
  const center = useMemo(() => ({ lat: 44, lng: -80 }), []);

  return (
    <>
      <GoogleMap
        zoom={10}
        center={center}
        mapContainerClassName="map-container"
      >
        <Marker position={center} />
      </GoogleMap>
    </>
  );
}

export default LocationMap;
