/* global google */
import React, { Fragment } from "react";
import {
  withGoogleMap,
  GoogleMap,
  withScriptjs,
  Marker,
  Circle,
  Polygon,
} from "react-google-maps";

const Map = (props) => {
  const { place, zoom, center, polygonCoordinates } = props;
  console.log("map placess ==> ", place, center, polygonCoordinates);
  return (
    <GoogleMap defaultZoom={zoom} defaultCenter={center} center={center}>
      <Fragment key={place.id}>
        <Marker
          position={{
            lat: parseFloat(place.latitude),
            lng: parseFloat(place.longitude),
          }}
        />
        {props.type === "location" ? (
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
        ) : (
          ""
        )}
        {polygonCoordinates && props.type === "city" ? (
          <Polygon
            key="0"
            paths={polygonCoordinates.center[0]}
            options={{
              strokeWeight: 1,
              fillColor: "red",
              fillOpacity: 1,
              strokeColor: "black",
            }}
          />
        ) : (
          ""
        )}
      </Fragment>
    </GoogleMap>
  );
};

export default withScriptjs(withGoogleMap(Map));
