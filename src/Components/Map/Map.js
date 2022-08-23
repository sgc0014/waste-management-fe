/* global google */
import React, { Fragment } from "react";
import {
  withGoogleMap,
  GoogleMap,
  withScriptjs,
  Marker,
  Circle,
} from "react-google-maps";

const Map = (props) => {
  const { place, zoom, center } = props;

  return (
    <GoogleMap defaultZoom={zoom} defaultCenter={center} center={center}>
      <Fragment key={place.id}>
        <Marker
          position={{
            lat: parseFloat(place.latitude),
            lng: parseFloat(place.longitude),
          }}
        />
        <Circle
          defaultCenter={{
            lat: parseFloat(place.latitude),
            lng: parseFloat(place.longitude),
          }}
          center={{
            lat: parseFloat(place.latitude),
            lng: parseFloat(place.longitude),
          }}
          radius={place.circle.radius}
          options={place.circle.options}
        />
      </Fragment>
    </GoogleMap>
  );
};

export default withScriptjs(withGoogleMap(Map));
