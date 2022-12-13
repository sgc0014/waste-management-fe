import React, { useEffect, useState, useRef } from "react";
import ReactDOM from "react-dom";
import ReactMapboxGl, { Marker, GeoJSONLayer } from "react-mapbox-gl";
import DrawControl from "react-mapbox-gl-draw";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";
import "../../Css/PolygonGoogleMap.css";
import GeoJsonModel from "./GeoJsonModel";

const Map = ReactMapboxGl({
    accessToken:
        "pk.eyJ1IjoicHJvamFpeCIsImEiOiJjbDhqdG5sY3gwY2Q5M3hrbHZjdGdkamJzIn0.mPhWGNCZrBI_oPHREwVNsw"
});

const MapboxPolygon = (props) => {
    const [lat, setlat] = useState(-34.397);
    const [lng, setlng] = useState(150.644);

    const [FeaturesList, setFeaturesList] = useState([]);

    const onDrawCreate = ({ features }) => {
        setFeaturesList(current => [...current, features[0]]);
    };

    const onDrawUpdate = ({ features }) => {
        // let polygonArray = [...FeaturesList];
        // console.log("feature lists ==> ", FeaturesList, polygonArray)
        // FeaturesList.map((data, index) => {
        //     if (data.id === features[0].id) {
        //         polygonArray[index].geometry = features[0].geometry;
        //     }
        // });
        props.onDrawUpdate(features[0]);
        // console.log("datas dsfsf ==> ", FeaturesList, polygonArray);
        // const newState = FeaturesList.map(obj => {
        //     console.log("datas ==> ", obj.id, features[0].id);
        //     if (obj.id === features[0].id) {
        //       return {...obj, geometry: features[0].geometry};
        //     }

        //     return obj;
        //   });

        //   setFeaturesList(newState);
    };

    const onDrawDelete = ({ features }) => {
        setFeaturesList((current) =>
            current.filter((fruit) => fruit.id !== features[0].id)
        );
    };

    console.log("final features list ==> ", FeaturesList);

    useEffect(() => {
        if (FeaturesList.length > 0) {
            const newfeature = new GeoJsonModel(FeaturesList);
            props.onChange(newfeature);
        }
    }, [FeaturesList]);

    useEffect(() => {
        if (props?.coords?.lng) {
            setlng(props?.coords?.lng);
        }
        if (props?.coords?.lat) {
            setlat(props?.coords?.lat);
        }
    }, [props?.coords]);

    return (
        <div>
            <Map
                style="mapbox://styles/mapbox/streets-v9" // eslint-disable-line
                containerStyle={{
                    height: "400px",
                    width: "100%"
                }}
                center={[lng, lat]}
                displayControlsDefault={false}
                controls={{
                    line_string: true,
                    polygon: false,
                    point: true,
                    trash: true
                }}
            >
                <Marker coordinates={[lng, lat]}>
                    <div className="marker temporary-marker"><span></span></div>
                </Marker>
                <DrawControl onDrawCreate={onDrawCreate} onDrawUpdate={onDrawUpdate} onDrawDelete={onDrawDelete} />
                {/* {state.layers.map((layer, key) => (
          <GeoJSONLayer key={key} data={layer} />
        ))} */}
            </Map>
        </div>
    );
}

export default MapboxPolygon;
