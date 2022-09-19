import React, { useState } from "react";
import ReactMapboxGl, { Layer, Feature, Marker, Source } from "react-mapbox-gl";
import DrawControl from "react-mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/Mapboxmap.css";
import MarkerImg from "../../assets/images/Marker.png"
import { useEffect } from "react";

const Map = ReactMapboxGl({
  accessToken:
    "pk.eyJ1IjoiZGFpbWsiLCJhIjoiY2ttbmt2dzc2MXZ1bjJwcGZsZndoaGdkbiJ9.KzEXKpaGb0yYkV8Npdg65g",
});

// function MapboxMap() {
const MapboxMap = (props) => {
  const onDrawCreate = ({ features }) => {
    let k = features[0].geometry.coordinates;
    // props.onChange(k[0]);
    props.onChange(features);
  };

  const onDrawUpdate = ({ features }) => {
    console.log("Hiiii", features);
  };

  const [data, setData] = useState([
    {
      type: "Feature",
      properties: {},
      geometry: {
        coordinates: [
          [
            [-74.02568644378871, 40.77639119818278],
            [-73.8945586512298, 40.76847850490904],
            [-73.88672232896543, 40.75027573437242],
            [-74.04658330316096, 40.749088424025075],
            [-74.02568644378871, 40.77639119818278],
          ],
        ],
        type: "Polygon",
      },
    },
  ]);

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

  // const [Placedata, setPlacedata] = useState({
  //   id: 1,
  //   name: "",
  //   latitude:
  //     props?.coords?.center.length > 0 ? props?.coords?.center[0] : -73.985428,
  //   longitude:
  //     props?.coords?.center.length > 0 ? props?.coords?.center[1] : 40.748817,
  //   circle: {
  //     radius: 500,
  //   },
  // });

  return (
    <div>
      <Map
        style="mapbox://styles/mapbox/streets-v9" // eslint-disable-line
        containerStyle={{
          width: props.edit ? "100%" : "555px",
          height: "420px",
        }}
        // center={
        //   props.coords.center.length > 0
        //     ? props.coords.center
        //     : [-73.985428, 40.748817]
        // }
        center={props?.feature ? props?.feature?.geometry?.coordinates : [-73.985428, 40.748817]}
        // place={Placedata}
        feature={props?.feature}
        satelliteToggle={true}
      >
        <Marker
          coordinates={props?.feature ? props?.feature?.geometry?.coordinates : [-73.985428, 40.748817]}
          anchor="bottom"
        >
          {/* <div className="mapMarkerStyle" /> */}
          <div className="markerImg" />
          {/* <img src={MarkerImg} style={{width:"6%"}} /> */}
        </Marker>
        {/* {(props.edit && props.editMode) || !props.edit ? ( */}
        {console.log("check polygon value ==> ", props.polygons)}
        <DrawControl
          data={props?.polygons}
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
