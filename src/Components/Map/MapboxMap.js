import React, { useState } from "react";
import ReactMapboxGl, { Layer, Feature, Marker, Source } from "react-mapbox-gl";
import DrawControl from "react-mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/Mapboxmap.css";
import { useEffect } from "react";

const Map = ReactMapboxGl({
  accessToken:
    "pk.eyJ1IjoiZGFpbWsiLCJhIjoiY2ttbmt2dzc2MXZ1bjJwcGZsZndoaGdkbiJ9.KzEXKpaGb0yYkV8Npdg65g",
});

// function MapboxMap() {
const MapboxMap = (props) => {
  const onDrawCreate = ({ features }) => {
    let k = features[0].geometry.coordinates;
    console.log(k[0]);
    props.onChange(k[0]);
  };

  const onDrawUpdate = ({ features }) => {
    console.log(features);
  };

  const [data, setData] = useState({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {},
        geometry: {
          coordinates: [
            [
              [-75.5856776286231, 41.23684186475407],
              [-74.93827199427498, 41.142109341604936],
              [-75.57368863539462, 40.9477057071216],
              [-75.5856776286231, 41.23684186475407],
            ],
          ],
          type: "Polygon",
        },
      },
    ],
  });

  // useEffect(() => {
  //   setData({
  //     type: "FeatureCollection",
  //     features: [
  //       {
  //         type: "Feature",
  //         properties: {},
  //         geometry: {
  //           coordinates: [props?.polygons],
  //           type: "Polygon",
  //         },
  //       },
  //     ],
  //   });
  // }, [props]);

  return (
    <div>
      <Map
        style="mapbox://styles/mapbox/streets-v9" // eslint-disable-line
        containerStyle={{
          width: props.edit ? "100%" : "555px",
          height: "420px",
        }}
        center={
          props.coords.center.length > 0
            ? props.coords.center
            : [-73.985428, 40.748817]
        }
        place={data}
        doubleClickZoom={false}
      >
        <Marker
          coordinates={
            props.coords.center.length > 0
              ? props.coords.center
              : [-73.985428, 40.748817]
          }
          anchor="bottom"
        >
          <div className="mapMarkerStyle" />
        </Marker>
        {/* {(props.edit && props.editMode) || !props.edit ? ( */}
        {console.log("draw data ==> ", data)}
        <DrawControl
          data={data}
          onDrawCreate={onDrawCreate}
          onDrawUpdate={onDrawUpdate}
        />
        {/* ) : (
          ""
        )} */}
        {props.edit && props?.polygons
          ? // <Source id="my-data" type="geojson" data={geojson}>
            //   <Layer {...layerStyle} />
            // </Source>
            ""
          : ""}
      </Map>
    </div>
  );
};

export default MapboxMap;
