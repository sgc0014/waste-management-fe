import React, { useState } from "react";
import ReactDOM from "react-dom";
import ReactMapboxGl, { Layer, Feature, Marker } from "react-mapbox-gl";
import MapboxGL from "react-mapbox-gl";
import Pointer from "../../assets/images/pointer.png";
import DrawControl from "react-mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/Mapboxmap.css";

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

  const [polygon, setPolygon] = useState({
    type: "Feature",
    geometry: {
      type: "Polygon",
      coordinates: [props?.polygons],
    },
  });

  const onDrawUpdate = ({ features }) => {
    console.log(features);
  };

  const [data, setData] = useState({
    id: 1,
    name: "",
    latitude:
      props?.coords?.center.length > 0 ? props?.coords?.center[0] : -73.985428,
    longitude:
      props?.coords?.center.length > 0 ? props?.coords?.center[1] : 40.748817,
    circle: {
      radius: 500,
    },
  });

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
        zoom={[8]}
        place={data}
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
          {/* <img src={Pointer} style={{ width: "10%" }} /> */}
        </Marker>
        {(props.edit && props.editMode) || !props.edit ? (
          <DrawControl
            onDrawCreate={onDrawCreate}
            onDrawUpdate={onDrawUpdate}
          />
        ) : (
          ""
        )}
        {console.log("polygon data ==> ", polygon)}
        {props.edit && props?.polygons
          ? // <MapboxGL.ShapeSource id="source" shape={polygon}>
            //   <MapboxGL.FillLayer id="fill" style={{ fillColor: "blue" }} />
            //   <MapboxGL.LineLayer
            //     id="line"
            //     style={{ lineColor: "red", lineWidth: 2 }}
            //   />
            // </MapboxGL.ShapeSource>
            ""
          : ""}
      </Map>
    </div>
  );
};

export default MapboxMap;
